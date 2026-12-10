import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { donateHref, mailto, nav, site } from '../config/site';
import { useLenis } from '../lib/smooth';
import { EASE, EASE_IN_OUT } from './primitives';

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [location] = useLocation();
  const lenis = useLenis();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 200 && y > prev);
  });

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lenis]);

  const current = nav.find((n) => n.href === location);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      <motion.header
        className="on-dark fixed inset-x-0 top-0 z-[70] bg-ink text-paper"
        animate={{ y: hidden && !open ? -80 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="gutter flex h-[72px] items-center justify-between gap-6 border-b border-paper/15">
          <Link href="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center gap-4">
            <img src={logoImg} alt={site.name} width={720} height={278} className="h-[40px] w-auto" />
            <span className="mono hidden border-l border-paper/20 pl-4 text-paper/55 xl:block">
              {current ? `§ ${current.note} — ${current.label}` : 'Institutional profile'}
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-stretch self-stretch lg:flex">
            {nav.slice(1).map((item) => {
              const active = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex items-center px-3.5 text-[14px] font-[540] transition-colors xl:px-4 ${active ? 'text-paper' : 'text-paper/65 hover:text-paper'}`}
                >
                  {item.label}
                  {active && <motion.span layoutId="nav-active" className="absolute inset-x-3 bottom-0 h-[3px] bg-signal" />}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <a href={donateHref} className="bg-signal px-5 py-2.5 text-[14px] font-[650] text-ink transition-colors hover:bg-paper">
              Donate
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center border border-paper/25 text-paper transition-colors hover:bg-paper/10 lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <motion.span className="absolute left-0 top-0 h-[2px] w-4 bg-current" animate={{ rotate: open ? 45 : 0, y: open ? 5 : 0 }} />
                <motion.span className="absolute left-0 top-[5px] h-[2px] w-4 bg-current" animate={{ opacity: open ? 0 : 1 }} />
                <motion.span className="absolute left-0 top-[10px] h-[2px] w-4 bg-current" animate={{ rotate: open ? -45 : 0, y: open ? -5 : 0 }} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MenuOverlay current={location} />}</AnimatePresence>
    </>
  );
}

function MenuOverlay({ current }: { current: string }) {
  return (
    <motion.div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="on-dark fixed inset-0 z-[65] flex flex-col bg-ink text-paper"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease: EASE_IN_OUT }}
      data-lenis-prevent
    >
      <nav aria-label="Primary" className="gutter flex-1 overflow-y-auto pb-8 pt-[96px]">
        <div className="mono mb-4 text-paper/50">Contents</div>
        <ul>
          {nav.map((item, i) => {
            const active = current === item.href;
            return (
              <li key={item.href} className="border-b border-paper/15 first:border-t">
                <Link href={item.href} className="flex items-baseline gap-4 py-3" aria-current={active ? 'page' : undefined}>
                  <span className="mono w-10 shrink-0 text-signal">§ {item.note}</span>
                  <motion.span
                    className={`display block text-[clamp(36px,7vh,72px)] ${active ? 'text-signal' : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.04 }}
                  >
                    {item.label}
                  </motion.span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="gutter grid gap-4 border-t border-paper/15 py-6 sm:grid-cols-2">
        <a className="link-u text-[15px]" href={mailto()}>
          {site.email}
        </a>
        <a className="text-[15px] text-signal sm:text-right" href={donateHref}>
          Support the mission →
        </a>
      </div>
    </motion.div>
  );
}
