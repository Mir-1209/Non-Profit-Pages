import { HalftoneStar } from '../components/Ornaments';
import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, RevealImage, Rise, Section } from '../components/primitives';
import { principles } from '../config/content';
import { photo } from '../config/gallery';
import { site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta('About', 'Global Capital League: a youth-led nonprofit providing free financial education, behavioral research and new academic opportunities.');
  const lead = photo('secondary-class.webp');
  const reach = [photo('young-learners.webp'), photo('school-kids-1.webp'), photo('classroom-back.webp')];
  const desk = photo('team-workroom.webp');

  return (
    <>
      <PageHero
        n="01"
        label="Who we are"
        tabs
        title={
          <>
            Financial education, <Accent>without barriers.</Accent>
          </>
        }
        intro={
          <>
            Global Capital League is a youth-led nonprofit founded by {site.founder} in {site.founded}. We teach financial literacy free of charge, research the behavior behind money, and build academic opportunity where none existed.
          </>
        }
      />

      <section className="gutter py-16">
        <Figure n={1} caption={lead.caption}>
          <RevealImage src={lead.src} alt={lead.alt} className="aspect-[16/9] md:aspect-[21/8]" />
        </Figure>
      </section>

      <Section n="01.1" title="Mandate" className="py-[clamp(60px,8vw,110px)]">
        <div className="grid gap-px bg-[var(--line)] lg:grid-cols-2">
          {[
            ['Mission', 'Remove the barriers between young people and financial education, through research, culturally adapted teaching and youth leadership.'],
            ['Vision', 'Every young person can learn how money and economies work, and use it to change their life and community.'],
          ].map(([k, v]) => (
            <Rise key={k} className="h-full">
              <div className="h-full bg-void p-7 sm:p-10">
                <div className="mono text-[11px] text-mint">{k}</div>
                <p className="display-n mt-5 text-[clamp(24px,2.4vw,36px)] text-fg">{v}</p>
              </div>
            </Rise>
          ))}
        </div>
      </Section>

      <Section n="01.2" title="Principles" className="grid-screen relative overflow-hidden py-[clamp(70px,9vw,130px)]">
        <HalftoneStar className="pointer-events-none absolute -right-20 top-8 h-[320px] w-[320px] text-[#1a2023]" rotate={20} />
        <ol className="relative grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <Rise key={p.t} delay={i * 0.06} className="h-full">
              <li className="win h-full p-7">
                <div className="lcd inline-block px-3 py-1 text-[28px] leading-none">0{i + 1}</div>
                <div className="display crt mt-8 text-[clamp(26px,2.4vw,38px)]">{p.t}</div>
                <p className="mt-4 text-[15.5px] leading-relaxed text-dim">{p.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </Section>

      <Section id="reach" n="01.3" title="Reach" className="py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <h2 className="display crt text-[clamp(40px,5.6vw,96px)]">Beyond the major cities.</h2>
            <p className="mt-8 max-w-[520px] text-[18px] leading-relaxed text-dim">
              Distance, cost and missing teachers decide who learns about money. We remove the cost and go to the students. Next: more remote and underserved regions.
            </p>
            <div className="mt-8">
              <Pill href="/get-involved" variant="ink">
                Fund the next region
              </Pill>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {reach.map((p, i) => (
              <Figure key={p.file} n={i + 2} caption={p.caption} className={i === 0 ? 'col-span-2' : ''}>
                <img src={p.src} alt={p.alt} loading="lazy" className={`w-full object-cover ${i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`} />
              </Figure>
            ))}
          </div>
        </div>
      </Section>

      <Section n="01.4" title="Permanence" className="py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="display crt text-[clamp(40px,5.6vw,96px)]">Built to outlast its founders.</h2>
            <p className="mt-8 max-w-[560px] text-[18px] leading-relaxed text-dim">
              Research, curriculum, the Olympiad and the chapter network are designed to run beyond any single event or team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Pill href="/research" variant="ghost">
                Research
              </Pill>
              <Pill href="/team" variant="ghost">
                Leadership
              </Pill>
            </div>
          </div>
          <Figure n={5} caption={desk.caption}>
            <img src={desk.src} alt={desk.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>
      <FilmStrip exclude={['secondary-class.webp', 'young-learners.webp', 'school-kids-1.webp', 'classroom-back.webp', 'team-workroom.webp']} />
    </>
  );
}
