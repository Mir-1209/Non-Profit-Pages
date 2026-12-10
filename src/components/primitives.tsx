import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'wouter';

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/* ─── Lines that slide up from behind a mask ─────────────────────── */
export function MaskLines({
  lines,
  className = '',
  delay = 0,
  stagger = 0.08,
  as: Tag = 'div',
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const reduce = useReducedMotion();
  const MotionTag = motion[Tag] as typeof motion.div;
  return (
    <MotionTag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em] pt-[0.5em] -mt-[0.5em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: '110%' }}
            animate={inView || reduce ? { y: '0%' } : { y: '110%' }}
            transition={{ duration: 1.05, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/* ─── Simple fade/rise on enter ───────────────────────────────────── */
export function Rise({ children, delay = 0, className = '', y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Paragraph whose words ink in as you scroll ─────────────────── */
export function ScrollInk({ text, className = '', accent = [] as string[] }: { text: string; className?: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <InkWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={accent.includes(w.replace(/[.,—:]/g, ''))}>
          {w}
        </InkWord>
      ))}
    </p>
  );
}

function InkWord({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const reduce = useReducedMotion();
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }} className={accent ? 'serif italic text-pen' : ''}>
      {children}{' '}
    </motion.span>
  );
}

/* ─── Number that counts up when visible ─────────────────────────── */
export function Counter({ value, suffix = '', className = '', duration = 2 }: { value: number; suffix?: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration, ease: EASE, onUpdate: (v) => setDisplay(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);
  return (
    <span ref={ref} className={`tabular ${className}`}>
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

/* ─── Infinite marquee (CSS-driven) ──────────────────────────────── */
export function Marquee({ children, speed = 40, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  const items = Children.toArray(children);
  return (
    <div className={`flex overflow-hidden select-none ${className}`} aria-hidden="true">
      <div className="flex shrink-0 animate-marquee will-change-transform" style={{ ['--marquee-speed' as string]: `${speed}s` }}>
        {items}
        {items}
      </div>
    </div>
  );
}

/* ─── Arrow glyph ────────────────────────────────────────────────── */
export function Arrow({ className = '', dir = 'ne' }: { className?: string; dir?: 'ne' | 'e' | 's' }) {
  const rot = dir === 'e' ? 45 : dir === 's' ? 135 : 0;
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ transform: `rotate(${rot}deg)` }} fill="none" aria-hidden="true">
      <path d="M6 18 L18 6 M8 6 H18 V16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

/* ─── Button: a squared, document-style action ───────────────────── */
type PillProps = {
  href: string;
  children: ReactNode;
  variant?: 'ink' | 'paper' | 'signal' | 'ghost' | 'ghost-dark';
  className?: string;
};

export function Pill({ href, children, variant = 'ink', className = '' }: PillProps) {
  const base =
    'group relative inline-flex items-center justify-between gap-6 overflow-hidden px-5 py-3.5 text-[15px] font-[620] tracking-[-0.005em] transition-colors duration-300';
  const styles: Record<string, string> = {
    ink: 'bg-ink text-paper hover:bg-pen',
    paper: 'bg-paper text-ink hover:bg-signal',
    signal: 'bg-signal text-ink hover:bg-ink hover:text-paper',
    ghost: 'border border-ink text-ink hover:bg-ink hover:text-paper',
    'ghost-dark': 'border border-paper/40 text-paper hover:bg-paper hover:text-ink',
  };
  const inner = (
    <>
      <span>{children}</span>
      <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
    </>
  );
  const cls = `${base} ${styles[variant]} ${className}`;
  if (/^(https?:|mailto:|#)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/* ═══ Proof marks ═══════════════════════════════════════════════════ */

/**
 * A misconception, struck through by the editor's pen, with the correction
 * written in above it. Screen readers hear only the corrected sentence.
 */
export function Strike({ wrong, right, className = '', delay = 0.2, dark = false }: { wrong: string; right: string; className?: string; delay?: number; dark?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const on = inView || reduce;
  return (
    <span ref={ref} className={`relative mt-[0.62em] inline-block ${className}`}>
      <span className="sr-only">{right}</span>
      <span aria-hidden="true" className="strike-wrap">
        <motion.span className="inline-block" animate={on ? { opacity: 0.32 } : { opacity: 1 }} transition={{ duration: 0.6, delay: delay + 0.4 }}>
          {wrong}
        </motion.span>
        <motion.span
          className="strike-line"
          style={{ rotate: -2 }}
          initial={reduce ? false : { scaleX: 0 }}
          animate={on ? { scaleX: 1 } : undefined}
          transition={{ duration: 0.7, ease: EASE_IN_OUT, delay }}
        />
      </span>
      <motion.span
        aria-hidden="true"
        className={`serif absolute bottom-[78%] left-[0.1em] whitespace-nowrap text-[0.62em] italic leading-none tracking-[-0.02em] ${dark ? 'text-signal' : 'text-pen'}`}
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: EASE, delay: delay + 0.6 }}
      >
        <span className="mr-[0.08em] not-italic">‸</span>
        {right}
      </motion.span>
    </span>
  );
}

/** Superscript reference to a numbered note at the bottom of the section. */
export function Fn({ n }: { n: number }) {
  return (
    <a href={`#fn-${n}`} className="footnote-ref" aria-label={`Note ${n}`}>
      [{n}]
    </a>
  );
}

export function Footnotes({ notes, className = '' }: { notes: ReactNode[]; className?: string }) {
  return (
    <ol className={`rule mt-12 space-y-2 border-t pt-4 text-[13px] leading-relaxed text-mute ${className}`}>
      {notes.map((n, i) => (
        <li key={i} id={`fn-${i + 1}`} className="grid grid-cols-[36px_1fr]">
          <span className="mono pt-[2px] text-pen">[{i + 1}]</span>
          <span>{n}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * A numbered document section: the left rail carries the section number,
 * a title and optional margin notes; the body takes the rest of the measure.
 */
export function Section({
  n,
  title,
  margin,
  children,
  className = '',
  dark = false,
  id,
}: {
  n: string;
  title: string;
  margin?: ReactNode;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={`gutter ${dark ? 'on-dark bg-ink text-paper' : ''} ${className}`}>
      <div className={`grid gap-x-10 gap-y-8 border-t pt-6 md:grid-cols-[200px_1fr] lg:grid-cols-[260px_1fr] ${dark ? 'border-paper/30' : 'rule-strong'}`}>
        <div className="md:sticky md:top-[96px] md:self-start">
          <div className="flex items-baseline gap-3 md:block">
            <div className={`mono ${dark ? 'text-signal' : 'text-pen'}`}>§ {n}</div>
            <div className="mono md:mt-2">{title}</div>
          </div>
          {margin && <div className={`mt-6 hidden max-w-[220px] text-[13px] leading-relaxed md:block ${dark ? 'text-paper/55' : 'text-mute'}`}>{margin}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** A captioned figure — every photo on the site is labelled like a plate in a report. */
export function Figure({ n, caption, children, className = '' }: { n: number | string; caption: string; children: ReactNode; className?: string }) {
  return (
    <figure className={className}>
      <div className="relative overflow-hidden bg-ink-2">{children}</div>
      <figcaption className="mt-2 flex gap-3 text-[13px] leading-snug text-mute">
        <span className="mono shrink-0 pt-[2px] text-pen">Fig. {n}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

/** ☑ achieved / ☐ planned — keeps achievements and intentions visibly apart. */
export function Check({ done }: { done: boolean }) {
  return (
    <span aria-label={done ? 'Achieved' : 'Planned'} className={`mt-[3px] grid h-5 w-5 shrink-0 place-items-center border ${done ? 'border-pen bg-pen text-white' : 'border-dashed border-ink/50'}`}>
      {done && (
        <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
          <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      )}
    </span>
  );
}

/* ─── Image that un-crops into place on enter ────────────────────── */
export function RevealImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-ink-2 ${className}`}
      initial={reduce ? false : { clipPath: 'inset(12% 8% 12% 8%)' }}
      animate={inView || reduce ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduce ? false : { scale: 1.15 }}
        animate={inView || reduce ? { scale: 1 } : undefined}
        transition={{ duration: 1.6, ease: EASE }}
      />
    </motion.div>
  );
}
