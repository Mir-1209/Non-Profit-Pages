import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'wouter';

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/* ─── Fade/rise on enter ──────────────────────────────────────────── */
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
export function Marquee({ children, speed = 40, className = '', reverse = false }: { children: ReactNode; speed?: number; className?: string; reverse?: boolean }) {
  const items = Children.toArray(children);
  return (
    <div className={`flex overflow-hidden select-none ${className}`} aria-hidden="true">
      <div className={`flex shrink-0 will-change-transform ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`} style={{ ['--marquee-speed' as string]: `${speed}s` }}>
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

/* ─── Buttons: glowing pills ─────────────────────────────────────── */
type PillProps = {
  href: string;
  children: ReactNode;
  /** ink = filled phosphor · signal = chrome · paper/ghost = outline */
  variant?: 'ink' | 'paper' | 'signal' | 'ghost' | 'ghost-dark';
  className?: string;
};

export function Pill({ href, children, variant = 'ink', className = '' }: PillProps) {
  const styles: Record<string, string> = {
    ink: 'btn-phos',
    signal: 'btn-chrome',
    paper: 'btn-ghost',
    ghost: 'btn-ghost',
    'ghost-dark': 'btn-ghost',
  };
  const cls = `pill group px-6 py-3 text-[13px] transition-[background,filter,transform] duration-200 active:translate-y-px ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <Arrow className="h-3 w-3 transition-transform duration-300 group-hover:rotate-45" />
    </>
  );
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

/** A small outline label in the style of the reference pills. */
export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`pill crt-soft px-4 py-1.5 text-[11px] tracking-[0.06em] ${className}`}>{children}</span>;
}

/* ═══ Find & replace ════════════════════════════════════════════════ */

/**
 * A misconception struck through in pink, with the correction written above
 * it. Screen readers hear only the corrected sentence.
 */
export function Strike({ wrong, right, className = '', delay = 0.2 }: { wrong: string; right: string; className?: string; delay?: number; dark?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const on = inView || reduce;
  return (
    <span ref={ref} className={`relative mt-[0.62em] inline-block ${className}`}>
      <span className="sr-only">{right}</span>
      <span aria-hidden="true" className="strike-wrap">
        <motion.span className="inline-block" animate={on ? { opacity: 0.28 } : { opacity: 1 }} transition={{ duration: 0.6, delay: delay + 0.4 }}>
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
        className="crt absolute bottom-[80%] left-[0.08em] whitespace-nowrap font-mono text-[0.46em] font-[600] normal-case leading-none tracking-[-0.02em]"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: EASE, delay: delay + 0.6 }}
      >
        ‸{right}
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
    <ol className={`rule mt-12 space-y-2 border-t pt-4 text-[13px] leading-relaxed text-dim ${className}`}>
      {notes.map((n, i) => (
        <li key={i} id={`fn-${i + 1}`} className="grid grid-cols-[36px_1fr]">
          <span className="mono pt-[2px] text-mint">[{i + 1}]</span>
          <span>{n}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * A numbered section: a thin mono header rail ("§ 01 —— TITLE"), then content.
 * `margin` is kept for compatibility and shown as a short note under the rail.
 */
export function Section({
  n,
  title,
  margin,
  children,
  className = '',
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
    <section id={id} className={`gutter relative ${className}`}>
      <div className="mono mb-12 flex items-center gap-4 text-dim">
        <span className="text-mint">§ {n}</span>
        <span className="h-px flex-1 bg-[var(--line-strong)]" />
        <span className="crt-soft">{title}</span>
        <span className="hidden gap-1 sm:flex" aria-hidden="true">
          <span className="h-2 w-2 bg-faint" />
          <span className="h-2 w-2 bg-faint" />
          <span className="h-2 w-2 bg-mint shadow-[0_0_8px_#72ffb6]" />
        </span>
      </div>
      {margin ? <p className="mono -mt-8 mb-10 max-w-[560px] normal-case tracking-[0.02em] text-faint">{margin}</p> : null}
      {children}
    </section>
  );
}

/** A photo in a classic greyscale Win98 picture window. */
export function Figure({ n, caption, children, className = '' }: { n: number | string; caption: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`w98 ${className}`}>
      <div className="w98-title flex items-center justify-between px-1.5 py-[3px]">
        <span className="truncate">img_{String(n).padStart(3, '0')}.bmp</span>
        <span className="flex gap-[2px]" aria-hidden="true">
          <span className="w98-btn">_</span>
          <span className="w98-btn">×</span>
        </span>
      </div>
      <div className="w98-sunken relative mt-[3px] overflow-hidden bg-black p-[2px]">{children}</div>
      <figcaption className="w98-sunken mt-[3px] truncate px-2 py-1 font-mono text-[11.5px] text-[#222]">{caption}</figcaption>
    </figure>
  );
}

/** ☑ achieved / ☐ planned — keeps achievements and intentions visibly apart. */
export function Check({ done }: { done: boolean }) {
  return (
    <span
      aria-label={done ? 'Achieved' : 'Planned'}
      className={`mt-[3px] grid h-4 w-4 shrink-0 place-items-center border ${done ? 'border-mint bg-mint/15 text-mint shadow-[0_0_8px_rgba(114,255,182,0.5)]' : 'border-dashed border-faint'}`}
    >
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
      className={`relative overflow-hidden bg-panel ${className}`}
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

/** Four-point sparkle star that twinkles. */
export function Sparkle({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={`sparkle ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor" />
    </svg>
  );
}

/** A dark window with a bevelled title bar. */
export function Window({
  title,
  children,
  className = '',
  bodyClassName = '',
  icon,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  icon?: ReactNode;
}) {
  return (
    <div className={`win ${className}`}>
      <div className="win-title flex items-center justify-between gap-3 px-2.5 py-1.5">
        <div className="mono flex min-w-0 items-center gap-2 text-[11px] normal-case tracking-[0.04em]">
          {icon ?? <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint shadow-[0_0_6px_#72ffb6]" />}
          <span className="truncate">{title}</span>
        </div>
        <div className="flex shrink-0 gap-1" aria-hidden="true">
          <span className="win-btn">_</span>
          <span className="win-btn">□</span>
          <span className="win-btn">×</span>
        </div>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
