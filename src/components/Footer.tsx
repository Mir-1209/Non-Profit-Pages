import { Link } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { donateHref, mailto, pages, site } from '../config/site';
import { scrollToTarget, useLenis } from '../lib/smooth';
import { Horizon } from './Screens';
import { Pill } from './primitives';

export function Footer() {
  const lenis = useLenis();
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="relative overflow-hidden bg-void text-fg">
      <div className="absolute inset-x-0 top-0 h-[560px] sm:h-[620px]" aria-hidden="true">
        <Horizon />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#050607_0%,rgba(5,6,7,0.15)_18%,rgba(5,6,7,0.1)_70%,#050607_100%)]" />
      </div>

      <div className="gutter relative grid gap-10 pb-16 pt-[300px] sm:pt-[340px] lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 className="display crt text-[clamp(40px,6.4vw,112px)]">
          Giving young people the opportunity to shape the world.
        </h2>
        <div className="flex flex-col gap-3 lg:items-end">
          <Pill href={donateHref} variant="signal" className="w-full max-w-[320px] justify-between">
            Donate
          </Pill>
          <Pill href="/get-involved" variant="ghost" className="w-full max-w-[320px] justify-between">
            Get involved
          </Pill>
        </div>
      </div>

      <div className="gutter relative grid gap-12 border-t border-[var(--line)] py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.7fr_0.7fr]">
        <div>
          <img data-raw src={logoImg} alt={site.name} width={720} height={278} loading="lazy" className="h-auto w-full max-w-[300px]" />
          <p className="mt-5 max-w-[360px] text-[14px] leading-relaxed text-dim">{site.positioning}</p>
        </div>
        <div>
          <div className="mono mb-4 text-[11px] text-faint">Contact</div>
          <a href={mailto()} className="link-u break-all text-[16px]">
            {site.email}
          </a>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] capitalize">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a className="link-u" href={url} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <div className="mono mb-4 text-[11px] text-faint">Index</div>
          <ul className="space-y-1.5 text-[14px] text-dim">
            {pages.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-u">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mono mb-4 text-[11px] text-faint">Legal</div>
          <ul className="space-y-1.5 text-[14px] text-dim">
            <li>
              <Link className="link-u" href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className="link-u" href="/terms">
                Terms
              </Link>
            </li>
            <li>
              <button type="button" className="link-u" onClick={() => scrollToTarget(lenis, 0)}>
                Back to top ↑
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="gutter mono flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] py-5 text-[10.5px] text-faint">
        <span>
          © {site.founded}–{new Date().getFullYear()} {site.name}
        </span>
        <span className="flex flex-wrap gap-1.5" aria-hidden="true">
          {['Free education', 'Youth-led', 'No trackers'].map((b) => (
            <span key={b} className="w98-raised px-2 py-[3px] text-[9.5px] tracking-[0.08em] text-[#111]">
              {b}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
