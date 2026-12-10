import { Link } from 'wouter';
import { Accent, PageHero } from '../components/PageHero';
import { Arrow, Check, Pill, Section, Strike } from '../components/primitives';
import { priorities } from '../config/content';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const WAYS = [
  { verb: 'Donate', line: 'Keep financial education free — including in remote and underserved regions.', href: donateHref },
  { verb: 'Volunteer', line: 'Teach, research, build curriculum or help run operations and technology.', href: applyHref },
  { verb: 'Partner', line: 'Educational, charitable, development and financial institutions: collaborate with GCL.', href: mailto('Partnership with Global Capital League') },
  { verb: 'Found', line: 'Start a chapter and bring GCL to your school, university or city.', href: '/chapters#start' },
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
            Help write <Accent>the next line.</Accent>
          </>
        }
        intro="Every achievement on this site was built by young people with the help of supporters, partners and volunteers. Here is how to add yours."
        aside={<Pill href={donateHref} variant="ink">Support the mission</Pill>}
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

      <Section n="07.1" title="Where support goes" className="grid-paper py-[clamp(70px,9vw,120px)]" margin="GCL's planned priorities — direction, not completed results.">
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
            <div className="mono mb-4 text-paper/50">One inbox for everything</div>
            <a href={mailto()} className="display block [overflow-wrap:anywhere] text-[clamp(26px,3.6vw,60px)] text-signal hover:underline">
              {site.email}
            </a>
          </div>
          <p className="text-[17px] leading-relaxed text-paper/70">
            Donations, partnerships, chapters, volunteering, research collaborations and press — write to us and the right person will reply.
          </p>
        </div>
      </Section>
    </>
  );
}
