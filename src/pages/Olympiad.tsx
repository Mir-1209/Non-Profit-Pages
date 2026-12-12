import { DeskIcon } from '../components/Icons';
import { Chain, HalftoneStar } from '../components/Ornaments';
import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section, Strike } from '../components/primitives';
import { photo } from '../config/gallery';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const RECORD = [
  ['The gap', 'Students in Tajikistan had few routes into competitive economics.'],
  ['The build', "GCL organized the country's first Economics Olympiad."],
  ['The shift', 'From teaching personal finance to opening academic paths in economics.'],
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
        intro="A national academic competition in economics, organized by GCL."
      />

      <section className="gutter py-16">
        <Figure n={1} caption={hero.caption}>
          <img src={hero.src} alt={hero.alt} className="aspect-[16/9] w-full object-cover md:aspect-[21/8]" />
        </Figure>
      </section>

      <Section n="06.1" title="Record" className="relative overflow-hidden py-[clamp(60px,8vw,110px)]">
        <HalftoneStar className="pointer-events-none absolute -left-24 top-0 h-[340px] w-[340px] text-[#161c1f]" rotate={-20} />
        <div className="relative mx-auto max-w-[1100px] pt-[100px]">
          <Chain links={5} className="absolute left-[10%] top-0 h-[110px] w-6" />
          <Chain links={5} className="absolute right-[10%] top-0 h-[110px] w-6" />
          <Rise>
            <div className="win p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-5">
                <DeskIcon name="trophy" className="h-12 w-12 text-mint" />
                <div>
                  <div className="mono text-[10.5px] text-mint">National milestone</div>
                  <div className="display crt mt-2 text-[clamp(26px,3vw,46px)]">First of its kind</div>
                </div>
              </div>
              <ol className="mt-10 grid gap-px bg-[var(--line)] md:grid-cols-3">
                {RECORD.map(([q, a], i) => (
                  <li key={q} className="bg-panel p-6">
                    <span className="mono text-[10.5px] text-faint">0{i + 1}</span>
                    <div className="display mt-3 text-[20px] text-fg">{q}</div>
                    <p className="mt-2 text-[15px] leading-relaxed text-dim">{a}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Rise>
        </div>
      </Section>

      <Section n="06.2" title="Next" className="grid-screen py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="display crt text-[clamp(38px,5.6vw,96px)] leading-[1.05]">
              The next Olympiad could be <Strike wrong="nowhere." right="in your country." />
            </h2>
            <p className="mt-10 max-w-[540px] text-[18px] leading-relaxed text-dim">
              We intend to help establish olympiads where economics competitions and resources are scarce.
            </p>
            <div className="mt-8">
              <Pill href={mailto('Economics Olympiad — collaboration')} variant="ink">
                Bring it to your country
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
