import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, RevealImage, Rise, Section, Window } from '../components/primitives';
import { principles } from '../config/content';
import { photo } from '../config/gallery';
import { site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta('About', 'Who Global Capital League is: a youth-led nonprofit teaching young people about money, for free.');
  const reach = [photo('young-learners.webp'), photo('school-kids-1.webp'), photo('classroom-back.webp')];

  return (
    <>
      <PageHero
        n="01"
        label="About"
        tabs
        title={
          <>
            Money lessons for students who <Accent>weren&apos;t getting any.</Accent>
          </>
        }
        intro={
          <>
            Global Capital League (GCL) is a youth-led nonprofit founded by {site.founder} in {site.founded}. We run free money lessons for young people, research how people make money decisions, and organized Tajikistan&apos;s first Economics Olympiad.
          </>
        }
      />

      <section className="gutter pb-20">
        <Figure n={1} caption="A secondary-school class during a GCL session.">
          <RevealImage src={photo('secondary-class.webp').src} alt={photo('secondary-class.webp').alt} className="aspect-[16/9] md:aspect-[21/8]" />
        </Figure>
      </section>

      <Section n="01.1" title="Mission and vision" className="py-[clamp(60px,8vw,110px)]">
        <div className="grid gap-6 lg:grid-cols-2">
          <Rise>
            <Window title="mission.txt" bodyClassName="bg-white p-6 sm:p-8">
              <div className="pixel text-[13px] normal-case text-pen">Mission</div>
              <p className="mt-3 text-[clamp(22px,2.1vw,30px)] font-[650] leading-[1.25] tracking-[-0.015em]">
                Remove the barriers that keep young people from learning about money, through research, lessons adapted to local culture, and youth-led projects.
              </p>
            </Window>
          </Rise>
          <Rise delay={0.1}>
            <Window title="vision.txt" bodyClassName="bg-white p-6 sm:p-8">
              <div className="pixel text-[13px] normal-case text-pen">Vision</div>
              <p className="mt-3 text-[clamp(22px,2.1vw,30px)] font-[650] leading-[1.25] tracking-[-0.015em]">
                Every young person gets the chance to learn how money and economies work.
              </p>
            </Window>
          </Rise>
        </div>
      </Section>

      <Section n="01.2" title="How we work" dark className="py-[clamp(70px,9vw,130px)]">
        <h2 className="display text-[clamp(42px,5.6vw,96px)]">
          Our three <span className="serif text-signal">principles.</span>
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <Rise key={p.t} delay={i * 0.06} className="h-full">
              <li className="h-full rounded-[10px] border-2 border-paper/20 bg-ink-2 p-6 md:p-8">
                <div className="lcd inline-block px-3 py-1 text-[34px] leading-none">{i + 1}</div>
                <div className="mt-6 text-[21px] font-[750] leading-snug">{p.t}</div>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/70">{p.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </Section>

      <Section id="reach" n="01.3" title="Where we teach" className="grid-paper py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 className="display text-[clamp(42px,5.6vw,96px)]">
              Beyond the <Accent>big cities.</Accent>
            </h2>
            <div className="mt-8 max-w-[560px] space-y-4 text-[18px] leading-relaxed text-ink/85">
              <p>Distance, missing teachers and fees keep many young people from ever learning how money works.</p>
              <p>So we charge nothing and take lessons beyond major cities. Our next goal is to reach more remote and underserved regions.</p>
            </div>
            <div className="mt-8">
              <Pill href="/get-involved" variant="ink">
                Help us reach more students
              </Pill>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {reach.map((p, i) => (
              <Figure key={p.file} n={i + 2} caption={p.caption} className={i === 0 ? 'col-span-2' : ''}>
                <img src={p.src} alt={p.alt} loading="lazy" className={`w-full object-cover ${i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`} />
              </Figure>
            ))}
          </div>
        </div>
      </Section>

      <Section n="01.4" title="Built to last" className="py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="display text-[clamp(42px,5.6vw,96px)]">
              Built to outlast <Accent>any one event.</Accent>
            </h2>
            <p className="mt-8 max-w-[620px] text-[18px] leading-relaxed text-ink/85">
              The research program, the curriculum, the Olympiad and the chapter network are meant to keep going after a single event or a single team. Young people run each of them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Pill href="/research" variant="ink">
                Our research
              </Pill>
              <Pill href="/team" variant="paper">
                Meet the team
              </Pill>
            </div>
          </div>
          <Figure n={5} caption={photo('team-workroom.webp').caption}>
            <img src={photo('team-workroom.webp').src} alt={photo('team-workroom.webp').alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>
      <FilmStrip exclude={['secondary-class.webp', 'young-learners.webp', 'school-kids-1.webp', 'classroom-back.webp', 'team-workroom.webp']} />
    </>
  );
}
