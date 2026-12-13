import { Link } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { scrollToTarget, useLenis } from '../lib/smooth';
import { DeskIcon, type IconName } from './Icons';

const COLUMNS: { h: string; icon: IconName; links: { label: string; href: string }[] }[] = [
  {
    h: 'Organization',
    icon: 'folder',
    links: [
      { label: 'Who we are', href: '/about' },
      { label: 'Team', href: '/team' },
      { label: 'Research', href: '/research' },
    ],
  },
  {
    h: 'Programs',
    icon: 'globe',
    links: [
      { label: 'Free education', href: '/about#reach' },
      { label: 'Chapters', href: '/chapters' },
      { label: 'Olympiad', href: '/olympiad' },
    ],
  },
  {
    h: 'Act',
    icon: 'heart',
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
    <footer className="bevel-bar text-fg">
      <div className="gutter grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <img data-raw src={logoImg} alt={site.name} width={720} height={278} loading="lazy" className="h-auto w-[170px]" />
          <p className="mt-4 max-w-[300px] text-[13.5px] leading-relaxed text-dim">{site.positioning}</p>
          <a href={mailto()} className="bevel-sunken mono mt-5 inline-flex h-8 items-center px-3 text-[11px] normal-case tracking-[0.02em] text-fg hover:text-phos">
            {site.email}
          </a>
          <div className="mt-3 flex gap-2">
            <a href={donateHref} className="bevel-btn flex h-8 items-center px-4 text-[11px]">
              Donate
            </a>
            <Link href="/get-involved" className="bevel-raised mono flex h-8 items-center px-3 text-[11px] text-fg hover:text-phos">
              Get involved
            </Link>
          </div>
          {socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[13px] capitalize text-dim">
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
            <div className="mono mb-4 flex items-center gap-2 text-[10.5px] text-faint">
              <DeskIcon name={c.icon} className="h-3.5 w-3.5 text-mint" />
              {c.h}
            </div>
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

      {/* Status bar */}
      <div className="gutter flex flex-wrap gap-1 border-t border-black py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <span className="bevel-sunken mono flex h-6 flex-1 items-center px-2.5 text-[10px] normal-case tracking-[0.02em] text-faint">
          © {site.founded}–{new Date().getFullYear()} {site.name}
        </span>
        <Link href="/privacy" className="bevel-sunken mono flex h-6 items-center px-2.5 text-[10px] text-faint hover:text-phos">
          Privacy
        </Link>
        <Link href="/terms" className="bevel-sunken mono flex h-6 items-center px-2.5 text-[10px] text-faint hover:text-phos">
          Terms
        </Link>
        <button type="button" onClick={() => scrollToTarget(lenis, 0)} className="bevel-sunken mono flex h-6 items-center px-2.5 text-[10px] text-faint hover:text-phos">
          Top ↑
        </button>
      </div>
    </footer>
  );
}
