import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { photos } from '../config/gallery';

/**
 * "2,400+", made visible. A pinned frame that starts on one photograph and,
 * as you scroll, pulls back across an endless grid of GCL photos — more and
 * more of them — until each is a single pixel and the frame holds 2,400.
 */
const TARGET = 2400;

type Thumb = { big: HTMLCanvasElement; mid: HTMLCanvasElement; small: HTMLCanvasElement; avg: [number, number, number] };

function squareThumb(img: HTMLImageElement, size: number) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  const s = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - s) / 2;
  const sy = (img.naturalHeight - s) / 2;
  ctx.imageSmoothingQuality = 'high';
  ctx.filter = 'saturate(0.85) contrast(1.08) brightness(0.92)';
  ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
  return c;
}

function loadThumbs(): Promise<Thumb[]> {
  return Promise.all(
    photos.map(
      (p) =>
        new Promise<Thumb | null>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            const small = squareThumb(img, 12);
            const px = small.getContext('2d')?.getImageData(0, 0, 12, 12).data;
            let r = 0,
              g = 0,
              b = 0;
            if (px) {
              for (let i = 0; i < px.length; i += 4) {
                r += px[i];
                g += px[i + 1];
                b += px[i + 2];
              }
              const n = px.length / 4;
              r /= n;
              g /= n;
              b /= n;
            }
            resolve({ big: squareThumb(img, 360), mid: squareThumb(img, 72), small, avg: [r, g, b] });
          };
          img.onerror = () => resolve(null);
          img.src = p.src;
        }),
    ),
  ).then((list) => list.filter((t): t is Thumb => t !== null));
}

/* Stable pseudo-random photo for each grid cell; the centre cell is photo 0. */
function cellIndex(x: number, y: number, n: number) {
  if (x === 0 && y === 0) return 0;
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return Math.abs(h ^ (h >>> 16)) % n;
}

export function Multiplier() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const thumbs = useRef<Thumb[]>([]);
  const progress = useRef(0);
  const reduce = useReducedMotion();
  const [count, setCount] = useState(1);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });

  // Visible photos for a scroll position: exponential, so it feels like
  // 1 → 10 → 100 → 1,000 → 2,400, then holds.
  const countAt = (p: number) => {
    const t = Math.min(1, Math.max(0, (p - 0.04) / 0.82));
    return Math.max(1, Math.round(Math.pow(TARGET, t * t * (3 - 2 * t) * 0.35 + t * 0.65)));
  };

  const draw = () => {
    const cv = canvas.current;
    const list = thumbs.current;
    if (!cv || !list.length) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const W = cv.width;
    const H = cv.height;
    const aspect = W / H;
    const N = reduce ? TARGET : countAt(progress.current);
    // Continuous zoom: columns so that cols × rows ≈ N in this frame.
    const cols = Math.sqrt(N * aspect);
    const size = W / cols;
    const gap = size > 14 ? Math.max(1, size * 0.035) : 0;
    ctx.fillStyle = '#050607';
    ctx.fillRect(0, 0, W, H);
    const half = Math.ceil(cols / 2) + 1;
    const halfY = Math.ceil(cols / aspect / 2) + 1;
    const cx = W / 2 - size / 2;
    const cy = H / 2 - size / 2;
    for (let y = -halfY; y <= halfY; y++) {
      for (let x = -half; x <= half; x++) {
        const px = cx + x * size;
        const py = cy + y * size;
        if (px > W || py > H || px + size < 0 || py + size < 0) continue;
        const t = list[cellIndex(x, y, list.length)];
        const s = size - gap;
        if (s < 3) {
          const k = 0.85 + ((x * 31 + y * 17) & 7) * 0.04;
          ctx.fillStyle = `rgb(${(t.avg[0] * k) | 0},${(t.avg[1] * k) | 0},${(t.avg[2] * k) | 0})`;
          ctx.fillRect(px, py, Math.ceil(size), Math.ceil(size));
        } else {
          const src = s > 90 ? t.big : s > 18 ? t.mid : t.small;
          ctx.drawImage(src, px + gap / 2, py + gap / 2, s, s);
        }
      }
    }
    setCount((c) => (c === N ? c : N));
  };

  useEffect(() => {
    let alive = true;
    loadThumbs().then((t) => {
      if (!alive) return;
      thumbs.current = t;
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const fit = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      draw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const raf = useRef(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    progress.current = p;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(draw);
  });

  const done = count >= TARGET;
  const stage = count < 2 ? 0 : count < 40 ? 1 : count < 400 ? 2 : done ? 4 : 3;
  const lines = ['One student.', 'One classroom.', 'One city at a time.', 'Fourteen countries.', 'Every one of them, free.'];

  return (
    <section ref={section} id="record" className="relative bg-void" style={{ height: reduce ? 'auto' : '520vh' }} aria-label="2,400+ students taught">
      <div className={`${reduce ? '' : 'sticky top-0'} flex h-[100svh] flex-col justify-center pb-6 pt-[76px]`}>
        <div className="gutter mb-4 flex items-end justify-between gap-6">
          <div>
            <div className="mono text-[11px] text-mint">§ The record</div>
            <p className="display-n mt-3 text-[clamp(20px,2.2vw,34px)] text-fg" aria-live="polite">
              {lines[stage]}
            </p>
          </div>
          <div className="text-right">
            <div className="display crt text-[clamp(44px,7vw,120px)] tabular-nums leading-none">
              {count.toLocaleString('en-US')}
              {done ? '+' : ''}
            </div>
            <div className="mono mt-2 text-[10.5px] text-dim">students taught</div>
          </div>
        </div>
        <div className="gutter relative min-h-0 flex-1">
          <div className="relative h-full w-full overflow-hidden border border-[var(--line-strong)] bg-black">
            <canvas ref={canvas} className="h-full w-full" role="img" aria-label="Photographs of GCL sessions multiplying until 2,400 fill the frame" />
            <div className="scanlines pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
            {['left-2 top-2', 'right-2 top-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((c) => (
              <span key={c} className={`mono pointer-events-none absolute text-[10px] text-phos/80 ${c}`} aria-hidden="true">
                +
              </span>
            ))}
            <span className="mono pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 px-2 py-1 text-[10px] text-dim" aria-hidden="true">
              {done ? '2,400+ · each pixel a student' : 'scroll ↓'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
