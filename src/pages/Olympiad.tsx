import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Check, Figure, Pill, Rise, Section, Strike } from '../components/primitives';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import imgKids2 from '../assets/gallery/school-kids-2.webp';
import imgPanorama from '../assets/gallery/school-panorama-1.webp';

const SIGNIFICANCE = [
  ['The gap', 'Students in Tajikistan had limited access to specialized economics competitions and few ways to develop and demonstrate their economic understanding.'],
  ['The response', 'GCL organized the country’s first Economics Olympiad — an academic platform for engaging with economics beyond conventional classroom instruction.'],
  ['The significance', 'Not only a competition, but an educational opportunity that had not previously existed in that form.'],
  ['The expansion', "A step from financial literacy instruction into broader economic education and academic opportunity."],
] as const;

export default function Olympiad() {
  usePageMeta('Economics Olympiad', "Global Capital League organized Tajikistan's first Economics Olympiad — a new national academic platform for economics.");

  return (
    <>
      <PageHero
        n="03"
        label="National milestone — Economics Olympiad"
        title={
          <>
            Tajikistan&apos;s <Accent>first</Accent> Economics Olympiad.
          </>
        }
        intro="One of Global Capital League's most significant institutional achievements: creating a national academic competition in economics where none existed before."
      />

      <section className="gutter pb-20">
        <Figure n={1} caption="Students in a classroom session.">
          <img src={imgPanorama} alt="A classroom full of students" className="aspect-[16/9] w-full object-cover md:aspect-[21/8]" />
        </Figure>
      </section>

      <Section n="03.1" title="Examination record" className="grid-paper py-[clamp(70px,9vw,130px)]" margin="Set as an exam paper — because that is what GCL built.">
        <div className="bg-white p-6 ring-1 ring-ink/15 sm:p-10">
          <div className="mono rule flex flex-wrap justify-between gap-2 border-b pb-3 text-mute">
            <span>Global Capital League — Economics Olympiad</span>
            <span>Answer all questions</span>
          </div>
          <ol className="mt-8 space-y-12">
            {SIGNIFICANCE.map(([q, a], i) => (
              <Rise key={q} delay={i * 0.05}>
                <li className="grid gap-3 md:grid-cols-[80px_220px_1fr]">
                  <span className="mono text-pen">Q{i + 1}.</span>
                  <span className="text-[22px] font-[700] tracking-[-0.015em]">{q}</span>
                  <p className="border-b border-dashed border-ink/30 pb-4 text-[17px] leading-relaxed">{a}</p>
                </li>
              </Rise>
            ))}
          </ol>
        </div>
      </Section>

      <Section n="03.2" title="Next" className="py-[clamp(70px,9vw,130px)]" margin="Planned direction — not a completed achievement.">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="display text-[clamp(44px,6.2vw,108px)] leading-[1.05]">
              The next Olympiad could be <Strike wrong="nowhere." right="in your country." />
            </h2>
            <p className="mt-10 max-w-[640px] text-[17px] leading-relaxed text-ink/80">
              GCL intends to build on this experience by supporting similar initiatives in countries where economics competitions, financial education and specialized academic resources remain limited. The long-term objective: reduce geographic inequalities in access to academic opportunities in economics and finance.
            </p>
            <ul className="mt-8">
              {['Establish or support economics olympiads in more countries', 'Reduce geographic inequality in academic opportunity'].map((p) => (
                <li key={p} className="rule flex gap-4 border-b py-4 text-[17px]">
                  <Check done={false} />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Pill href={mailto('Economics Olympiad — collaboration')} variant="ink">Bring an Olympiad to your country</Pill>
            </div>
          </div>
          <Figure n={2} caption="Secondary school students working through GCL materials.">
            <img src={imgKids2} alt="Students in school uniform in a classroom" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>
      <FilmStrip />
    </>
  );
}
