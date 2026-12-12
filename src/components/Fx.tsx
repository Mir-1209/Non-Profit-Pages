import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, type ReactNode } from 'react';

/*
 * Material effects, all drawn in the browser (no stock images):
 * crumpled mylar foil, spray-painted halftone stars, holographic foil,
 * a compact disc, CRT television sets, live static and colour bars.
 */

const useSvgId = () => useId().replace(/[^a-zA-Z0-9]/g, '');

function starPath(cx: number, cy: number, R: number, r: number, rot = -90) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = ((rot + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** Tracks the pointer over an element and writes --mx / --my (0–1) on it. */
function usePointerVars<T extends HTMLElement>(onMove?: (x: number, y: number) => void) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let raf = 0;
    const handle = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', x.toFixed(3));
        el.style.setProperty('--my', y.toFixed(3));
        onMove?.(x, y);
      });
    };
    const leave = () => {
      el.style.setProperty('--mx', '0.5');
      el.style.setProperty('--my', '0.5');
      onMove?.(0.5, 0.5);
    };
    window.addEventListener('pointermove', handle, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', handle);
      el.removeEventListener('pointerleave', leave);
    };
  }, [reduce, onMove]);
  return ref;
}

/* ═══ Crumpled mylar foil ═════════════════════════════════════════════
   A random faceted surface (jittered triangle mesh with random heights),
   flat-shaded with diffuse + sharp specular light. The light follows the
   pointer and drifts on its own, so facets flash like real crumpled mylar. */
function FoilCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    type V = [number, number, number];
    let tris: [V, V, V][] = [];
    let bigCount = 0;
    let W = 0;
    let H = 0;

    const build = () => {
      const r = cv.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * dpr));
      H = Math.max(1, Math.round(r.height * dpr));
      cv.width = W;
      cv.height = H;
      tris = [];
      let seed = 1337;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (const [cw, ch, amp] of [[74, 46, 1.1], [26, 18, 0.7]] as const) {
      const cellX = cw * dpr;
      const cellY = ch * dpr;
      const cols = Math.ceil(W / cellX) + 2;
      const rows = Math.ceil(H / cellY) + 2;
      const pts: V[][] = [];
      for (let y = 0; y < rows; y++) {
        const row: V[] = [];
        for (let x = 0; x < cols; x++) {
          row.push([(x - 1 + (rnd() - 0.5) * 0.9) * cellX, (y - 1 + (rnd() - 0.5) * 0.9) * cellY, (rnd() - 0.5) * cellX * amp]);
        }
        pts.push(row);
      }
      for (let y = 0; y < rows - 1; y++) {
        for (let x = 0; x < cols - 1; x++) {
          const a = pts[y][x];
          const b = pts[y][x + 1];
          const c = pts[y + 1][x];
          const d = pts[y + 1][x + 1];
          if (rnd() > 0.5) {
            tris.push([a, b, d], [a, d, c]);
          } else {
            tris.push([a, b, c], [b, d, c]);
          }
        }
      }
      if (cw === 74) bigCount = tris.length;
      }
    };

    const draw = (lx: number, ly: number) => {
      const len = Math.hypot(lx, ly, 0.85);
      const L = [lx / len, ly / len, 0.85 / len];
      const Hh = [L[0], L[1], L[2] + 1];
      const hl = Math.hypot(Hh[0], Hh[1], Hh[2]);
      Hh[0] /= hl;
      Hh[1] /= hl;
      Hh[2] /= hl;
      for (let k = 0; k < tris.length; k++) {
        const [p, q, r] = tris[k];
        ctx.globalAlpha = k < bigCount ? 1 : 0.42;
        const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2];
        const vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        if (nz < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl;
        ny /= nl;
        nz /= nl;
        const diff = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
        const spec = Math.pow(Math.max(0, nx * Hh[0] + ny * Hh[1] + nz * Hh[2]), 90);
        const v = Math.min(255, 10 + diff * diff * 120 + spec * 420);
        ctx.fillStyle = `rgb(${(v * 0.95) | 0},${(v * 0.97) | 0},${v | 0})`;
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
        ctx.lineTo(r[0], r[1]);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    build();
    let tx = -0.4;
    let ty = -0.5;
    let cx = tx;
    let cy = ty;
    draw(cx, cy);
    if (reduce) return;

    let pointer = false;
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      if (e.clientY < r.top - 200 || e.clientY > r.bottom + 200) return;
      pointer = true;
      tx = ((e.clientX - r.left) / r.width - 0.5) * 1.6;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 1.6;
    };
    const onLeave = () => (pointer = false);
    window.addEventListener('pointermove', onMove, { passive: true });
    cv.parentElement?.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(() => {
      build();
      draw(cx, cy);
    });
    ro.observe(cv);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 33) return;
      last = t;
      if (!pointer) {
        tx = Math.sin(t / 2600) * 0.7;
        ty = Math.cos(t / 3400) * 0.6 - 0.2;
      }
      const nx = cx + (tx - cx) * 0.12;
      const ny = cy + (ty - cy) * 0.12;
      if (Math.abs(nx - cx) + Math.abs(ny - cy) < 0.0008) return;
      cx = nx;
      cy = ny;
      draw(cx, cy);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduce]);
  return <canvas ref={ref} className="absolute inset-0 -z-10 h-full w-full [filter:blur(0.4px)_contrast(1.1)]" aria-hidden="true" />;
}

