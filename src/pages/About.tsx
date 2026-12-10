import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Check, Counter, Figure, Pill, RevealImage, Rise, ScrollInk, Section, Strike } from '../components/primitives';
import { principles, priorities } from '../config/content';
import { donateHref, facts, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import imgRoom from '../assets/gallery/room-wide.webp';
import imgSession from '../assets/gallery/session-wide.webp';
import imgKids1 from '../assets/gallery/school-kids-1.webp';
import imgPanorama from '../assets/gallery/school-panorama-2.webp';

export default function About() {
  usePageMeta('About', `Who Global Capital League is: mission, vision, philosophy and the educational legacy it is building.`);

  return (
    <>
      <PageHero
        n="01"
        label="About — Organizational identity"
        title={
          <>
            Building educational opportunity where it is <Accent>limited or absent.</Accent>
          </>
        }
        intro={
          <>
            Global Capital League (GCL) is one of Asia&apos;s largest youth-led financial literacy nonprofits, dedicated to expanding access to financial and economic education, advancing behavioral finance research, and creating educational opportunities for young people in underserved communities. It was founded by {site.founder}.
          </>
        }
        aside={
          <dl className="grid grid-cols-2 gap-x-10 gap-y-5">
            <div><dt className="mono text-mute">Educated</dt><dd className="display text-[48px]">{facts.youth.display}</dd></div>
            <div><dt className="mono text-mute">Countries</dt><dd className="display text-[48px]">{facts.countries.display}</dd></div>
            <div><dt className="mono text-mute">Olympiad</dt><dd className="display text-[48px] text-pen">First</dd></div>
            <div><dt className="mono text-mute">Cost</dt><dd className="display text-[48px]">Free</dd></div>
          </dl>
        }
      />

      <section className="gutter pb-20">
        <Figure n={1} caption="A GCL session in progress.">
          <RevealImage src={imgRoom} alt="Students seated at long tables during a GCL session" className="aspect-[16/9] md:aspect-[21/8]" />
        </Figure>
      </section>

      <Section n="01.1" title="Principle" className="py-[clamp(70px,9vw,130px)]" margin="The founding principle of the organization.">
        <ScrollInk
          className="max-w-[1150px] text-[clamp(26px,3.2vw,52px)] font-[520] leading-[1.15] tracking-[-0.02em]"
          text="Access to financial and economic knowledge should not be determined by geography, socioeconomic background, or the availability of educational infrastructure."
          accent={['geography,', 'background,', 'infrastructure.']}
        />
      </Section>

      <Section n="01.2" title="Mission & vision" className="py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-12 lg:grid-cols-2">
          <Rise>
            <div className="mono mb-4 text-pen">Mission</div>
            <p className="text-[clamp(22px,2.2vw,32px)] font-[560] leading-[1.25] tracking-[-0.015em]">
              To eliminate barriers to financial and economic education through behavioral research, culturally responsive learning, and youth-led initiatives — particularly in communities where access to such opportunities remains limited.
            </p>
          </Rise>
          <Rise delay={0.1}>
            <div className="mono mb-4 text-pen">Vision</div>
            <p className="text-[clamp(22px,2.2vw,32px)] font-[560] leading-[1.25] tracking-[-0.015em]">
              A world in which every young person has access to financial and economic education — and the opportunity to use that knowledge to improve their life, strengthen their community, and contribute to lasting societal change.
            </p>
          </Rise>
        </div>
      </Section>

      <Section n="01.3" title="Philosophy" dark className="py-[clamp(80px,10vw,150px)]" margin="Financial literacy as a behavioral, psychological, cultural and educational challenge.">
        <h2 className="display text-[clamp(56px,9vw,170px)] leading-[0.95]">
          Money is <Strike wrong="math." right="a behavior." dark />
          <br />
          We teach it.
        </h2>
        <p className="mt-12 max-w-[760px] text-[18px] leading-relaxed text-paper/75">
          Knowing how interest rates, savings or investments work does not necessarily translate into responsible financial behavior. Decisions are also shaped by cognitive biases, logical fallacies, cultural expectations, social pressures and individual experience. GCL integrates these into its educational approach, connecting financial knowledge with critical thinking and an understanding of human behavior.
        </p>
        <div className="mono mt-16 mb-4 text-paper/50">Grounded in three principles</div>
        <ol className="grid gap-px bg-paper/20 md:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.t} className="bg-ink p-6 md:p-8">
              <div className="display text-[64px] leading-none text-signal">{i + 1}</div>
              <div className="mt-6 text-[20px] font-[650] leading-snug">{p.t}</div>
              <p className="mt-3 text-[15px] leading-relaxed text-paper/60">{p.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="education" n="01.4" title="Direct impact" className="py-[clamp(80px,10vw,150px)]" margin="Young people educated through GCL's initiatives — not social-media impressions or online visibility.">
        <div className="display text-[clamp(96px,17vw,300px)] leading-[0.8]">
          <Counter value={facts.youth.value} suffix="+" />
        </div>
        <p className="mt-6 text-[clamp(22px,2.2vw,32px)] font-[600] leading-tight tracking-[-0.015em]">
          young people given free financial education, across {facts.countries.display} countries.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <p className="text-[17px] leading-relaxed text-ink/80">
            GCL&apos;s teaching builds practical financial understanding alongside the ability to recognize flawed reasoning, evaluate financial information, and understand the behavioral influences behind financial decisions.
          </p>
          <p className="text-[17px] leading-relaxed text-ink/80">
            Its international reach reflects a commitment to financial literacy as a cross-border challenge — while recognizing that effective education must respond to local circumstances.
          </p>
        </div>
      </Section>

      <Section id="reach" n="01.5" title="Remote & underserved" className="grid-paper py-[clamp(80px,10vw,150px)]" margin="Educational inequality is not solely a financial issue.">
        <h2 className="display max-w-[1100px] text-[clamp(44px,6.4vw,112px)] leading-[1.05]">
          Where you live should decide <Strike wrong="what you learn." right="nothing." />
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5 text-[17px] leading-relaxed text-ink/80">
            <p>
              Geographic isolation, limited institutional resources and insufficient access to specialized instruction can prevent young people from developing essential financial and economic knowledge.
            </p>
            <p>
              By removing participation fees and extending its outreach beyond major urban centers, GCL addresses both economic and geographic barriers to learning — and intends to expand further into communities where access remains particularly restricted.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Figure n={2} caption="A classroom session.">
              <img src={imgKids1} alt="Students in a classroom" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </Figure>
            <Figure n={3} caption="Students during a school session.">
              <img src={imgPanorama} alt="A classroom full of students" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </Figure>
          </div>
        </div>
      </Section>

      <Section n="01.6" title="Legacy" className="py-[clamp(80px,10vw,150px)]" margin="Lasting educational structures, not isolated events.">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="display text-[clamp(44px,6.4vw,112px)] leading-[1]">
              Young people should not have to <Strike wrong="wait." right="lead now." />
            </h2>
            <div className="mt-12 space-y-5 text-[17px] leading-relaxed text-ink/80">
              <p>
                GCL&apos;s ambition extends beyond individual workshops or one-off events. Its research, curricula, academic competitions, chapter network and community initiatives are connected efforts to address gaps in financial and economic education — and to keep creating opportunities for future generations.
              </p>
              <p>
                By entrusting young people with leadership, research, educational and organizational responsibilities, GCL gives them the chance to turn knowledge into meaningful action.
              </p>
              <p className="serif text-[30px] italic leading-tight text-pen">
                The aim: young people who are not simply prepared for the future, but given the opportunity to shape it.
              </p>
            </div>
          </div>
          <Figure n={4} caption="An educator at the front of a GCL session.">
            <img src={imgSession} alt="A GCL educator presenting at the front of a full room" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>

      <Section n="01.7" title="Future priorities" className="pb-[clamp(80px,10vw,150px)] pt-6" margin="These priorities are planned direction — not completed achievements.">
        <ul>
          {priorities.map((p) => (
            <li key={p} className="rule flex gap-4 border-b py-4 text-[18px] leading-snug">
              <Check done={false} />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Pill href={donateHref} variant="ink">Support the mission</Pill>
          <Pill href="/team" variant="ghost">Meet the leadership</Pill>
        </div>
      </Section>
      <FilmStrip />
    </>
  );
}
