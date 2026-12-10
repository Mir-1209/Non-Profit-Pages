import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section, Strike } from '../components/primitives';
import { chapterSteps, youthRoles } from '../config/content';
import { facts, mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import imgSelfie from '../assets/gallery/selfie.webp';
import imgTrio from '../assets/gallery/trio.webp';

export default function Chapters() {
  usePageMeta('Chapters', 'The Global Capital League international chapter network: locally relevant, youth-led initiatives under one mission.');

  return (
    <>
      <PageHero
        n="04"
        label="International chapters & youth leadership"
        title={
          <>
            Local chapters. <Accent>One institution.</Accent>
          </>
        }
        intro={`GCL's international chapter network involves young people directly in developing and delivering its mission — pursuing locally relevant initiatives across ${facts.countries.display} countries while sharing one institutional purpose.`}
        aside={<Pill href="#start" variant="ink">Start a chapter</Pill>}
      />

      <Section n="04.1" title="The model" className="py-[clamp(70px,9vw,130px)]" margin="Locally relevant initiatives, a shared institutional purpose.">
        <h2 className="display text-[clamp(44px,6.4vw,112px)] leading-[1.05]">
          Young people are <Strike wrong="the audience." right="the institution." />
        </h2>
        <p className="mt-10 max-w-[760px] text-[18px] leading-relaxed text-ink/80">
          By giving young people meaningful institutional responsibility, GCL develops a generation able to identify educational challenges and build solutions within their own communities. Through the chapter network, members contribute to:
        </p>
        <ol className="mt-10 grid gap-px bg-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {youthRoles.map((r, i) => (
            <Rise key={r} delay={(i % 4) * 0.05} className="h-full">
              <li className="flex h-full flex-col justify-between gap-10 bg-paper p-6">
                <span className="mono text-pen">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[20px] font-[650] leading-snug tracking-[-0.01em]">{r}</span>
              </li>
            </Rise>
          ))}
          <li className="flex flex-col justify-between gap-10 bg-ink p-6 text-paper">
            <span className="mono text-signal">→</span>
            <a href={mailto('Joining a GCL chapter')} className="text-[20px] font-[650] leading-snug">
              Your contribution — tell us what you would build.
            </a>
          </li>
        </ol>
      </Section>

      <Section id="start" n="04.2" title="Start a chapter" dark className="py-[clamp(80px,10vw,140px)]" margin="No permission, funding or finance degree required.">
        <h2 className="display max-w-[1100px] text-[clamp(44px,6.4vw,112px)] leading-[1.05]">
          One room. Ten people. <span className="serif italic text-signal">A chapter.</span>
        </h2>
        <ol className="mt-12 grid gap-px bg-paper/20 md:grid-cols-4">
          {chapterSteps.map((s, i) => (
            <li key={s.t} className="bg-ink p-6 md:p-8">
              <div className="display text-[72px] leading-none text-signal">{i + 1}</div>
              <div className="mt-8 text-[24px] font-[700]">{s.t}</div>
              <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            ['Chapter Founder', 'The permanent title earned by whoever opens a chapter.'],
            ['Chapter Reviver', 'Chapters without a verified event for six months become dormant. A volunteer who revives one with a new event earns this title.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-paper/25 p-6 md:p-8">
              <div className="mono text-paper/50">Title</div>
              <div className="serif mt-4 text-[clamp(36px,3.6vw,56px)] italic leading-none text-signal">{t}</div>
              <p className="mt-3 max-w-[440px] text-[15px] leading-relaxed text-paper/65">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Pill
            href={mailto('Starting a GCL chapter', 'City:\nCountry:\nSchool / university (if any):\nWhy I want to start a chapter:')}
            variant="signal"
          >
            Apply to start a chapter
          </Pill>
        </div>
      </Section>

      <section className="gutter grid gap-6 py-[clamp(70px,9vw,120px)] md:grid-cols-[1fr_1.6fr]">
        <Figure n={1} caption="GCL volunteers.">
          <img src={imgTrio} alt="Three GCL volunteers" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        </Figure>
        <Figure n={2} caption="The team after an event.">
          <img src={imgSelfie} alt="GCL volunteers taking a group selfie" loading="lazy" className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-full" />
        </Figure>
      </section>
      <FilmStrip />
    </>
  );
}
