import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { applyHref, donateHref, mailto } from '../config/site';
import { EASE } from './primitives';

const KEY = 'gcl-helper-seen';

function readSeen() {
  try {
    return window.sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
function markSeen() {
  try {
    window.sessionStorage.setItem(KEY, '1');
  } catch {
    /* storage blocked — the helper simply shows again next time */
  }
}

/** Penny, an original coin mascot. */
function Coin({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="34" r="27" fill="#b98100" />
      <circle cx="32" cy="31" r="27" fill="url(#penny)" stroke="#8a5e00" strokeWidth="2" />
      <circle cx="32" cy="31" r="20" fill="none" stroke="#fff3b0" strokeOpacity=".7" strokeWidth="2" strokeDasharray="3 4" />
      <ellipse cx="24" cy="28" rx="3.2" ry="4.4" fill="#0a1633" />
      <ellipse cx="40" cy="28" rx="3.2" ry="4.4" fill="#0a1633" />
      <circle cx="25" cy="26.5" r="1.1" fill="#fff" />
      <circle cx="41" cy="26.5" r="1.1" fill="#fff" />
      <path d="M24 37c4 5 12 5 16 0" fill="none" stroke="#0a1633" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="19" cy="35" rx="3" ry="1.8" fill="#ff8fd6" opacity=".7" />
      <ellipse cx="45" cy="35" rx="3" ry="1.8" fill="#ff8fd6" opacity=".7" />
      <path d="M14 18c4-6 10-9 16-9" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="3" strokeLinecap="round" />
      <defs>
        <linearGradient id="penny" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff09a" />
          <stop offset=".48" stopColor="#ffd23f" />
          <stop offset=".52" stopColor="#f0b400" />
          <stop offset="1" stopColor="#ffd96a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const ROUTES = [
  { label: 'I want to donate', href: donateHref },
  { label: 'I want to volunteer', href: applyHref },
  { label: 'I want to start a chapter', href: '/chapters#start' },
  { label: 'I represent an organization', href: mailto('Partnership with Global Capital League') },
  { label: "I'm a journalist", href: '/press' },
];

/**
 * A small, dismissible guide in the corner — the friendly 2000s assistant,
 * here to send each visitor straight to the page they came for.
 */
export function Helper() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const reduce = useReducedMotion();

  // Say hello once per visit, on larger screens only.
  useEffect(() => {
    if (readSeen() || window.matchMedia('(max-width: 767px)').matches) return;
    const t = window.setTimeout(() => {
      setOpen(true);
      markSeen();
    }, 9000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <div className="fixed bottom-[54px] right-3 z-[60] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Penny, the GCL guide"
            className="relative w-[290px] rounded-[10px] border-2 border-ink bg-[#ffffe1] p-4 shadow-[5px_5px_0_#0a1633]"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                markSeen();
              }}
              className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-[4px] text-[16px] leading-none text-ink/60 hover:bg-ink/10"
              aria-label="Close the guide"
            >
              ×
            </button>
            <p className="pr-6 text-[15px] font-[700] leading-snug">Hi, I&apos;m Penny! What brings you here?</p>
            <ul className="mt-3 space-y-1.5">
              {ROUTES.map((r) => (
                <li key={r.label}>
                  {r.href.startsWith('/') ? (
                    <Link href={r.href} className="flex items-center gap-2 text-[14px] font-[600] text-pen underline-offset-2 hover:underline">
                      <span className="text-[10px]">●</span> {r.label}
                    </Link>
                  ) : (
                    <a href={r.href} className="flex items-center gap-2 text-[14px] font-[600] text-pen underline-offset-2 hover:underline">
                      <span className="text-[10px]">●</span> {r.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            {/* Speech-bubble tail */}
            <span aria-hidden="true" className="absolute -bottom-[11px] right-7 h-5 w-5 rotate-45 border-b-2 border-r-2 border-ink bg-[#ffffe1]" />
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Hide the guide' : 'Need help finding something? Ask Penny'}
        className="animate-float drop-shadow-[2px_3px_0_rgba(10,22,51,0.6)] transition-transform hover:scale-110"
      >
        <Coin className="h-14 w-14" />
      </button>
    </div>
  );
}