export function Foil({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`relative isolate overflow-hidden bg-[#111316] ${className}`}>
      <FoilCanvas />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgba(185,212,255,0.16),rgba(0,0,0,0.2))] mix-blend-soft-light" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,255,255,0.28),transparent_60%)]" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      {children}
    </div>
  );
}

/* ═══ Spray-painted halftone star field ══════════════════════════════ */
const STARS = [
  { x: 120, y: 120, R: 120, rot: -8 },
  { x: 430, y: 70, R: 70, rot: 14 },
  { x: 640, y: 260, R: 150, rot: -20 },
  { x: 900, y: 110, R: 95, rot: 6 },
  { x: 260, y: 420, R: 105, rot: 22 },
  { x: 820, y: 500, R: 125, rot: -4 },
  { x: 520, y: 540, R: 60, rot: 30 },
  { x: 40, y: 520, R: 70, rot: -30 },
];
const GLINTS = [
  [180, 60],
  [560, 140],
  [760, 380],
  [340, 300],
  [940, 300],
  [90, 340],
  [660, 560],
];

export function StarField({ className = '', tone = 'blue' }: { className?: string; tone?: 'blue' | 'violet' }) {
  const id = useSvgId();
  const reduce = useReducedMotion();
  const c = tone === 'blue' ? { base: '#123070', mid: '#2b5bc4', dot: '#a9c8ff' } : { base: '#2a1a5e', mid: '#5b3cc4', dot: '#d6c8ff' };
  return (
    <svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}bg`} cx="0.4" cy="0.35" r="0.9">
          <stop offset="0" stopColor={c.mid} />
          <stop offset="0.55" stopColor={c.base} />
          <stop offset="1" stopColor="#03050c" />
        </radialGradient>
        <pattern id={`${id}dots`} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="3.2" height="3.2" rx="0.8" fill={c.dot} />
        </pattern>
        <filter id={`${id}spray`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="10" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={`${id}air`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`${id}glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${id}speck`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 4.2" />
        </filter>
      </defs>
      <rect width="1000" height="620" fill={`url(#${id}bg)`} />
      {/* Airbrushed black */}
      {STARS.map((s, i) => (
        <path key={`a${i}`} d={starPath(s.x + 14, s.y + 12, s.R * 1.15, s.R * 0.5, -90 + s.rot)} fill="#000" opacity="0.85" filter={`url(#${id}air)`} />
      ))}
      <rect width="1000" height="620" filter={`url(#${id}speck)`} opacity="0.55" />
      {/* Dot-screen stars with sprayed edges, drifting slowly */}
      {STARS.map((s, i) => (
        <motion.g
          key={`s${i}`}
          filter={`url(#${id}spray)`}
          animate={reduce ? undefined : { x: [0, i % 2 ? 6 : -6, 0], y: [0, i % 3 ? -5 : 5, 0], rotate: [0, i % 2 ? 2 : -2, 0] }}
          transition={{ duration: 9 + i, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: `${s.x}px ${s.y}px` }}
        >
          <path d={starPath(s.x, s.y, s.R, s.R * 0.44, -90 + s.rot)} fill={`url(#${id}dots)`} opacity="0.9" />
          <path d={starPath(s.x, s.y, s.R * 0.66, s.R * 0.29, -90 + s.rot)} fill="#05070f" opacity="0.65" />
          <path d={starPath(s.x, s.y, s.R * 0.5, s.R * 0.22, -90 + s.rot)} fill={`url(#${id}dots)`} />
        </motion.g>
      ))}
      {/* Glints */}
      {GLINTS.map(([x, y], i) => (
        <g key={`g${i}`} transform={`translate(${x} ${y})`} filter={`url(#${id}glow)`}>
          <path
            className="sparkle"
            style={{ animationDelay: `${i * 0.45}s`, transformBox: 'fill-box', transformOrigin: 'center' }}
            d="M0 -14 C1 -3 3 -1 14 0 C3 1 1 3 0 14 C-1 3 -3 1 -14 0 C-3 -1 -1 -3 0 -14Z"
            fill="#eaf2ff"
          />
        </g>
      ))}
    </svg>
  );
}

