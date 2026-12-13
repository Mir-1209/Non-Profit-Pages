import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { aboutTabs, donateHref, mailto, nav, site } from '../config/site';
import { useLenis } from '../lib/smooth';
import { EASE } from './primitives';

function useLocalClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

const linkCls = 'menu-item mono flex h-9 items-center rounded-full px-3.5 text-[11px] text-dim transition-colors hover:text-phos';

/** The "About" drop-down: Who we are, Research, Chapters, Olympiad. */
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
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={() => {
        hoveredAt.current = Date.now();
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="about-menu"
        aria-haspopup="true"
        // A tap fires mouseenter then click; don't let the click undo the hover.
        onClick={() => setOpen((o) => (Date.now() - hoveredAt.current < 400 ? true : !o))}
        {...(active ? { 'aria-current': 'page' as const } : {})}
        className={`${linkCls} gap-1.5`}
      >
        About
        <svg viewBox="0 0 10 6" className={`h-1.5 w-2 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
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
            <ul className="win w-[320px] p-1">
              {aboutTabs.map((t, i) => (
                <li key={t.href}>
                  <Link href={t.href} aria-current={location === t.href ? 'page' : undefined} className="menu-item flex items-baseline gap-3 px-3 py-2.5 text-fg">
                    <span className="mono text-[10.5px] text-mint">0{i + 1}</span>
                    <span>
                      <span className="block font-display text-[14.5px] font-[700]">{t.label}</span>
                      <span className="block text-[12.5px] leading-snug text-dim">{t.desc}</span>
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
 * A black menu bar with mono links and an About drop-down; on phones, a
 * full-screen terminal-style menu.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const lenis = useLenis();
  const time = useLocalClock();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Tuck the bar away while scrolling down; bring it back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-mint focus:px-4 focus:py-2 focus:text-void">
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[70] px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 ${hidden && !open ? '-translate-y-[130%]' : ''}`}
      >
        <div
          className={`mx-auto flex h-[56px] max-w-[1280px] items-center gap-3 rounded-full p-[1px] pl-5 pr-2 transition-[background,box-shadow] duration-300 ${
            scrolled ? 'bg-black/70' : 'bg-black/35'
          } backdrop-blur-xl`}
          style={{
            boxShadow: `inset 0 0 0 1px rgba(200,255,226,0.14), inset 0 1px 0 rgba(255,255,255,0.08)${scrolled ? ', 0 18px 50px rgba(0,0,0,0.55)' : ''}`,
          }}
        >
          <Link href="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center">
            <img data-raw src={logoImg} alt={site.name} width={720} height={278} className="h-[28px] w-auto" />
          </Link>

          <span className="mx-2 hidden h-5 w-px bg-[var(--line-strong)] lg:block" aria-hidden="true" />

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <AboutMenu key={item.href} location={location} />
              ) : (
                <Link key={item.href} href={item.href} aria-current={location === item.href ? 'page' : undefined} className={linkCls}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <span className="mono hidden items-center gap-2 px-3 text-[10.5px] text-faint xl:flex" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_6px_#72ffb6]" />
              {time}
            </span>
            <a href={mailto()} className={`${linkCls} hidden md:flex`}>
              Contact
            </a>
            <a href={donateHref} className="pill btn-chrome px-5 py-2 text-[11.5px]">
              Donate
            </a>
            <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" className="pill btn-ghost px-4 py-2 text-[11.5px] lg:hidden">
              Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[90] flex flex-col bg-void"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            data-lenis-prevent
          >
            <div className="scanlines absolute inset-0" aria-hidden="true" />
            <div className="gutter relative flex h-[60px] items-center justify-between border-b border-[var(--line)]">
              <img data-raw src={logoImg} alt="" className="h-[30px] w-auto" />
              <button type="button" onClick={() => setOpen(false)} className="pill btn-ghost px-4 py-2 text-[12px]">
                Close
              </button>
            </div>
            <nav aria-label="All pages" className="gutter relative flex-1 overflow-y-auto py-8">
              <div className="mono mb-4 text-[11px] text-faint">C:\GCL&gt; dir /pages</div>
              <ul className="space-y-1">
                {nav.map((item) =>
                  item.children ? (
                    item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="menu-item flex items-baseline justify-between py-2 pl-6 text-fg">
                          <span className="display-n text-[26px]">{c.label}</span>
                          <span className="mono text-[10.5px] text-faint">about/</span>
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li key={item.href}>
                      <Link href={item.href} className="menu-item flex items-baseline py-2 text-fg">
                        <span className="display-n text-[30px]">{item.label}</span>
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={donateHref} className="pill btn-chrome px-5 py-2.5 text-[12px]">
                  Donate
                </a>
                <a href={mailto()} className="pill btn-ghost px-5 py-2.5 text-[12px]">
                  {site.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
