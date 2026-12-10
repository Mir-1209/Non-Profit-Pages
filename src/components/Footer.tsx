import { Link } from 'wouter';
import logoImg from '../assets/media/gcl-logo.png';
import { boilerplate, donateHref, mailto, nav, site, yearsActive } from '../config/site';
import { scrollToTarget, useLenis } from '../lib/smooth';
import { Marquee, Pill, Sparkle } from './primitives';

export function Footer() {
  const lenis = useLenis();
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="on-dark relative overflow-hidden bg-ink pb-[48px] text-paper">
      {[
        [6, 14, 0], [22, 64, 0.8], [48, 22, 1.6], [71, 58, 0.4], [88, 18, 1.2], [93, 72, 2],
      ].map(([l, t, d], i) => (
        <span key={i} className="pointer-events-none absolute" style={{ left: `${l}%`, top: `${t}%` }}>
          <Sparkle delay={d} className="h-5 w-5 text-signal" />
        </span>
      ))}
      {/* Closing statement */}
      <div className="gutter grid gap-10 border-b border-paper/15 pb-16 pt-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <div className="pixel mb-6 text-[15px] normal-case text-lime">★ {yearsActive} years of GCL · est. {site.founded} ★</div>
          <h2 className="display text-[clamp(44px,6.4vw,104px)]">
            Giving young people the opportunity to <span className="serif text-signal">shape the world.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <Pill href={donateHref} variant="signal" className="w-full max-w-[340px]">
            Support the mission
          </Pill>
          <Pill href="/get-involved" variant="ghost-dark" className="w-full max-w-[340px]">
            Get involved
          </Pill>
        </div>
      </div>

      <Marquee speed={70} className="border-b border-paper/15 py-3 text-paper/55">
        {[site.positioning, site.philosophy, site.mission, site.legacy].map((t) => (
          <span key={t} className="mono flex items-center gap-6 pr-6">
            {t} <span className="text-signal">/</span>
          </span>
        ))}
      </Marquee>

      {/* The logo, the boilerplate and the index */}
      <div className="gutter grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr_0.6fr_0.6fr]">
        <div>
          <img src={logoImg} alt={site.name} width={720} height={278} loading="lazy" className="h-auto w-full max-w-[420px]" />
          <p className="mt-8 max-w-[520px] text-[14px] leading-relaxed text-paper/60">
            <span className="text-paper">About Global Capital League. </span>
            {boilerplate}
          </p>
        </div>
        <div>
          <div className="mono mb-4 text-paper/45">Contact</div>
          <a href={mailto()} className="link-u break-all text-[17px]">
            {site.email}
          </a>
          <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-paper/55">
            One inbox for partnerships, press, chapters, volunteering and support.
          </p>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] capitalize">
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
          <div className="mono mb-4 text-paper/45">Contents</div>
          <ul className="space-y-1.5 text-[15px]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-u">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mono mb-4 text-paper/45">Legal</div>
          <ul className="space-y-1.5 text-[15px]">
            <li><Link className="link-u" href="/privacy">Privacy</Link></li>
            <li><Link className="link-u" href="/terms">Terms</Link></li>
            <li>
              <button type="button" className="link-u" onClick={() => scrollToTarget(lenis, 0)}>
                Back to top ↑
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="gutter mono flex flex-wrap justify-between gap-3 border-t border-paper/15 py-5 text-paper/45">
        <span>© {site.founded}–{new Date().getFullYear()} {site.name}</span>
        <span className="flex flex-wrap gap-2" aria-hidden="true">
          {['BEST VIEWED IN ANY BROWSER', '100% FREE EDUCATION', 'YOUTH-LED ★'].map((b) => (
            <span key={b} className="border border-paper/40 bg-[linear-gradient(180deg,#1d63e6,#0a2a7a)] px-2 py-1 text-[10px] text-white">
              {b}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
