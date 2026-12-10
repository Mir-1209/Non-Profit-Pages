import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Pill, Rise, Section } from '../components/primitives';
import { team } from '../config/content';
import { applyHref } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Team() {
  usePageMeta('Team', 'The youth leadership team of Global Capital League, led by founder Mirzo Abdulloev.');

  return (
    <>
      <PageHero
        n="05"
        label="Founder & executive leadership"
        title={
          <>
            Led by young people. <Accent>Accountable for an institution.</Accent>
          </>
        }
        intro="A youth leadership team responsible for GCL's strategic direction, operations, technology, educational programming and international expansion."
      />

      {/* Author line, set like the byline of a paper */}
      <Section n="05.1" title="Byline" className="py-[clamp(60px,8vw,110px)]" margin="Set like the author list of a research paper: names, then numbered roles.">
        <p className="text-[clamp(28px,3.6vw,60px)] font-[650] leading-[1.25] tracking-[-0.02em]">
          {team.map((m, i) => (
            <span key={m.name}>
              {m.name}
              <sup className="mono ml-0.5 align-super text-[0.4em] text-pen">{i + 1}</sup>
              {i < team.length - 1 && <span className="text-mute">, </span>}
            </span>
          ))}
          <span className="text-mute"> — and the wider GCL team.</span>
        </p>
        <ol className="rule mt-10 grid gap-x-10 gap-y-2 border-t pt-4 text-[15px] text-mute sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <li key={m.name}>
              <span className="mono mr-2 text-pen">{i + 1}</span>
              {m.role}
            </li>
          ))}
        </ol>
      </Section>

      <Section n="05.2" title="Leadership" className="pb-[clamp(70px,9vw,130px)] pt-6">
        <ul className="grid gap-px bg-ink/20 md:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Rise key={m.name} delay={(i % 3) * 0.06} className="h-full">
              <li className="flex h-full flex-col bg-paper p-6 md:p-8">
                <div className="flex items-start justify-between">
                  <div className="grid h-[88px] w-[88px] place-items-center bg-ink">
                    <span className="display text-[40px] text-signal">{m.initials}</span>
                  </div>
                  <span className="mono text-pen">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="mono mt-8 text-pen">{m.role}</div>
                <div className="mt-2 text-[clamp(26px,2.4vw,36px)] font-[720] leading-tight tracking-[-0.02em]">{m.name}</div>
                <p className="mt-4 text-[16px] leading-relaxed text-mute">{m.bio}</p>
              </li>
            </Rise>
          ))}
          <li className="flex flex-col justify-between gap-8 bg-ink p-6 text-paper md:p-8">
            <div className="mono text-signal">The wider team</div>
            <p className="text-[19px] leading-snug">
              Youth leaders, researchers, educators, chapter representatives, volunteers and contributors supporting the mission.
            </p>
            <Pill href={applyHref} variant="signal">Join the team</Pill>
          </li>
        </ul>
      </Section>
      <FilmStrip />
    </>
  );
}
