import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { photo, photos, stories, type Photo } from '../config/gallery';
import { mailto } from '../config/site';
import { useLenis } from '../lib/smooth';
import { EASE, Marquee } from './primitives';

const bmp = (file: string) => file.replace(/\.(webp|png|jpe?g)$/i, '.bmp');

/* ─── Picture viewer (lightbox) ─────────────────────────────────── */
function Viewer({ index, list, onClose, onMove }: { index: number; list: Photo[]; onClose: () => void; onMove: (d: number) => void }) {
  const lenis = useLenis();
  const p = list[index];
  useEffect(() => {
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [lenis, onClose, onMove]);

  return (
    <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-black/85 p-3 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Photo: ${p.caption}`}
        className="w98 w-full max-w-[1100px]"
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w98-title flex items-center justify-between px-1.5 py-[3px]">
          <span className="truncate">{bmp(p.file)} — GCL Viewer</span>
          <button type="button" onClick={onClose} className="w98-btn" aria-label="Close photo">
            ×
          </button>
        </div>
        <div className="w98-sunken mt-[3px] grid place-items-center bg-black p-[2px]">
          <img src={p.src} alt={p.alt} className="max-h-[72vh] w-auto object-contain" />
        </div>
        <div className="mt-[3px] flex flex-wrap items-center justify-between gap-3 px-1 py-1 font-mono text-[12px] text-[#111]">
          <span className="w98-sunken min-w-0 flex-1 truncate px-2 py-1">{p.caption}</span>
          <span className="flex items-center gap-1.5">
            <span className="px-2">
              {index + 1}/{list.length}
            </span>
            <button type="button" onClick={() => onMove(-1)} className="w98-raised px-3 py-1" aria-label="Previous photo">
              ◀ Prev
            </button>
            <button type="button" onClick={() => onMove(1)} className="w98-raised px-3 py-1" aria-label="Next photo">
              Next ▶
            </button>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function useViewer(list: Photo[]) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  const viewer = <AnimatePresence>{open !== null && <Viewer index={open} list={list} onClose={close} onMove={move} />}</AnimatePresence>;
  return { openAt: setOpen, viewer };
}

/* ─── Photo archive (press page) ────────────────────────────────── */
export function PhotoExplorer({ children }: { title?: string; children?: ReactNode }) {
  const { openAt, viewer } = useViewer(photos);
  return (
    <div className="win">
      <div className="win-title flex items-center justify-between px-3 py-1.5">
        <span className="mono text-[11px] normal-case tracking-[0.04em]">C:\GCL\archive — {photos.length} objects</span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="win-btn">_</span>
          <span className="win-btn">□</span>
          <span className="win-btn">×</span>
        </span>
      </div>
      <ul className="grid grid-cols-2 gap-px bg-[var(--line)] sm:grid-cols-3 lg:grid-cols-5">
        {photos.map((p, i) => (
          <li key={p.file} className="bg-panel">
            <button type="button" onClick={() => openAt(i)} className="group block w-full p-2 text-left" aria-label={`Open photo: ${p.caption}`}>
              <span className="block overflow-hidden">
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
              </span>
              <span className="mono mt-2 block truncate text-[10px] normal-case tracking-[0.02em] text-faint group-hover:text-mint">{bmp(p.file)}</span>
            </button>
          </li>
        ))}
        <li className="min-w-0 bg-panel">
          <a href={mailto('Photos for the GCL website')} className="grid h-full min-h-[120px] w-full place-items-center p-3 text-center text-[12px] text-dim hover:text-phos">
            <span className="mono text-[10.5px]">+ Send photos</span>
          </a>
        </li>
      </ul>
      {children}
      {viewer}
    </div>
  );
}

/* ─── Endless film strip ────────────────────────────────────────── */
export function FilmStrip({ speed = 80, exclude = [] }: { speed?: number; exclude?: string[] }) {
  // Skip the photos the page already shows; each frame is a monochrome tint
  // so the strip reads as a pattern rather than a repeat.
  const list = photos.filter((p) => !exclude.includes(p.file));
  const tints = ['bg-mint', 'bg-pink', 'bg-cyan', 'bg-chrome'];
  return (
    <div className="border-y border-[var(--line)] bg-black py-3">
      <Marquee speed={speed}>
        {list.map((p, i) => (
          <div key={p.file} className="mr-3 shrink-0 px-1">
            <div className="mb-1.5 flex gap-2" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, k) => (
                <span key={k} className="h-2 w-3 rounded-[1px] bg-fg/25" />
              ))}
            </div>
            <div className={`overflow-hidden ${tints[i % tints.length]}`}>
              <img src={p.src} alt="" loading="lazy" className="h-[120px] w-[176px] object-cover opacity-80 mix-blend-multiply grayscale sm:h-[150px] sm:w-[220px]" />
            </div>
            <div className="mt-1.5 flex gap-2" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, k) => (
                <span key={k} className="h-2 w-3 rounded-[1px] bg-fg/25" />
              ))}
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}

/* ─── Taped instant photos ──────────────────────────────────────── */
export function PolaroidWall({ list, className = '' }: { list: Photo[]; className?: string }) {
  const { openAt, viewer } = useViewer(list);
  const tilts = [-3, 2, -1.5, 3, -2.5, 1.5];
  return (
    <div className={className}>
      <ul className="grid grid-cols-2 gap-5 sm:gap-8 md:grid-cols-3">
        {list.map((p, i) => (
          <motion.li
            key={p.file}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 10 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.08 }}
            className="relative"
          >
            <button type="button" onClick={() => openAt(i)} className="polaroid block w-full text-left" aria-label={`Open photo: ${p.caption}`}>
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover" />
              <span className="mt-2.5 block truncate text-center font-mono text-[11.5px] text-[#333]">{p.caption}</span>
            </button>
          </motion.li>
        ))}
      </ul>
      {viewer}
    </div>
  );
}

/* ─── Paint-program tool palette (original line drawings) ───────── */
const TOOLS = [
  'M4 14 14 4l2 2L6 16H4z',
  'M5 15c0-3 3-4 5-6l3 3c-2 2-3 5-6 5H5z',
  'M10 4 5 16M10 4l5 12M7 12h6',
  'M4 16 16 4',
  'M4 10c3-6 6 6 12 0',
  'M4 5h12v10H4z',
  'M5 15 9 5h7l-4 10z',
  'M10 4a6 4 0 1 0 0.01 0',
];
const SWATCHES = ['#000', '#fff', '#5b6066', '#c3c6ca', '#2a2e33', '#9a9ea3', '#141618', '#e6e8ea', '#3c4146', '#7d8288', '#0d0f10', '#b0b4b8', '#4a4f55', '#d6d9dc'];

/* ─── Photo stories in a greyscale paint window ─────────────────── */
export function PhotoStories() {
  const reduce = useReducedMotion();
  const list = stories.map((s) => ({ ...s, photo: photo(s.file) }));
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const { openAt, viewer } = useViewer(list.map((s) => s.photo));
  const running = !reduce && !paused && !hover;
  const DURATION = 6500;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % list.length), DURATION);
    return () => window.clearTimeout(t);
  }, [i, running, list.length]);

  const s = list[i];
  const go = (d: number) => setI((n) => (n + d + list.length) % list.length);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocusCapture={() => setHover(true)} onBlurCapture={() => setHover(false)}>
      {/* The paint window */}
      <div className="w98 min-w-0">
        <div className="w98-title flex items-center justify-between px-1.5 py-[3px]">
          <span className="truncate">{bmp(s.file)} — GCL Paint</span>
          <span className="flex gap-[2px]" aria-hidden="true">
            <span className="w98-btn">_</span>
            <span className="w98-btn">□</span>
            <span className="w98-btn">×</span>
          </span>
        </div>
        <div className="flex gap-4 px-1.5 py-[3px] font-mono text-[11.5px] text-[#111]" aria-hidden="true">
          {['File', 'Edit', 'View', 'Image', 'Colors', 'Help'].map((m) => (
            <span key={m}>
              <u>{m[0]}</u>
              {m.slice(1)}
            </span>
          ))}
        </div>
        <div className="flex gap-[3px]">
          {/* Tool palette */}
          <div className="hidden w-[52px] shrink-0 grid-cols-2 content-start gap-[2px] p-[2px] sm:grid" aria-hidden="true">
            {TOOLS.map((d, k) => (
              <span key={k} className={`grid h-[24px] place-items-center ${k === 0 ? 'w98-sunken bg-[#d8dadc]' : 'w98-raised'}`}>
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="#111" strokeWidth="1.6">
                  <path d={d} />
                </svg>
              </span>
            ))}
          </div>
          {/* Canvas */}
          <div className="w98-sunken relative min-w-0 flex-1 overflow-hidden bg-[#7b7f84] p-[2px]">
            <button type="button" onClick={() => openAt(i)} className="relative block aspect-[4/3] w-full overflow-hidden bg-black sm:aspect-[16/10]" aria-label={`Open photo full size: ${s.title}`}>
              <AnimatePresence initial={false} mode="popLayout">
                <motion.img
                  key={s.file}
                  src={s.photo.src}
                  alt={s.photo.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
              </AnimatePresence>
              <span className="scanlines absolute inset-0 opacity-40" aria-hidden="true" />
            </button>
          </div>
        </div>
        {/* Colour palette + controls */}
        <div className="mt-[3px] flex items-center gap-2 px-[2px]">
          <div className="hidden gap-[2px] sm:grid sm:grid-flow-col sm:grid-rows-2" aria-hidden="true">
            {SWATCHES.map((c) => (
              <span key={c} className="w98-sunken h-[12px] w-[12px]" style={{ background: c }} />
            ))}
          </div>
          <div className="ml-auto flex gap-1">
            <button type="button" onClick={() => go(-1)} className="w98-raised px-2.5 py-1 font-mono text-[11px] text-[#111]" aria-label="Previous story">
              ◀
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="w98-raised px-2.5 py-1 font-mono text-[11px] text-[#111]"
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={paused}
            >
              {paused || reduce ? '▶' : '❚❚'}
            </button>
            <button type="button" onClick={() => go(1)} className="w98-raised px-2.5 py-1 font-mono text-[11px] text-[#111]" aria-label="Next story">
              ▶
            </button>
          </div>
        </div>
        <div className="mt-[3px] flex gap-[3px] font-mono text-[11px] text-[#222]">
          <span className="w98-sunken min-w-0 flex-1 truncate px-2 py-[3px]">{s.photo.alt}</span>
          <span className="w98-sunken hidden w-[96px] px-2 py-[3px] sm:block">
            {String(i + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Story text + index */}
      <div className="flex min-w-0 flex-col">
        <div aria-live="polite" className="min-h-[170px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={s.file} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>
              <div className="mono text-[11px] text-mint">
                {String(i + 1).padStart(2, '0')} — {s.kicker}
              </div>
              <h3 className="display crt mt-3 text-[clamp(30px,3vw,48px)]">{s.title}</h3>
              <p className="mt-4 max-w-[440px] text-[16.5px] leading-relaxed text-dim">{s.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 h-[3px] w-full overflow-hidden bg-[var(--line)]">
          <motion.span
            key={`${i}-${running}`}
            className="block h-full bg-mint shadow-[0_0_10px_#72ffb6]"
            initial={{ width: running ? '0%' : '100%' }}
            animate={{ width: '100%' }}
            transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
          />
        </div>
        <ol className="mt-6 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-1">
          {list.map((t, n) => (
            <li key={t.file}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-pressed={n === i}
                className={`mono flex w-full items-baseline gap-3 py-1.5 text-left text-[11px] transition-colors ${n === i ? 'text-phos' : 'text-faint hover:text-dim'}`}
              >
                <span className={n === i ? 'text-mint' : ''}>{String(n + 1).padStart(2, '0')}</span>
                <span className="truncate normal-case tracking-[0.02em]">{t.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      {viewer}
    </div>
  );
}

/* ─── The wall: every photo at once, in sliding rows ────────────── */
export function PhotoWall({ rows = 4 }: { rows?: number }) {
  // Deal photos into rows so neighbours differ; alternate direction and pace.
  const lanes = Array.from({ length: rows }, (_, r) => {
    const half = photos.filter((_, i) => i % 2 === r % 2);
    const k = (r * 5) % Math.max(1, half.length);
    return [...half.slice(k), ...half.slice(0, k)];
  });
  const widths = ['w-[210px] sm:w-[260px]', 'w-[160px] sm:w-[190px]', 'w-[240px] sm:w-[320px]', 'w-[180px] sm:w-[220px]'];
  return (
    <div className="relative space-y-3" aria-hidden="true">
      {lanes.map((lane, r) => (
        <Marquee key={r} speed={70 + r * 18} reverse={r % 2 === 1} className="hover:[&>div]:[animation-play-state:paused]">
          {lane.map((p, i) => (
            <figure key={`${p.file}-${i}`} className={`group relative mr-3 h-[130px] shrink-0 overflow-hidden bg-panel sm:h-[170px] ${widths[(i + r) % widths.length]}`}>
              <img src={p.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="halftone-screen absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-0" />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(0,0,0,0.75))] opacity-0 transition-opacity group-hover:opacity-100" />
              <figcaption className="mono absolute bottom-2 left-2 right-2 truncate text-[9.5px] text-phos opacity-0 transition-opacity group-hover:opacity-100">{p.caption}</figcaption>
            </figure>
          ))}
        </Marquee>
      ))}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[12vw] bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[12vw] bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}

/* ─── A small paint-window slideshow, no captions ───────────────── */
export function PhotoBox({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const list = stories.map((s) => photo(s.file));
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % list.length), 3200);
    return () => window.clearTimeout(t);
  }, [i, reduce, list.length]);
  const p = list[i];
  return (
    <div className={`w98 ${className}`}>
      <div className="w98-title flex items-center justify-between px-1.5 py-[3px]">
        <span className="truncate">{bmp(p.file)} — GCL Paint</span>
        <span className="flex gap-[2px]" aria-hidden="true">
          <span className="w98-btn">_</span>
          <span className="w98-btn">×</span>
        </span>
      </div>
      <div className="w98-sunken relative mt-[3px] overflow-hidden bg-black p-[2px]">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={p.file}
              src={p.src}
              alt={p.alt}
              className="absolute inset-0 h-full w-full object-cover"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
          </AnimatePresence>
          <span className="scanlines absolute inset-0 opacity-30" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-[3px] flex justify-end gap-[2px] px-[2px] pb-[1px]" aria-hidden="true">
        {list.map((_, k) => (
          <span key={k} className={`h-[7px] w-[7px] ${k === i ? 'bg-[#2d3136]' : 'w98-sunken'}`} />
        ))}
      </div>
    </div>
  );
}
