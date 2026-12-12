import { HalftoneStar } from '../components/Ornaments';
import { WireGlobe } from '../components/Screens';
import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Check, Figure, Pill, Rise, Section, Window } from '../components/primitives';
import { chapterSteps, youthRoles } from '../config/content';
import { photo } from '../config/gallery';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const applyChapter = mailto('Starting a GCL chapter', 'City:\nCountry:\nSchool / university (if any):\nWhy I want to start a chapter:');

export default function Chapters() {
  usePageMeta('Chapters', 'Start or join a youth-led Global Capital League chapter.');
  const a = photo('trio.webp');
  const b = photo('small-group.webp');

  return (
    <>
      <PageHero
        n="03"
        label="Chapters"
        tabs
        title={
          <>
            Start a <Accent>chapter.</Accent>
          </>
        }
        intro="Chapters take GCL to new cities. Student-run, supported by the central team, held to one standard."
        aside={
          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="h-[200px] w-[260px] sm:h-[240px] sm:w-[320px]">
              <WireGlobe />
            </div>
            <Pill href="#start" variant="ink">
              Apply
            </Pill>
          </div>
        }
      />

      <Section n="03.1" title="Remit" className="py-[clamp(60px,8vw,110px)]">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="display crt text-[clamp(40px,5.6vw,96px)]">What members do.</h2>
            <Window title="C:\GCL\remit.txt" className="mt-10" bodyClassName="bg-black p-2 font-mono">
              <ul>
                {youthRoles.map((r) => (
                  <li key={r} className="flex gap-3 border-b border-[var(--line)] px-3 py-3 text-[14px] text-fg last:border-0">
                    <Check done />
                    {r}
                  </li>
                ))}
              </ul>
            </Window>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <Figure n={1} caption={a.caption}>
              <img src={a.src} alt={a.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </Figure>
            <Figure n={2} caption={b.caption} className="mt-14">
              <img src={b.src} alt={b.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </Figure>
          </div>
        </div>
      </Section>

      <Section id="start" n="03.2" title="Protocol" className="grid-screen relative overflow-hidden py-[clamp(70px,9vw,130px)]">
        <HalftoneStar className="pointer-events-none absolute -right-20 -top-10 h-[340px] w-[340px] text-[#1a2023]" rotate={-14} />
        <h2 className="display crt relative max-w-[1100px] text-[clamp(40px,6.2vw,108px)]">One room. Ten people. A chapter.</h2>
        <p className="relative mt-6 max-w-[520px] text-[18px] leading-relaxed text-dim">No funding, permission or finance degree required.</p>
        <ol className="relative mt-12 grid gap-4 md:grid-cols-4">
          {chapterSteps.map((s, i) => (
            <Rise key={s.t} delay={i * 0.06} className="h-full">
              <li className="win h-full p-6">
                <div className="lcd inline-block px-3 py-1 text-[26px] leading-none">0{i + 1}</div>
                <div className="display mt-6 text-[22px] text-fg">{s.t}</div>
                <p className="mt-2 text-[14.5px] leading-relaxed text-dim">{s.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
        <div className="relative mt-10 grid gap-4 md:grid-cols-2">
          {[
            ['Chapter Founder', 'Permanent title for whoever opens a chapter.'],
            ['Chapter Reviver', 'For whoever revives a chapter dormant six months or more, with a new verified event.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-[var(--line-strong)] p-6">
              <div className="display chrome-text text-[clamp(22px,2.4vw,34px)]">{t}</div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-dim">{d}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-10">
          <Pill href={applyChapter} variant="signal">
            Apply to start a chapter
          </Pill>
        </div>
      </Section>
      <FilmStrip exclude={['trio.webp', 'small-group.webp']} />
    </>
  );
}
