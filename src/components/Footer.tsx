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
    <footer className="relative isolate overflow-hidden border-t border-[var(--line)] bg-void text-fg">
      {/* Half-transparent sunset across the lower half */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[70%] opacity-45" aria-hidden="true">
        <Horizon />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#050607_0%,rgba(5,6,7,0.2)_45%,rgba(5,6,7,0.55)_100%)]" />
      </div>

      <div className="gutter grid gap-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.7fr_0.7fr]">
        <div>
          <img data-raw src={logoImg} alt={site.name} width={720} height={278} loading="lazy" className="h-auto w-full max-w-[240px]" />
          <p className="mt-5 max-w-[340px] text-[14px] leading-relaxed text-dim">{site.positioning}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Pill href={donateHref} variant="signal" className="px-5 py-2.5 text-[11.5px]">
              Donate
            </Pill>
            <Pill href="/get-involved" variant="ghost" className="px-5 py-2.5 text-[11.5px]">
              Get involved
            </Pill>
          </div>
        </div>
        <div>
          <div className="mono mb-4 text-[11px] text-faint">Contact</div>
          <a href={mailto()} className="link-u break-all text-[15px]">
            {site.email}
          </a>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14px] capitalize">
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
          <div className="mono mb-4 text-[11px] text-faint">Pages</div>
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

      {/* Faint sign-off, running off the bottom edge */}
      <p aria-hidden="true" className="display pointer-events-none select-none whitespace-nowrap pl-[var(--gutter)] text-[clamp(28px,6.4vw,124px)] leading-[0.9] text-white/[0.09] [-webkit-text-stroke:1px_rgba(255,255,255,0.12)]">
        Change starts here.
      </p>

      <div className="gutter mono flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-void/60 py-4 text-[10.5px] text-faint backdrop-blur-sm">
        <span>
          © {site.founded}–{new Date().getFullYear()} {site.name}
        </span>
        <span>Free · Youth-led · No trackers</span>
      </div>
    </footer>
  );
}
