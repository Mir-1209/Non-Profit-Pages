import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState, type ReactNode, type RefObject } from 'react';
import { photo, photos, stories, type Photo } from '../config/gallery';
import { mailto } from '../config/site';
import { useLenis } from '../lib/smooth';
import { EASE, Marquee, Sparkle } from './primitives';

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
    <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-ink/70 p-3 sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Photo: ${p.caption}`}
        className="win w-full max-w-[1100px]"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="win-title flex items-center justify-between px-3 py-1.5">
          <span className="pixel truncate text-[14px] normal-case">
            {p.file} — GCL Picture Viewer
          </span>
          <button type="button" onClick={onClose} className="win-btn close" aria-label="Close photo">
            ×
          </button>
        </div>
        <div className="grid place-items-center bg-[#1b2440]">
          <img src={p.src} alt={p.alt} className="max-h-[72vh] w-auto object-contain" />
        </div>
        <div className="win-body-silver flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 px-3 py-2.5">
          <span className="text-[15px] font-[600]">{p.caption}</span>
          <span className="flex items-center gap-2">
            <span className="pixel text-[13px] normal-case text-mute">
              {index + 1} of {list.length}
            </span>
            <button type="button" onClick={() => onMove(-1)} className="btn-chrome rounded-full px-4 py-1.5 text-[14px] font-[700]" aria-label="Previous photo">
              ◀ Prev
            </button>
            <button type="button" onClick={() => onMove(1)} className="btn-aqua rounded-full px-4 py-1.5 text-[14px] font-[700]" aria-label="Next photo">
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

/* ─── "My Pictures" explorer window ─────────────────────────────── */
export function PhotoExplorer({ title = 'C:\\GCL\\My Pictures\\Impact', children }: { title?: string; children?: ReactNode }) {
  const { openAt, viewer } = useViewer(photos);
  const [view, setView] = useState<'big' | 'small'>('big');

  return (
    <div className="win">
      <div className="win-title flex items-center justify-between px-3 py-1.5">
        <span className="pixel flex items-center gap-2 text-[14px] normal-case">
          <span aria-hidden="true">📁</span> My Pictures — Impact
        </span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="win-btn">_</span>
          <span className="win-btn">□</span>
          <span className="win-btn close">×</span>
        </span>
      </div>
      {/* Toolbar + address */}
      <div className="flex flex-wrap items-center gap-2 border-b border-ink/15 bg-[#f3f5fb] px-3 py-2">
        <span className="pixel text-[13px] normal-case text-ink/60">Address</span>
        <span className="pixel min-w-0 flex-1 truncate rounded-[3px] border-2 border-[#6b7ea8] bg-white px-2 py-0.5 text-[13px] normal-case">{title}</span>
        <div className="flex gap-1" role="group" aria-label="Thumbnail size">
          {(['big', 'small'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`pixel rounded-[3px] border-2 px-2 py-0.5 text-[13px] normal-case ${view === v ? 'border-pen bg-paper-2' : 'border-ink/20 bg-white'}`}
            >
              {v === 'big' ? 'Large icons' : 'Thumbnails'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-[230px_1fr]">
        {/* XP task pane */}
        <aside className="hidden flex-col gap-4 bg-[linear-gradient(180deg,#7aa7f0,#5b86da)] p-4 md:flex">
          <div className="overflow-hidden rounded-[6px] bg-white">
            <div className="pixel bg-[linear-gradient(90deg,#fff,#c6d6f7)] px-3 py-1.5 text-[13px] normal-case text-[#0b3a9e]">Picture tasks</div>
            <ul className="space-y-1.5 p-3 text-[14px]">
              <li>
                <button type="button" className="link-u text-pen" onClick={() => openAt(0)}>
                  ▶ View as a slideshow
                </button>
              </li>
              <li>
                <a className="link-u text-pen" href={mailto('Photos for the GCL website')}>
                  ✉ Send us your photos
                </a>
              </li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-[6px] bg-white">
            <div className="pixel bg-[linear-gradient(90deg,#fff,#c6d6f7)] px-3 py-1.5 text-[13px] normal-case text-[#0b3a9e]">Details</div>
            <div className="space-y-1 p-3 text-[13px] leading-snug text-mute">
              <div>
                <strong className="text-ink">{photos.length} pictures</strong> from GCL sessions
              </div>
              <div>Every photo is a real classroom, workshop or team moment.</div>
            </div>
          </div>
          {children}
        </aside>
        <ul className={`grid gap-3 bg-white p-3 sm:p-4 ${view === 'big' ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-6'}`}>
          {photos.map((p, i) => (
            <li key={p.file}>
              <button type="button" onClick={() => openAt(i)} className="group block w-full rounded-[4px] p-1.5 text-left hover:bg-paper-2 focus-visible:bg-paper-2" aria-label={`Open photo: ${p.caption}`}>
                <span className="block overflow-hidden border-2 border-white shadow-[0_0_0_1px_rgba(10,22,51,0.25)]">
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                </span>
                <span className="pixel mt-1.5 block truncate text-center text-[12px] normal-case text-ink/80">{p.file.replace(/\.(webp|png|jpe?g)$/i, '.jpg')}</span>
                {view === 'big' && <span className="block truncate text-center text-[13px] text-mute">{p.caption}</span>}
              </button>
            </li>
          ))}
          <li>
            <a href={mailto('Photos for the GCL website')} className="grid aspect-[4/3] place-items-center rounded-[4px] border-2 border-dashed border-pen/50 p-3 text-center text-[13px] text-pen hover:bg-paper-2">
              <span>
                <span className="display block text-[34px] leading-none">+</span>
                More photos coming soon
              </span>
            </a>
          </li>
        </ul>
      </div>
      <div className="pixel flex justify-between border-t border-ink/15 bg-[#f3f5fb] px-3 py-1 text-[12px] normal-case text-ink/60">
        <span>{photos.length} objects</span>
        <span>Click any picture to open it</span>
      </div>
      {viewer}
    </div>
  );
}