/* ═══ Holographic foil card ══════════════════════════════════════════
   Tilts toward the pointer; the rainbow film and the glare move with it. */
export function HoloCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = usePointerVars<HTMLDivElement>();
  const reduce = useReducedMotion();
  return (
    <div className={`[perspective:1400px] ${className}`}>
      <div
        ref={ref}
        className="relative isolate overflow-hidden rounded-[18px] border border-white/40 shadow-[0_40px_90px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out"
        style={{
          ['--mx' as string]: 0.5,
          ['--my' as string]: 0.5,
          transform: reduce ? undefined : 'rotateY(calc((var(--mx) - 0.5) * 14deg)) rotateX(calc((0.5 - var(--my)) * 12deg))',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Silver base */}
        <div className="absolute inset-0 -z-30 bg-[linear-gradient(135deg,#dfe4ea,#9aa3ad_45%,#e9edf1)]" />
        {/* Iridescent film */}
        <div
          className="absolute inset-0 -z-20 opacity-90 mix-blend-color-dodge"
          style={{
            backgroundImage:
              'linear-gradient(115deg, #ff9fe0 0%, #9fe8ff 14%, #c7a7ff 28%, #fff1a6 42%, #a6ffd4 56%, #ff9fe0 70%, #9fe8ff 84%, #c7a7ff 100%)',
            backgroundSize: '320% 320%',
            backgroundPosition: 'calc(var(--mx) * 100%) calc(var(--my) * 100%)',
          }}
        />
        {/* Diffraction lines + halftone */}
        <div className="absolute inset-0 -z-10 opacity-35 mix-blend-overlay [background:repeating-linear-gradient(115deg,rgba(255,255,255,0.6)_0_1px,transparent_1px_4px)]" />
        <div className="absolute inset-0 -z-10 opacity-40 mix-blend-multiply [background-image:radial-gradient(#1b1f24_1.1px,transparent_1.4px)] [background-size:7px_7px] [mask-image:radial-gradient(circle_at_80%_85%,#000_0,transparent_60%)]" />
        {/* Glare */}
        <div
          className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay"
          style={{ background: 'radial-gradient(circle at calc(var(--mx) * 100%) calc(var(--my) * 100%), rgba(255,255,255,0.95), rgba(255,255,255,0) 45%)' }}
        />
        <div className="grain pointer-events-none absolute inset-0 z-10" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

/** Black four-point sparkle cut-out (for the holo card). */
export function InkSparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M50 0 C55 38 62 45 100 50 C62 55 55 62 50 100 C45 62 38 55 0 50 C38 45 45 38 50 0Z" fill="#07090b" />
    </svg>
  );
}

/* ═══ Compact disc ═══════════════════════════════════════════════════ */
export function CompactDisc({ className = '' }: { className?: string }) {
  const ref = usePointerVars<HTMLDivElement>();
  return (
    <div ref={ref} className={`relative aspect-square ${className}`} style={{ ['--mx' as string]: 0.5, ['--my' as string]: 0.5 }} aria-hidden="true">
      <div
        className="absolute inset-0 animate-[spin_9s_linear_infinite] rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
        style={{
          background:
            'conic-gradient(from calc(var(--mx) * 180deg), #f4f8ff, #7aa6ff 8%, #1f4fd8 14%, #e9f1ff 22%, #ffffff 30%, #9ec4ff 38%, #2f5fe0 46%, #f7fbff 52%, #c9dcff 60%, #1d47c9 68%, #eaf2ff 76%, #ffffff 84%, #6f9dff 92%, #f4f8ff)',
          WebkitMaskImage: 'radial-gradient(circle, transparent 0 7.5%, #000 7.8%)',
          maskImage: 'radial-gradient(circle, transparent 0 7.5%, #000 7.8%)',
        }}
      >
        {/* Rainbow diffraction band */}
        <div
          className="absolute inset-0 rounded-full opacity-60 mix-blend-color-dodge"
          style={{ background: 'conic-gradient(from 40deg, transparent 0 8%, #ff8adf 10%, #7ff0ff 12%, #fff38a 14%, transparent 17% 58%, #ff8adf 60%, #7ff0ff 62%, #fff38a 64%, transparent 67%)' }}
        />
        {/* Grain, like an over-exposed scan */}
        <div className="grain absolute inset-0 rounded-full opacity-40" />
      </div>
      {/* Clear hub */}
      <div className="absolute inset-[34%] rounded-full border-[6px] border-white/35 bg-[radial-gradient(circle,transparent_0_36%,rgba(160,190,255,0.35)_37%,rgba(255,255,255,0.15)_70%,rgba(60,100,220,0.5)_100%)] shadow-[inset_0_0_18px_rgba(255,255,255,0.5)]" />
      <div className="absolute inset-[44%] rounded-full border-2 border-white/60" />
    </div>
  );
}

