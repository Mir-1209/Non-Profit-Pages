import { DeskIcon } from '../components/Icons';
import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section, Strike, Window } from '../components/primitives';
import { photo } from '../config/gallery';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const RECORD = [
  ['The gap', 'Students in Tajikistan had few ways to compete in economics or show what they knew beyond school grades.'],
  ['What we built', "The country's first Economics Olympiad: a national stage for economics outside the classroom."],
  ['Why it matters', 'It took GCL from teaching personal finance to opening academic paths in economics.'],
] as const;

export default function Olympiad() {
  usePageMeta('Economics Olympiad', "Global Capital League organized Tajikistan's first Economics Olympiad.");
  const hero = photo('school-panorama-1.webp');
  const side = photo('boys-class.webp');

  return (
    <>
      <PageHero
        n="06"
        label="Economics Olympiad"
        title={
          <>
            Tajikistan&apos;s <Accent>first</Accent> Economics Olympiad.
          </>
        }
        intro="Organized by GCL. A national academic competition in economics, in a country that did not have one."
      />

      <section className="gutter pb-16">
        <Figure n={1} caption={hero.caption}>
          <img src={hero.src} alt={hero.alt} className="aspect-[16/9] w-full object-cover md:aspect-[21/8]" />
        </Figure>
      </section>

      <Section n="06.1" title="The record" className="grid-paper py-[clamp(60px,8vw,110px)]">
        <Rise>
          <Window title="Achievement unlocked!" bodyClassName="win-body-silver p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-5">
              <DeskIcon name="trophy" className="h-20 w-20 shrink-0 drop-shadow-[2px_3px_0_rgba(10,22,51,0.3)]" />
              <div>
                <div className="pixel text-[14px] normal-case text-pen">National milestone</div>
                <div className="display mt-1 text-[clamp(30px,3.4vw,52px)]">First Economics Olympiad in Tajikistan</div>
              </div>
            </div>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {RECORD.map(([q, a], i) => (
                <li key={q} className="rounded-[8px] border-2 border-ink/15 bg-white p-5">
                  <span className="pixel text-[13px] normal-case text-pen">0{i + 1}</span>
                  <div className="mt-2 text-[21px] font-[800] tracking-[-0.015em]">{q}</div>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink/80">{a}</p>
                </li>
              ))}
            </ol>
          </Window>
        </Rise>
      </Section>

      <Section n="06.2" title="What's next" className="py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="display text-[clamp(44px,6vw,104px)] leading-[1.05]">
              The next Olympiad could be <Strike wrong="nowhere." right="in your country." />
            </h2>
            <p className="mt-10 max-w-[600px] text-[18px] leading-relaxed text-ink/85">
              We plan to help start or support economics olympiads in more countries where students have few academic opportunities in economics and finance. If that sounds like yours, talk to us.
            </p>
            <div className="mt-8">
              <Pill href={mailto('Economics Olympiad — collaboration')} variant="ink">
                Bring an Olympiad to your country
              </Pill>
            </div>
          </div>
          <Figure n={2} caption={side.caption}>
            <img src={side.src} alt={side.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>
      <FilmStrip exclude={['school-panorama-1.webp', 'boys-class.webp']} />
    </>
  );
}
