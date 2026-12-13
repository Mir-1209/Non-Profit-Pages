import { BiasLab } from '../components/BiasLab';
import { GlassGlyphs } from '../components/Screens';
import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section, Strike, Window } from '../components/primitives';
import { researchAreas } from '../config/content';
import { photo } from '../config/gallery';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Research() {
  usePageMeta('Research', 'Behavioral finance research at Global Capital League: cognitive biases, logical fallacies, culture and financial decisions.');
  const img = photo('presentation.webp');

  return (
    <>
      <PageHero
        n="02"
        label="Research"
        tabs
        backdrop={<GlassGlyphs />}
        title={
          <>
            Why people <Accent>decide.</Accent>
          </>
        }
        intro="We study the cognitive, cultural and social forces behind financial decisions. The curriculum is built on the findings."
        aside={
          <Pill href="#exhibit" variant="ink">
            Test yourself
          </Pill>
        }
      />

      <Section n="02.1" title="Areas" className="py-[clamp(60px,8vw,110px)]">
        <Rise>
          <Window title="C:\GCL\research_areas.xls" bodyClassName="overflow-x-auto bg-black">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="mono text-[10.5px] text-faint">
                  <th className="w-24 border-b border-[var(--line)] px-4 py-3 font-normal">Code</th>
                  <th className="border-b border-[var(--line)] px-4 py-3 font-normal">Area</th>
                  <th className="border-b border-[var(--line)] px-4 py-3 font-normal">Question</th>
                </tr>
              </thead>
              <tbody>
                {researchAreas.map((r) => (
                  <tr key={r.code} className="group transition-colors hover:bg-[rgb(200_255_226/0.04)]">
                    <td className="mono border-b border-[var(--line)] px-4 py-5 text-[11px] text-mint">{r.code}</td>
                    <th scope="row" className="display border-b border-[var(--line)] px-4 py-5 text-[clamp(16px,1.5vw,22px)] text-fg group-hover:text-phos">
                      {r.t}
                    </th>
                    <td className="border-b border-[var(--line)] px-4 py-5 text-[15px] text-dim">{r.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Window>
        </Rise>
      </Section>

      <Section n="02.2" title="Method" className="grid-screen py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="display crt text-[clamp(32px,4.1vw,57px)] leading-[1.05]">
              One curriculum for <Strike wrong="everyone." right="every culture." />
            </h2>
            <p className="mt-10 max-w-[540px] text-[18px] leading-relaxed text-dim">
              Saving, borrowing and family money carry different meanings in different places. Each lesson is adapted to the culture it is taught in.
            </p>
          </div>
          <Figure n={1} caption={img.caption}>
            <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>

      <section id="exhibit" className="gutter py-[clamp(70px,9vw,130px)]">
        <BiasLab />
      </section>

      <Section n="02.3" title="Collaborate" className="py-[clamp(70px,9vw,120px)]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="display crt max-w-[900px] text-[clamp(32px,4.1vw,52px)]">Researchers and institutions: work with us.</h2>
          <Pill href={mailto('Research collaboration with GCL')} variant="signal">
            Propose a collaboration
          </Pill>
        </div>
      </Section>
      <FilmStrip exclude={['presentation.webp']} />
    </>
  );
}