/* ═══ Live television static ═════════════════════════════════════════ */
export function Static({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const w = (cv.width = 160);
    const h = (cv.height = 120);
    const img = ctx.createImageData(w, h);
    const draw = () => {
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        d[i] = v * 0.86;
        d[i + 1] = v * 0.95;
        d[i + 2] = v;
        d[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    };
    draw();
    if (reduce) return;
    let raf = 0;
    let last = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 55) return;
      last = t;
      draw();
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduce]);
  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden="true" />;
}

/** SMPTE-style colour bars. */
export function ColorBars({ label }: { label?: string }) {
  const top = ['#c0c0c0', '#c0c000', '#00c0c0', '#00c000', '#c000c0', '#c00000', '#0000c0'];
  const mid = ['#0000c0', '#131313', '#c000c0', '#131313', '#00c0c0', '#131313', '#c0c0c0'];
  return (
    <div className="relative flex h-full w-full flex-col" aria-hidden="true">
      <div className="flex flex-[7]">
        {top.map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
      <div className="flex flex-1">
        {mid.map((c, i) => (
          <span key={i} className="flex-1" style={{ background: c }} />
        ))}
      </div>
      <div className="flex flex-[2]">
        <span className="flex-[5] bg-[#00214c]" />
        <span className="flex-[5] bg-white" />
        <span className="flex-[5] bg-[#32006a]" />
        <span className="flex-[9] bg-[#131313]" />
      </div>
      {label && <span className="mono absolute left-1/2 top-[38%] -translate-x-1/2 bg-black px-3 py-1.5 text-[12px] text-white">{label}</span>}
    </div>
  );
}

/* ═══ CRT television set ═════════════════════════════════════════════ */
export function TV({ children, channel, className = '', glow = 'rgba(150,200,255,0.25)' }: { children: ReactNode; channel?: string; className?: string; glow?: string }) {
  return (
    <div
      className={`relative flex gap-2 rounded-[16px] p-[10px] ${className}`}
      style={{
        background: 'linear-gradient(160deg, #3a3d42 0%, #1c1e21 45%, #121315 100%)',
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -2px 0 rgba(0,0,0,0.6), 0 24px 50px rgba(0,0,0,0.7), 0 0 60px ${glow}`,
      }}
    >
      {/* Screen */}
      <div className="relative min-w-0 flex-1 overflow-hidden rounded-[14%/18%] bg-black shadow-[inset_0_0_0_3px_#050505,inset_0_0_30px_rgba(0,0,0,0.9)]">
        <div className="absolute inset-0">{children}</div>
        <div className="pointer-events-none absolute inset-0 [background:repeating-linear-gradient(90deg,rgba(255,0,60,0.08)_0_1px,rgba(0,255,120,0.08)_1px_2px,rgba(0,90,255,0.08)_2px_3px)]" />
        <div className="scanlines pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute inset-0 rounded-[14%/18%] shadow-[inset_0_0_40px_14px_rgba(0,0,0,0.75)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.04)_28%,transparent_45%)]" />
      </div>
      {/* Control panel */}
      <div className="flex w-[34px] shrink-0 flex-col items-center gap-2 py-1" aria-hidden="true">
        {channel && <span className="mono rounded-[3px] bg-black px-1 py-0.5 text-[8.5px] text-[#ff5a3c] shadow-[0_0_6px_rgba(255,90,60,0.6)]">{channel}</span>}
        <span className="h-5 w-5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8e949b,#2a2d31_60%,#0d0e10)] shadow-[0_2px_3px_rgba(0,0,0,0.7)]" />
        <span className="h-5 w-5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8e949b,#2a2d31_60%,#0d0e10)] shadow-[0_2px_3px_rgba(0,0,0,0.7)]" />
        <span className="mt-auto h-10 w-full rounded-[3px] [background:repeating-linear-gradient(180deg,#0b0c0d_0_2px,#2a2d31_2px_4px)]" />
      </div>
    </div>
  );
}
