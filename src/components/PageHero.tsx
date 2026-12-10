import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE, Sparkle } from './primitives';

const STARS: [number, number, number, string][] = [
  [4, 22, 0, 'h-6 w-6 text-white'],
  [92, 18, 0.7, 'h-8 w-8 text-white'],
  [80, 64, 1.4, 'h-5 w-5 text-pink'],
  [14, 78, 2, 'h-5 w-5 text-white'],
  [60, 12, 1, 'h-4 w-4 text-lime'],
];

/**
 * Inner-page opener: a sky-blue desktop with sparkles and a glossy window
 * holding the page title and its standfirst.
 */
export function PageHero({
  n,
  label,
  title,
  intro,
  aside,
}: {
  n: string;
  label: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="sky relative overflow-hidden pb-16 pt-[96px] md:pb-20 md:pt-[112px]">
      {STARS.map(([l, t, d, c], i) => (
        <span key={i} className="pointer-events-none absolute" style={{ left: `${l}%`, top: `${t}%` }}>
          <Sparkle delay={d} className={c} />
        </span>
      ))}
      <div className="gutter relative">
        <motion.div
          className="win"
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="win-title flex items-center justify-between gap-3 px-3 py-1.5">
            <div className="pixel flex min-w-0 items-center gap-2 text-[14px] normal-case">
              <Sparkle className="h-4 w-4 shrink-0 text-lime" />
              <span className="truncate">
                {label} — Global Capital League
              </span>
            </div>
            <div className="flex shrink-0 gap-1" aria-hidden="true">
              <span className="win-btn">_</span>
              <span className="win-btn">□</span>
              <span className="win-btn close">×</span>
            </div>
          </div>
          <div className="pixel flex gap-5 border-b border-ink/15 bg-[#f3f5fb] px-3 py-1 text-[13px] normal-case text-ink/70" aria-hidden="true">
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Favorites</span>
            <span>Help</span>
            <span className="ml-auto text-pen">§ {n}</span>
          </div>
          <div className="grid-paper px-5 pb-10 pt-10 sm:px-10 md:pb-14 md:pt-14">
            <h1 className="display max-w-[1250px] text-[clamp(46px,7.6vw,132px)]">{title}</h1>
            <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div className="max-w-[660px] text-[clamp(17px,1.5vw,21px)] leading-[1.55]">{intro}</div>
              {aside && <div>{aside}</div>}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Accent words inside headings: the pixel font in GCL blue. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="serif text-pen">{children}</span>;
}