/* ─── Draggable photo window (hero desktop) ─────────────────────── */
export function PhotoWindow({
  photo,
  className = '',
  rotate = 0,
  constraints,
  delay = 0,
  onOpen,
}: {
  photo: Photo;
  className?: string;
  rotate?: number;
  constraints: RefObject<HTMLElement | null>;
  delay?: number;
  onOpen?: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      drag={!reduce}
      dragConstraints={constraints}
      dragElastic={0.15}
      whileDrag={{ scale: 1.04, zIndex: 30, cursor: 'grabbing' }}
      initial={reduce ? false : { opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={`win absolute cursor-grab touch-none select-none ${className}`}
    >
      <div className="win-title flex items-center justify-between px-2 py-1">
        <span className="pixel truncate text-[12px] normal-case">{photo.file.replace(/\.(webp|png|jpe?g)$/i, '.jpg')}</span>
        <span className="win-btn close h-4 w-4 text-[10px]" aria-hidden="true">
          ×
        </span>
      </div>
      <button type="button" onClick={onOpen} className="block w-full" aria-label={`Open photo: ${photo.caption}`}>
        <img src={photo.src} alt={photo.alt} draggable={false} className="pointer-events-none aspect-[4/3] w-full object-cover" />
      </button>
      <figcaption className="win-body-silver truncate border-t border-ink/15 px-2 py-1 text-[12px] text-mute">{photo.caption}</figcaption>
    </motion.figure>
  );
}

/* ─── Endless film strip of every photo ─────────────────────────── */
export function FilmStrip({ speed = 80, exclude = [] }: { speed?: number; exclude?: string[] }) {
  // Skip the photos the page already shows, and tint each frame so the strip
  // reads as a pattern rather than a repeat: blue, pink, lime, lilac…
  const list = photos.filter((p) => !exclude.includes(p.file));
  const tints = ['bg-pen', 'bg-pink', 'bg-[#4aa82a]', 'bg-[#7d5cff]'];
  return (
    <div className="border-y-4 border-ink bg-ink py-3">
      <Marquee speed={speed}>
        {list.map((p, i) => (
          <div key={p.file} className="mr-3 shrink-0 bg-ink px-1">
            <div className="mb-1.5 flex gap-2" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, k) => (
                <span key={k} className="h-2 w-3 rounded-[1px] bg-paper/80" />
              ))}
            </div>
            <div className={`group overflow-hidden ${tints[i % tints.length]}`}>
              <img src={p.src} alt="" loading="lazy" className="h-[130px] w-[190px] object-cover opacity-90 mix-blend-luminosity sm:h-[160px] sm:w-[240px]" />
            </div>
            <div className="mt-1.5 flex gap-2" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, k) => (
                <span key={k} className="h-2 w-3 rounded-[1px] bg-paper/80" />
              ))}
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}

