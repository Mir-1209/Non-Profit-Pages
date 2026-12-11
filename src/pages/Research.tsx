import { BiasLab } from '../components/BiasLab';
import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section, Strike, Window } from '../components/primitives';
import { researchAreas } from '../config/content';
import { photo } from '../config/gallery';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Research() {
  usePageMeta('Research', 'Behavioral finance research at Global Capital League: cognitive biases, logical fallacies, culture and money decisions.');
  const img = photo('presentation.webp');

  return (
    <>
      <PageHero
        n="02"
        label="Research"
        tabs
        title={
          <>
            Why do smart people make <Accent>bad money choices?</Accent>
          </>
        }
        intro="That is our research question. We study cognitive biases, logical fallacies and cultural habits, then build our lessons around what we find."
        aside={
          <Pill href="#exhibit" variant="ink">
            Try the experiment
          </Pill>
        }
      />

      <Section n="02.1" title="What we study" className="py-[clamp(60px,8vw,110px)]">
        <h2 className="display max-w-[1000px] text-[clamp(40px,5.2vw,88px)]">
          What we <Accent>study.</Accent>
        </h2>
        <Rise className="mt-10">
          <Window title="research_areas.xls" bodyClassName="overflow-x-auto bg-white">
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="pixel bg-[#e9edf6] text-[13px] normal-case text-ink/70">
                  <th className="w-10 border border-ink/15 px-2 py-1 font-normal" />
                  <th className="w-24 border border-ink/15 px-2 py-1 font-normal">A · Code</th>
                  <th className="border border-ink/15 px-2 py-1 font-normal">B · Area</th>
                  <th className="border border-ink/15 px-2 py-1 font-normal">C · What we look at</th>
                </tr>
              </thead>
              <tbody>
                {researchAreas.map((r, i) => (
                  <tr key={r.code} className="hover:bg-[#fff8c8]">
                    <td className="pixel border border-ink/15 bg-[#e9edf6] px-2 py-3 text-center text-[13px] normal-case text-ink/60">{i + 1}</td>
                    <td className="pixel border border-ink/15 px-2 py-3 text-[13px] normal-case text-pen">{r.code}</td>
                    <th scope="row" className="border border-ink/15 px-3 py-3 text-[18px] font-[700]">
                      {r.t}
                    </th>
                    <td className="border border-ink/15 px-3 py-3 text-ink/75">{r.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Window>
        </Rise>
      </Section>

      <Section n="02.2" title="From research to lessons" className="grid-paper py-[clamp(70px,9vw,130px)]">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="display text-[clamp(42px,5.8vw,100px)] leading-[1.05]">
              One curriculum for <Strike wrong="everyone." right="every culture." />
            </h2>
            <p className="mt-10 max-w-[600px] text-[18px] leading-relaxed text-ink/85">
              Saving, borrowing and family money mean different things in different places. A lesson that works in one country can fail in the next, so we adapt each one to the culture it is taught in.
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

      <Section n="02.3" title="Collaborate" dark className="py-[clamp(70px,9vw,120px)]">
        <h2 className="display max-w-[1000px] text-[clamp(40px,5vw,84px)]">
          Researchers and institutions: <span className="serif text-signal">work with us.</span>
        </h2>
        <div className="mt-10">
          <Pill href={mailto('Research collaboration with GCL')} variant="signal">
            Propose a collaboration
          </Pill>
        </div>
      </Section>
      <FilmStrip exclude={['presentation.webp']} />
    </>
  );
}
