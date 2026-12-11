import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { aboutTabs } from '../config/site';
import { DeskIcon } from './Icons';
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
  tabs = false,
}: {
  n: string;
  label: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
  /** Show the About sub-tabs (Who we are · Research · Chapters · Press). */
  tabs?: boolean;
}) {
  const reduce = useReducedMotion();
  const [location] = useLocation();
  const address = `gcl://${tabs && location !== '/about' ? `about${location}` : location.slice(1) || 'home'}`;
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
          <div className="flex items-center gap-2 border-b border-ink/15 bg-[#f3f5fb] px-3 py-1.5">
            <span className="pixel text-[13px] normal-case text-ink/60">Address</span>
            <span className="pixel min-w-0 flex-1 truncate rounded-[3px] border-2 border-[#6b7ea8] bg-white px-2 py-0.5 text-[14px] normal-case">{address}</span>
            <span className="pixel hidden rounded-[3px] border-2 border-[#6b7ea8] bg-[linear-gradient(180deg,#fff,#d9e2f3)] px-2.5 py-0.5 text-[13px] normal-case sm:inline" aria-hidden="true">
              Go
            </span>
          </div>
          {tabs && (
            <nav aria-label="About sections" className="overflow-x-auto bg-[#ece9d8] px-3 pt-3">
              <ul className="flex min-w-max gap-1 border-b-2 border-[#7f9db9]">
                {aboutTabs.map((t) => (
                  <li key={t.href}>
                    <Link
                      href={t.href}
                      aria-current={location === t.href ? 'page' : undefined}
                      className="xp-tab flex items-center gap-2 px-4 py-2 text-[15px] font-[700]"
                    >
                      <DeskIcon name={t.href === '/about' ? 'folder' : t.href === '/research' ? 'doc' : t.href === '/chapters' ? 'people' : 'news'} className="h-5 w-5" />
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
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
