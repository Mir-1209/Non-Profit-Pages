import { Link } from 'wouter';
import { HalftoneStar } from '../components/Ornaments';
import { PageHero } from '../components/PageHero';
import { PolaroidWall } from '../components/Photos';
import { Arrow, Check, Section } from '../components/primitives';
import { priorities } from '../config/content';
import { photo } from '../config/gallery';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const WAYS = [
  { verb: 'Donate', line: 'Fund free education, including in remote regions.', href: donateHref },
  { verb: 'Volunteer', line: 'Teach, research, write curriculum, or run operations and technology.', href: applyHref },
  { verb: 'Partner', line: 'For schools, charities, development and financial institutions.', href: mailto('Partnership with Global Capital League') },
  { verb: 'Found', line: 'Open a chapter at your school, university or city.', href: '/chapters#start' },
];

export default function GetInvolved() {
  usePageMeta('Get involved', `Donate, volunteer, partner or found a chapter with ${site.name}.`);

  return (
    <>
      <PageHero n="07" label="Get involved" title="Join the work." intro="Four ways to support free financial education." />

      <section className="gutter py-[clamp(50px,7vw,90px)]">
        <ul className="border-t border-[var(--line-strong)]">
          {WAYS.map((w, i) => {
            const inner = (
              <>
                <span className="mono w-10 shrink-0 self-start pt-3 text-[11px] text-mint">0{i + 1}</span>
                <span className="display min-w-0 text-[clamp(28px,6vw,84px)] text-fg transition-colors group-hover:text-phos group-hover:[text-shadow:0_0_24px_rgba(150,255,200,0.5)]">{w.verb}</span>
                <span className="ml-auto hidden max-w-[320px] text-[15px] leading-relaxed text-dim md:block">{w.line}</span>
                <span className="ml-auto grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] text-dim transition-all duration-300 group-hover:rotate-45 group-hover:border-mint group-hover:text-mint md:ml-0">
                  <Arrow className="h-4 w-4" />
                </span>
              </>
            );
            const cls = 'group flex items-center gap-4 py-4 md:gap-10 md:py-6';
            return (
              <li key={w.verb} className="border-b border-[var(--line-strong)]">
                {w.href.startsWith('/') ? (
                  <Link href={w.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <a href={w.href} className={cls} {...(w.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {inner}
                  </a>
                )}
                <p className="pb-5 text-[14.5px] leading-relaxed text-dim md:hidden">{w.line}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="gutter relative overflow-hidden pb-[clamp(60px,8vw,110px)]">
        <HalftoneStar className="pointer-events-none absolute -right-20 top-0 h-[320px] w-[320px] text-[#161c1f]" rotate={18} />
        <PolaroidWall className="relative" list={[photo('mentoring.webp'), photo('small-group.webp'), photo('roundtable.webp')]} />
      </section>

      <Section n="07.1" title="Priorities" className="grid-screen py-[clamp(60px,8vw,110px)]" margin="Planned, not yet achieved.">
        <h2 className="display crt max-w-[1000px] text-[clamp(30px,4.4vw,64px)]">Where support goes.</h2>
        <ul className="mt-10">
          {priorities.map((p) => (
            <li key={p} className="flex gap-4 border-b border-[var(--line)] py-4 text-[16.5px] leading-snug text-fg">
              <Check done={false} />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section n="07.2" title="Contact" className="py-[clamp(60px,8vw,110px)]">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <a href={mailto()} className="display crt block [overflow-wrap:anywhere] text-[clamp(22px,3.4vw,56px)] normal-case hover:underline">
            {site.email}
          </a>
          <p className="text-[15.5px] leading-relaxed text-dim">Donations, partnerships, chapters, volunteering, research and press.</p>
        </div>
      </Section>
    </>
  );
}
