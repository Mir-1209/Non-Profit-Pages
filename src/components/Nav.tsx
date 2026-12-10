import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { donateHref, mailto, nav, site } from '../config/site';
import { useLenis } from '../lib/smooth';
import { EASE, Sparkle } from './primitives';

function useLocalClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const slug = (href: string) => (href === '/' ? 'home' : href.slice(1));

/**
 * Two pieces of 2000s computer chrome:
 * a glossy top toolbar (logo, address bar, Donate) and a taskbar along the
 * bottom (Start menu, one button per page, clock).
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

  const current = nav.find((n) => n.href === location);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-pink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>

      {/* ── Top toolbar ─────────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-[70] border-b-2 border-[#0b3a9e] bg-ink">
        <div className="gutter flex h-[64px] items-center gap-4">
          <Link href="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center">
            <img src={logoImg} alt={site.name} width={720} height={278} className="h-[38px] w-auto" />
          </Link>
          <div className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
            <span className="pixel text-[13px] normal-case text-paper/60">Address</span>
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[4px] border-2 border-[#6b7ea8] bg-white px-2.5 py-1 shadow-[inset_1px_1px_0_rgba(0,0,0,0.25)]">
              <Sparkle className="h-3.5 w-3.5 shrink-0 text-pen" />
              <span className="pixel truncate text-[14px] normal-case text-ink">
                gcl://{slug(location)}
                {current ? '' : ''}
              </span>
            </div>
            <span className="pixel rounded-[4px] border-2 border-[#6b7ea8] bg-[linear-gradient(180deg,#fff,#d9e2f3)] px-3 py-1 text-[13px] normal-case text-ink" aria-hidden="true">
              Go
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a href={donateHref} className="btn-pink rounded-full px-5 py-2 text-[14px] font-[700]">
              ♥ Donate
            </a>
          </div>
        </div>
      </header>

      {/* ── Taskbar ─────────────────────────────────────────────── */}
      <nav aria-label="Main" className="taskbar fixed inset-x-0 bottom-0 z-[70] flex h-[48px] items-stretch">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="start-menu"
          className="start-btn flex items-center gap-2 rounded-r-[14px] pl-3 pr-5 text-[17px] font-[800] italic text-white"
        >
          <Sparkle className="h-4 w-4 text-lime" />
          start
        </button>
        <ul className="hidden min-w-0 flex-1 items-center gap-1 overflow-hidden px-2 lg:flex">
          {nav.map((item) => {
            const active = location === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-[34px] items-center rounded-[4px] border px-3 text-[13px] font-[600] text-white transition-colors xl:px-4 ${
                    active
                      ? 'border-[#0a2a7a] bg-[#0f3aa0] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.5)]'
                      : 'border-white/25 bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex-1 lg:hidden" />
        <div className="tray pixel flex items-center gap-3 px-4 text-[14px] normal-case text-white">
          <Sparkle className="h-3.5 w-3.5 text-lime" delay={0.6} />
          <span className="tabular">{time}</span>
        </div>
      </nav>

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
              className="win fixed bottom-[52px] left-2 z-[71] w-[min(360px,calc(100vw-16px))]"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE }}
              data-lenis-prevent
            >
              <div className="win-title flex items-center gap-3 px-3 py-3">
                <img src={logoImg} alt="" className="h-9 w-auto" />
              </div>
              <ul className="max-h-[60vh] overflow-y-auto bg-white p-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 rounded-[4px] px-3 py-2.5 text-[16px] font-[650] hover:bg-pen hover:text-white ${location === item.href ? 'bg-paper-2' : ''}`}
                    >
                      <span className="pixel w-8 text-pen">{item.note}</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="win-body-silver flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 px-3 py-3">
                <a href={mailto()} className="link-u text-[13px]">
                  {site.email}
                </a>
                <a href={donateHref} className="btn-pink rounded-full px-4 py-1.5 text-[13px] font-[700]">
                  ♥ Donate
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
