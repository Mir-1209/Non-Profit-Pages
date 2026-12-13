import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { aboutTabs } from '../config/site';
import { StarField } from './Fx';
import { EASE, Sparkle } from './primitives';

/**
 * Inner-page opener: a dark CRT screen with a path readout, a phosphor
 * headline and, on the four About pages, pill tabs.
 */
export function PageHero({
  n,
  label,
  title,
  intro,
  aside,
  tabs = false,
  backdrop,
}: {
  n: string;
  label: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
  /** Show the About tabs (Who we are · Research · Chapters · Olympiad). */
  tabs?: boolean;
  /** Replace the star field with another live background. */
  backdrop?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const [location] = useLocation();
  const path = `C:\\GCL\\${tabs && location !== '/about' ? `ABOUT\\${location.slice(1).toUpperCase()}` : location.slice(1).toUpperCase() || 'HOME'}`;

  return (
    <section className="relative isolate overflow-hidden pt-[60px]">
      {backdrop ? <div className="absolute inset-0 -z-10">{backdrop}</div> : <StarField className="absolute inset-0 -z-10 h-full w-full opacity-60" />}
      <div className={`absolute inset-0 -z-10 ${backdrop ? 'bg-[linear-gradient(90deg,#050607_0%,rgba(5,6,7,0.7)_38%,rgba(5,6,7,0.05)_100%)]' : 'bg-[linear-gradient(90deg,#050607_0%,rgba(5,6,7,0.85)_45%,rgba(5,6,7,0.35)_100%)]'}`} aria-hidden="true" />
      <div className="scanlines absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

      <motion.div
        className="gutter relative pb-16 pt-14 md:pb-20 md:pt-20"
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="mono flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-faint">
          <span className="text-mint">§ {n}</span>
          <span>{path}</span>
          <span className="blink text-mint">▌</span>
          <span className="ml-auto hidden sm:inline">{label}</span>
        </div>

        {tabs && (
          <nav aria-label="About sections" className="mt-8 flex flex-wrap gap-2">
            {aboutTabs.map((t) => {
              const on = location === t.href;
              return (
                <Link key={t.href} href={t.href} aria-current={on ? 'page' : undefined} className={`pill px-4 py-1.5 text-[11px] ${on ? 'btn-phos' : 'btn-ghost text-dim'}`}>
                  {t.label}
                </Link>
              );
            })}
          </nav>
        )}

        <h1 className="display crt flicker mt-10 max-w-[1300px] text-[clamp(36px,5.6vw,80px)]">{title}</h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.6] text-dim">{intro}</div>
          {aside && <div>{aside}</div>}
        </div>
        <span className="pointer-events-none absolute bottom-10 left-[46%] hidden md:block">
          <Sparkle className="h-5 w-5 text-phos" />
        </span>
      </motion.div>
      <div className="h-px bg-[linear-gradient(90deg,transparent,var(--color-mint),transparent)] opacity-40" />
    </section>
  );
}

/** Accent words inside headings: chrome lettering. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="chrome-text [text-shadow:none]">{children}</span>;
}
