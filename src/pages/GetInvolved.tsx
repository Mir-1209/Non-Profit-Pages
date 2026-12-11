import { Link } from 'wouter';
import { Accent, PageHero } from '../components/PageHero';
import { PolaroidWall } from '../components/Photos';
import { photo } from '../config/gallery';
import { Arrow, Check, Section, Strike } from '../components/primitives';
import { priorities } from '../config/content';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const WAYS = [
  { verb: 'Donate', line: 'Keep every lesson free, including in remote regions.', href: donateHref },
  { verb: 'Volunteer', line: 'Teach, research, write curriculum, or help with operations and technology.', href: applyHref },
  { verb: 'Partner', line: 'For schools, charities, development and financial institutions.', href: mailto('Partnership with Global Capital League') },
  { verb: 'Found', line: 'Start a chapter at your school, university or city.', href: '/chapters#start' },
];

export default function GetInvolved() {
  usePageMeta('Get involved', `Donate, volunteer, partner or found a chapter with ${site.name}.`);

  return (
    <>
      <PageHero
        n="07"
        label="Get involved"
        title={
          <>
            Help us reach <Accent>more students.</Accent>
          </>
        }
        intro="Volunteers build GCL and supporters keep it free. Pick how you'd like to help."
      />

      <section className="gutter pb-[clamp(70px,9vw,120px)]">
        <ul className="rule-strong border-t">
          {WAYS.map((w, i) => {
            const inner = (
              <>
                <span className="mono w-10 shrink-0 self-start pt-4 text-pen group-hover:text-signal">0{i + 1}</span>
                <span className="display text-[clamp(56px,10vw,170px)]">{w.verb}</span>
                <span className="ml-auto hidden max-w-[360px] text-[16px] leading-relaxed md:block">{w.line}</span>
                <span className="ml-auto grid h-14 w-14 shrink-0 place-items-center border border-current transition-transform duration-300 group-hover:rotate-45 md:ml-0">
                  <Arrow className="h-5 w-5" />
                </span>
              </>
            );
            const cls = 'group flex items-center gap-4 py-4 transition-colors hover:bg-ink hover:text-paper md:gap-10 md:px-4 md:py-6';
            return (
              <li key={w.verb} className="rule border-b">
                {w.href.startsWith('/') ? (
                  <Link href={w.href} className={cls}>{inner}</Link>
                ) : (
                  <a href={w.href} className={cls} {...(w.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {inner}
                  </a>
                )}
                <p className="pb-5 text-[15px] leading-relaxed text-mute md:hidden">{w.line}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="gutter pb-[clamp(60px,8vw,110px)]">
        <PolaroidWall list={[photo('mentoring.webp'), photo('small-group.webp'), photo('roundtable.webp')]} />
      </section>

      <Section n="07.1" title="Where support goes" className="grid-paper py-[clamp(70px,9vw,120px)]" margin="These are plans, not results yet. Boxes get ticked when the work is done.">
        <h2 className="display max-w-[1100px] text-[clamp(40px,5.6vw,96px)] leading-[1.05]">
          Education for those who <Strike wrong="can afford it." right="need it." />
        </h2>
        <ul className="mt-12">
          {priorities.map((p) => (
            <li key={p} className="rule flex gap-4 border-b py-4 text-[18px] leading-snug">
              <Check done={false} />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section n="07.2" title="Contact" dark className="py-[clamp(70px,9vw,120px)]">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <div className="mono mb-4 text-paper/50">One inbox</div>
            <a href={mailto()} className="display block [overflow-wrap:anywhere] text-[clamp(26px,3.6vw,60px)] text-signal hover:underline">
              {site.email}
            </a>
          </div>
          <p className="text-[17px] leading-relaxed text-paper/70">
            Donations, partnerships, chapters, volunteering, research and press all go here. The right person will reply.
          </p>
        </div>
      </Section>
    </>
  );
}
