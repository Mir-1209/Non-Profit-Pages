import { Link } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { scrollToTarget, useLenis } from '../lib/smooth';
import { Horizon } from './Screens';
import { Arrow } from './primitives';

const COLUMNS: { h: string; links: { label: string; href: string }[] }[] = [
  {
    h: 'Organization',
    links: [
      { label: 'Who we are', href: '/about' },
      { label: 'Team', href: '/team' },
      { label: 'Research', href: '/research' },
    ],
  },
  {
    h: 'Programs',
    links: [
      { label: 'Free education', href: '/about#reach' },
      { label: 'Chapters', href: '/chapters' },
      { label: 'Olympiad', href: '/olympiad' },
    ],
  },
  {
    h: 'Act',
    links: [
      { label: 'Donate', href: donateHref },
      { label: 'Volunteer', href: applyHref },
      { label: 'Start a chapter', href: '/chapters#start' },
    ],
  },
];

function FLink({ href, children }: { href: string; children: string }) {
  const cls = 'text-[14px] text-dim transition-colors hover:text-phos';
  return href.startsWith('/') ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function Footer() {
  const lenis = useLenis();
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="gutter bg-void pb-6 pt-16 text-fg">
      <div
        className="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#0d1114,#07090a)]"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(200,255,226,0.12), inset 0 1px 0 rgba(255,255,255,0.07), 0 40px 80px rgba(0,0,0,0.5)' }}
      >
        {/* Half-transparent sunset in the lower half of the panel */}
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[62%] opacity-40" aria-hidden="true">
          <Horizon />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0e10_0%,rgba(11,14,16,0.15)_50%,rgba(7,9,10,0.4)_100%)]" />
        </div>

        {/* Top: identity + contact call */}
        <div className="grid gap-8 border-b border-[var(--line)] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <img data-raw src={logoImg} alt={site.name} width={720} height={278} loading="lazy" className="h-auto w-[180px]" />
            <p className="max-w-[300px] text-[13.5px] leading-relaxed text-dim">{site.positioning}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href={donateHref} className="pill btn-chrome px-5 py-2.5 text-[11.5px]">
              Donate
            </a>
            <Link href="/get-involved" className="pill btn-ghost px-5 py-2.5 text-[11.5px]">
              Get involved
            </Link>
          </div>
        </div>

        {/* Middle: link columns + contact */}
        <div className="grid gap-10 p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <div className="mono mb-4 text-[10.5px] text-faint">Write to us</div>
            <a href={mailto()} className="group inline-flex items-center gap-2 text-[15px] text-fg hover:text-phos">
              <span className="break-all">{site.email}</span>
              <Arrow className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:rotate-45" />
            </a>
            {socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[13.5px] capitalize text-dim">
                {socials.map(([name, url]) => (
                  <li key={name}>
                    <a className="hover:text-phos" href={url} target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {COLUMNS.map((c) => (
            <div key={c.h}>
              <div className="mono mb-4 text-[10.5px] text-faint">{c.h}</div>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <FLink href={l.href}>{l.label}</FLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sign-off, scaled to the panel's exact width */}
        <svg viewBox="0 0 1000 120" className="block w-full" aria-hidden="true">
          <text
            x="500"
            y="104"
            textAnchor="middle"
            textLength="960"
            lengthAdjust="spacingAndGlyphs"
            className="display"
            style={{ fontSize: 118, fill: 'rgba(255,255,255,0.08)', stroke: 'rgba(200,255,226,0.16)', strokeWidth: 1 }}
          >
            CHANGE STARTS HERE.
          </text>
        </svg>
      </div>

      <div className="mono mt-4 flex flex-wrap items-center justify-between gap-3 px-2 text-[10px] text-faint">
        <span>
          © {site.founded}–{new Date().getFullYear()} {site.name}
        </span>
        <span className="flex gap-4">
          <Link href="/privacy" className="hover:text-phos">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-phos">
            Terms
          </Link>
          <button type="button" className="hover:text-phos" onClick={() => scrollToTarget(lenis, 0)}>
            Top ↑
          </button>
        </span>
      </div>
    </footer>
  );
}
