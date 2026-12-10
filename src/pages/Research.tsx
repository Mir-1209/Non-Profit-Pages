import { FilmStrip } from '../components/Photos';
import { BiasLab } from '../components/BiasLab';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section, Strike } from '../components/primitives';
import { influences, researchAreas } from '../config/content';
import { mailto } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import imgLaptop from '../assets/gallery/laptop-student.webp';

export default function Research() {
  usePageMeta('Research', 'Behavioral finance research at Global Capital League: cognitive biases, logical fallacies, cultural differences and financial decision-making.');

  return (
    <>
      <PageHero
        n="02"
        label="Behavioral finance research & curriculum"
        title={
          <>
            We study why people decide — <Accent>not just what they know.</Accent>
          </>
        }
        intro="GCL examines financial literacy through the relationship between cognitive biases, logical fallacies, cultural influences and financial decision-making — and applies what it learns to how it teaches."
        aside={<Pill href="#exhibit" variant="ink">Try the experiment</Pill>}
      />

      <Section n="02.1" title="The question" className="py-[clamp(70px,9vw,130px)]" margin="How individuals interpret information, evaluate risk, form habits and decide — within different cultural and socioeconomic environments.">
        <h2 className="display text-[clamp(44px,6.4vw,112px)] leading-[1.05]">
          Bad financial decisions come from <Strike wrong="ignorance." right="being human." />
        </h2>
        <p className="mt-10 max-w-[760px] text-[18px] leading-relaxed text-ink/80">
          A person can know exactly how interest works and still borrow badly. GCL&apos;s research looks at the forces between knowing and doing:
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {influences.map((f) => (
            <li key={f} className="border border-ink px-3 py-1.5 text-[15px] font-[560]">
              {f}
            </li>
          ))}
        </ul>
      </Section>

      <Section n="02.2" title="Areas of investigation" className="grid-paper py-[clamp(70px,9vw,130px)]">
        <ol className="grid gap-px bg-ink/20 md:grid-cols-2 lg:grid-cols-3">
          {researchAreas.map((r, i) => (
            <Rise key={r.code} delay={(i % 3) * 0.06} className="h-full">
              <li className="flex h-full flex-col bg-paper p-6 md:p-8">
                <div className="mono text-pen">{r.code}</div>
                <div className="mt-10 text-[clamp(24px,2.2vw,32px)] font-[700] leading-tight tracking-[-0.02em]">{r.t}</div>
                <p className="mt-3 text-[16px] leading-relaxed text-mute">{r.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </Section>

      <Section n="02.3" title="From research to curriculum" className="py-[clamp(70px,9vw,130px)]" margin="Research-driven: behavioral economics, financial literacy, psychology and critical thinking connected to practical teaching.">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="display text-[clamp(44px,6vw,104px)] leading-[1.05]">
              One curriculum for <Strike wrong="everyone." right="every culture." />
            </h2>
            <div className="mt-12 space-y-5 text-[17px] leading-relaxed text-ink/80">
              <p>
                Rather than assuming that a single educational model is equally relevant across countries, GCL considers the cultural and socioeconomic circumstances in which financial decisions are made.
              </p>
              <p>
                Insights from its research shape how education is adapted to communities with different understandings of money — attitudes to saving, spending, borrowing, and the expectations of family and society.
              </p>
            </div>
          </div>
          <Figure n={1} caption="Learning that starts from how people actually decide.">
            <img src={imgLaptop} alt="A student following a GCL session on a laptop" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </Figure>
        </div>
      </Section>

      <section id="exhibit" className="gutter py-[clamp(80px,10vw,150px)]">
        <div className="rule-strong border-t pt-10">
          <BiasLab />
        </div>
      </section>

      <Section n="02.4" title="Collaborate" dark className="py-[clamp(70px,9vw,120px)]">
        <h2 className="display max-w-[1000px] text-[clamp(40px,5vw,84px)]">
          Researchers, educators and institutions: <span className="serif italic text-signal">work with us.</span>
        </h2>
        <div className="mt-10">
          <Pill href={mailto('Research collaboration with GCL')} variant="signal">Propose a collaboration</Pill>
        </div>
      </Section>
      <FilmStrip />
    </>
  );
}
