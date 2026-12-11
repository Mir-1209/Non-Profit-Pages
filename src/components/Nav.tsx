import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { aboutTabs, donateHref, mailto, nav, pages, site } from '../config/site';
import { useLenis } from '../lib/smooth';
import { DeskIcon, type IconName } from './Icons';
import { EASE, Sparkle } from './primitives';

function useLocalClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const ICONS: Record<string, IconName> = {
  '/': 'globe',
  '/about': 'folder',
  '/research': 'doc',
  '/chapters': 'people',
  '/press': 'news',
  '/olympiad': 'trophy',
  '/team': 'people',
  '/get-involved': 'heart',
};

/** The "About" menu: Who we are, Research, Chapters, Press. */
function AboutMenu({ location }: { location: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const hoveredAt = useRef(0);
  const active = aboutTabs.some((t) => t.href === location);

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative" onMouseEnter={() => {
        hoveredAt.current = Date.now();
        setOpen(true);
      }} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="about-menu"
        aria-haspopup="true"
        // A tap fires mouseenter then click; don't let the click undo the hover.
        onClick={() => setOpen((o) => (Date.now() - hoveredAt.current < 400 ? true : !o))}
        {...(active ? { 'aria-current': 'page' as const } : {})}
        className="nav-btn flex h-[38px] items-center gap-1.5 px-3.5 text-[15px] font-[700]"
      >
        About
        <svg viewBox="0 0 10 6" className={`h-2 w-2.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
          <path d="M0 0h10L5 6z" fill="currentColor" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="about-menu"
            className="absolute left-0 top-full pt-2"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            <ul className="xp-menu grid w-[340px] grid-cols-[36px_1fr] text-ink [text-shadow:none]">
              <li aria-hidden="true" className="row-span-4 flex items-end justify-center bg-[linear-gradient(180deg,#1d63e6,#0a2a7a)] pb-3">
                <span className="pixel rotate-180 text-[13px] normal-case text-white [writing-mode:vertical-rl]">About GCL</span>
              </li>
              {aboutTabs.map((t) => (
                <li key={t.href} className="col-start-2">
                  <Link href={t.href} aria-current={location === t.href ? 'page' : undefined} className="xp-menu-item flex items-center gap-3 px-3 py-2.5">
                    <DeskIcon name={ICONS[t.href]} className="h-8 w-8 shrink-0" />
                    <span>
                      <span className="block text-[15px] font-[700] leading-tight">{t.label}</span>
                      <span className="xp-sub block text-[12.5px] leading-snug text-mute">{t.desc}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Navigation, early-2000s style:
 * a glossy blue menu bar on top (with an About drop-down) and a taskbar
 * along the bottom whose Start menu lists every page — the main menu on phones.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const lenis = useLenis();
  const time = useLocalClock();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const current = pages.find((p) => p.href === location);
  const currentLabel = location === '/' ? 'Home' : (current?.label ?? 'Page');

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-pink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>

      {/* ── Menu bar ────────────────────────────────────────────── */}
      <header className="win-title fixed inset-x-0 top-0 z-[70] border-b-2 border-[#0b3a9e]">
        <div className="gutter flex h-[60px] items-center gap-3">
          <Link href="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center rounded-[8px] bg-ink px-2.5 py-1.5 shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.35)]">
            <img data-raw src={logoImg} alt={site.name} width={720} height={278} className="h-[30px] w-auto" />
          </Link>

          <nav aria-label="Main" className="ml-2 hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <AboutMenu key={item.href} location={location} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={location === item.href ? 'page' : undefined}
                  className="nav-btn flex h-[38px] items-center px-3.5 text-[15px] font-[700]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a href={mailto()} className="nav-btn hidden h-[38px] items-center px-3 text-[14px] font-[600] xl:flex">
              ✉ Contact
            </a>
            <a href={donateHref} className="btn-pink rounded-full px-5 py-2 text-[15px] font-[800]">
              ♥ Donate
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="start-menu"
              className="btn-chrome rounded-full px-4 py-2 text-[15px] font-[800] lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* ── Taskbar ─────────────────────────────────────────────── */}
      <div className="taskbar fixed inset-x-0 bottom-0 z-[70] flex h-[44px] items-stretch">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="start-menu"
          aria-label="Open the Start menu with every page"
          className="start-btn flex items-center gap-2 rounded-r-[14px] pl-3 pr-5 text-[17px] font-[800] italic text-white"
        >
          <Sparkle className="h-4 w-4 text-lime" />
          start
        </button>
        <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
          <span className="flex h-[32px] min-w-0 max-w-[260px] items-center gap-2 rounded-[4px] border border-[#0a2a7a] bg-[#0f3aa0] px-3 text-[13px] font-[600] text-white shadow-[inset_1px_1px_3px_rgba(0,0,0,0.5)]">
            <DeskIcon name={ICONS[location] ?? 'folder'} className="h-5 w-5 shrink-0" />
            <span className="truncate">GCL — {currentLabel}</span>
          </span>
        </div>
        <div className="tray pixel flex items-center gap-3 px-4 text-[14px] normal-case text-white">
          <a href={mailto()} aria-label={`Email ${site.email}`} className="hidden hover:text-lime sm:inline">
            ✉
          </a>
          <Sparkle className="h-3.5 w-3.5 text-lime" delay={0.6} />
          <span className="tabular">{time}</span>
        </div>
      </div>

      {/* ── Start menu: every page, grouped ─────────────────────── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-[65] bg-ink/30"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              id="start-menu"
              role="dialog"
              aria-label="Start menu"
              className="xp-menu fixed bottom-[48px] left-2 z-[71] w-[min(440px,calc(100vw-16px))]"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE }}
              data-lenis-prevent
            >
              <div className="win-title flex items-center justify-between gap-3 px-3 py-2.5">
                <span className="rounded-[6px] bg-ink px-2 py-1">
                  <img data-raw src={logoImg} alt="" className="h-7 w-auto" />
                </span>
                <button type="button" onClick={() => setOpen(false)} className="win-btn close" aria-label="Close menu">
                  ×
                </button>
              </div>
              <div className="grid max-h-[68vh] overflow-y-auto sm:grid-cols-[1.25fr_1fr]">
                <nav aria-label="All pages" className="p-2">
                  {nav.map((item) =>
                    item.children ? (
                      <div key={item.href} className="my-1">
                        <div className="pixel px-3 pb-1 pt-2 text-[12px] normal-case text-mute">About</div>
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            aria-current={location === c.href ? 'page' : undefined}
                            className="xp-menu-item flex items-center gap-3 rounded-[4px] py-2 pl-5 pr-3"
                          >
                            <DeskIcon name={ICONS[c.href]} className="h-7 w-7 shrink-0" />
                            <span className="text-[15.5px] font-[650]">{c.label}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={location === item.href ? 'page' : undefined}
                        className="xp-menu-item flex items-center gap-3 rounded-[4px] px-3 py-2"
                      >
                        <DeskIcon name={ICONS[item.href]} className="h-7 w-7 shrink-0" />
                        <span className="text-[15.5px] font-[650]">{item.label}</span>
                      </Link>
                    ),
                  )}
                </nav>
                <div className="flex flex-col gap-1 border-t border-[#95b4e6] bg-[#d3e5fa] p-2 sm:border-l sm:border-t-0">
                  <div className="pixel px-2 pb-1 pt-2 text-[12px] normal-case text-[#0b3a9e]">Quick actions</div>
                  {[
                    { href: donateHref, label: '♥ Donate' },
                    { href: '/chapters#start', label: '★ Start a chapter' },
                    { href: mailto('Partnership with Global Capital League'), label: '⇄ Partner with us' },
                    { href: '/press', label: '▤ Press kit' },
                  ].map((a) =>
                    a.href.startsWith('/') ? (
                      <Link key={a.label} href={a.href} className="xp-menu-item rounded-[4px] px-2 py-2 text-[14.5px] font-[700] text-[#0b3a9e]">
                        {a.label}
                      </Link>
                    ) : (
                      <a key={a.label} href={a.href} className="xp-menu-item rounded-[4px] px-2 py-2 text-[14.5px] font-[700] text-[#0b3a9e]">
                        {a.label}
                      </a>
                    ),
                  )}
                </div>
              </div>
              <div className="taskbar flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                <a href={mailto()} className="text-[13px] font-[600] text-white underline-offset-2 hover:underline">
                  {site.email}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