/* ─── Polaroid collage ──────────────────────────────────────────── */
export function PolaroidWall({ list, className = '' }: { list: Photo[]; className?: string }) {
  const { openAt, viewer } = useViewer(list);
  const tilts = [-3, 2, -1.5, 3, -2.5, 1.5];
  return (
    <div className={className}>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
        {list.map((p, i) => (
          <motion.li
            key={p.file}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 10 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.08 }}
            className="relative"
          >
            <button type="button" onClick={() => openAt(i)} className="polaroid block w-full text-left" aria-label={`Open photo: ${p.caption}`}>
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover" />
              <span className="pixel mt-2 block truncate text-center text-[14px] normal-case text-ink">{p.caption}</span>
            </button>
            {i % 3 === 0 && (
              <span className="pointer-events-none absolute -right-2 -top-3">
                <Sparkle className="h-7 w-7 text-pink" delay={i * 0.3} />
              </span>
            )}
          </motion.li>
        ))}
      </ul>
      {viewer}
    </div>
  );
}

/* ─── Photo stories: a slideshow with what is happening in each picture ─── */
export function PhotoStories() {
  const reduce = useReducedMotion();
  const list = stories.map((s) => ({ ...s, photo: photo(s.file) }));
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const { openAt, viewer } = useViewer(list.map((s) => s.photo));
  const running = !reduce && !paused && !hover;
  const DURATION = 7000;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % list.length), DURATION);
    return () => window.clearTimeout(t);
  }, [i, running, list.length]);

  const s = list[i];
  const go = (d: number) => setI((n) => (n + d + list.length) % list.length);

  return (
    <div className="win" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocusCapture={() => setHover(true)} onBlurCapture={() => setHover(false)}>
      <div className="win-title flex items-center justify-between gap-3 px-3 py-1.5">
        <span className="pixel truncate text-[14px] normal-case">
          📷 GCL Stories — {i + 1} of {list.length}
        </span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="win-btn">_</span>
          <span className="win-btn">□</span>
          <span className="win-btn close">×</span>
        </span>
      </div>
      <div className="grid lg:grid-cols-[1.55fr_1fr]">
        {/* Picture */}
        <div className="relative bg-[#1b2440]">
          <button type="button" onClick={() => openAt(i)} className="group relative block aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]" aria-label={`Open photo full size: ${s.title}`}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.img
                key={s.file}
                src={s.photo.src}
                alt={s.photo.alt}
                className="absolute inset-0 h-full w-full object-cover"
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
              />
            </AnimatePresence>
            <span className="pixel absolute bottom-3 right-3 rounded-[4px] bg-ink/75 px-2 py-1 text-[12px] normal-case text-white opacity-0 transition-opacity group-hover:opacity-100">
              ⤢ full size
            </span>
          </button>
          {/* Slideshow controls */}
          <div className="win-body-silver flex items-center gap-2 border-t border-ink/15 px-3 py-2">
            <button type="button" onClick={() => go(-1)} className="btn-chrome grid h-8 w-8 place-items-center rounded-full text-[12px]" aria-label="Previous story">
              ◀
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="btn-chrome grid h-8 w-8 place-items-center rounded-full text-[12px]"
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={paused}
            >
              {paused || reduce ? '▶' : '❚❚'}
            </button>
            <button type="button" onClick={() => go(1)} className="btn-aqua grid h-8 w-8 place-items-center rounded-full text-[12px]" aria-label="Next story">
              ▶
            </button>
            <div className="xp-progress ml-2 h-4 flex-1 overflow-hidden">
              <motion.span
                key={`${i}-${running}`}
                initial={{ width: running ? '0%' : '100%' }}
                animate={{ width: '100%' }}
                transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
              />
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="flex flex-col bg-white p-5 sm:p-7">
          <div aria-live="polite" className="min-h-[190px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={s.file} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
                <div className="pixel text-[13px] normal-case text-pen">
                  Story {String(i + 1).padStart(2, '0')} · {s.kicker}
                </div>
                <h3 className="display mt-2 text-[clamp(32px,3.4vw,52px)]">{s.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-ink/85">{s.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <ul className="mt-auto grid grid-cols-4 gap-2 pt-6 sm:grid-cols-7 lg:grid-cols-4">
            {list.map((t, n) => (
              <li key={t.file}>
                <button
                  type="button"
                  onClick={() => setI(n)}
                  aria-pressed={n === i}
                  aria-label={`Story ${n + 1}: ${t.title}`}
                  className={`block w-full overflow-hidden rounded-[4px] border-2 transition-transform hover:-translate-y-0.5 ${n === i ? 'border-pink shadow-[0_0_0_2px_#ff4fc8]' : 'border-ink/20'}`}
                >
                  <img src={t.photo.src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {viewer}
    </div>
  );
}
