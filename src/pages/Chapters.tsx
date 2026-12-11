import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Check, Figure, Pill, Rise, Section, Window } from '../components/primitives';
import { chapterSteps, youthRoles } from '../config/content';
import { photo } from '../config/gallery';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const applyChapter = mailto('Starting a GCL chapter', 'City:\nCountry:\nSchool / university (if any):\nWhy I want to start a chapter:');

export default function Chapters() {
  usePageMeta('Chapters', 'Start or join a youth-led Global Capital League chapter in your city.');

  return (
    <>
      <PageHero
        n="03"
        label="Chapters"
        tabs
        title={
          <>
            Start GCL in <Accent>your city.</Accent>
          </>
        }
        intro="Chapters are local GCL groups run by students. Each one teaches its own community, using our materials and with our support."
        aside={
          <Pill href="#start" variant="ink">
            Start a chapter
          </Pill>
        }
      />

      <Section n="03.1" title="What members do" className="py-[clamp(60px,8vw,110px)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h2 className="display text-[clamp(42px,5.6vw,96px)]">
              Real work, <Accent>real responsibility.</Accent>
            </h2>
            <Window title="member_tasks.txt" className="mt-8" bodyClassName="bg-white p-2">
              <ul>
                {youthRoles.map((r) => (
                  <li key={r} className="flex gap-3 border-b border-ink/10 px-3 py-3 text-[16px] leading-snug last:border-0">
                    <Check done />
                    {r}
                  </li>
                ))}
              </ul>
            </Window>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Figure n={1} caption={photo('trio.webp').caption}>
              <img src={photo('trio.webp').src} alt={photo('trio.webp').alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </Figure>
            <Figure n={2} caption={photo('small-group.webp').caption} className="mt-12">
              <img src={photo('small-group.webp').src} alt={photo('small-group.webp').alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </Figure>
          </div>
        </div>
      </Section>

      <Section id="start" n="03.2" title="Start a chapter" dark className="py-[clamp(70px,9vw,130px)]">
        <h2 className="display max-w-[1100px] text-[clamp(44px,6.2vw,108px)] leading-[1.05]">
          One room. Ten people. <span className="serif text-signal">A chapter.</span>
        </h2>
        <p className="mt-6 max-w-[600px] text-[18px] leading-relaxed text-paper/75">You don&apos;t need funding, permission or a finance degree. Four steps:</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-4">
          {chapterSteps.map((s, i) => (
            <Rise key={s.t} delay={i * 0.06} className="h-full">
              <li className="h-full rounded-[10px] border-2 border-paper/20 bg-ink-2 p-6">
                <div className="lcd inline-block px-3 py-1 text-[34px] leading-none">{i + 1}</div>
                <div className="mt-6 text-[24px] font-[750]">{s.t}</div>
                <p className="mt-2 text-[15px] leading-relaxed text-paper/70">{s.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            ['Chapter Founder', 'A permanent title for whoever opens a chapter.'],
            ['Chapter Reviver', 'A chapter with no verified event for six months goes dormant. Whoever revives it with a new event earns this title.'],
          ].map(([t, d]) => (
            <div key={t} className="flex items-start gap-4 rounded-[10px] border-2 border-paper/20 p-6">
              <span className="holo pixel shrink-0 rounded-full px-3 py-1 text-[12px] normal-case text-ink">Title</span>
              <div>
                <div className="serif text-[clamp(28px,2.8vw,42px)] leading-none text-signal">{t}</div>
                <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-paper/70">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Pill href={applyChapter} variant="signal">
            Apply to start a chapter
          </Pill>
        </div>
      </Section>
      <FilmStrip />
    </>
  );
}
