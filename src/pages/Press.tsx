import { useState } from 'react';
import { Accent, PageHero } from '../components/PageHero';
import { PhotoExplorer } from '../components/Photos';
import { Fn, Footnotes, Pill, Section } from '../components/primitives';
import { relationships, team } from '../config/content';
import { boilerplate, facts, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';
import logoImg from '../assets/media/gcl-logo.png';

const HIERARCHY = [
  ['Institutional positioning', site.positioning],
  ['Educational philosophy', site.philosophy],
  ['Public mission', site.mission],
  ['Legacy & youth leadership', site.legacy],
] as const;

function CopyBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="bg-white p-6 ring-1 ring-ink/15 sm:p-8">
      <div className="mono rule mb-4 flex items-center justify-between border-b pb-3 text-mute">
        <span>Official boilerplate · {text.split(' ').length} words · use as written</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(text).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            });
          }}
          className="border border-ink px-3 py-1.5 text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          {copied ? 'Copied ✓' : 'Copy text'}
        </button>
      </div>
      <p className="text-[clamp(17px,1.4vw,20px)] leading-[1.6]">
        <strong>About Global Capital League. </strong>
        {text}
      </p>
    </div>
  );
}

export default function Press() {
  usePageMeta('Press', 'Press kit for Global Capital League: key facts, official boilerplate, leadership, logo and media contact.');

  return (
    <>
      <PageHero
        n="04"
        label="Press"
        tabs
        title={
          <>
            The record, <Accent>ready to quote.</Accent>
          </>
        }
        intro="Facts, the official description, names and the logo — plus how to describe our partners accurately."
        aside={<Pill href={mailto('Press enquiry')} variant="ink">Media contact</Pill>}
      />

      <Section n="04.1" title="Key facts" className="py-[clamp(70px,9vw,120px)]">
        <dl className="grid gap-px bg-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(facts).map((f) => (
            <div key={f.label} className="bg-paper p-6">
              <dt className="mono text-mute">{f.note}</dt>
              <dd className="mt-8">
                <div className="display text-[clamp(56px,5vw,84px)] leading-none">{f.display}</div>
                <div className="mt-2 text-[17px] font-[620]">{f.label}</div>
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-8 grid gap-x-10 text-[16px] sm:grid-cols-3">
          {[
            ['Founder', site.founder],
            ['Type', 'Youth-led nonprofit'],
            ['Focus', 'Financial & economic education, behavioral finance research'],
          ].map(([k, v]) => (
            <li key={k} className="rule border-b py-3">
              <span className="mono mr-3 text-pen">{k}</span>
              {v}
            </li>
          ))}
        </ul>
      </Section>

      <Section n="04.2" title="Boilerplate" className="grid-paper py-[clamp(70px,9vw,120px)]">
        <CopyBlock text={boilerplate} />
      </Section>

      <Section n="04.3" title="Messaging" className="py-[clamp(70px,9vw,120px)]">
        <ol>
          {HIERARCHY.map(([k, v], i) => (
            <li key={k} className="rule grid gap-2 border-b py-6 md:grid-cols-[260px_1fr] md:items-baseline">
              <span className="mono text-pen">
                {i + 1}. {k}
              </span>
              <span className="text-[clamp(26px,3vw,48px)] font-[700] leading-tight tracking-[-0.02em]">{v}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section n="04.4" title="Leadership" className="py-[clamp(70px,9vw,120px)]">
        <table className="w-full border-collapse text-left">
          <tbody>
            {team.map((m) => (
              <tr key={m.name} className="rule border-b">
                <th scope="row" className="py-4 pr-6 text-[clamp(20px,1.8vw,26px)] font-[680]">{m.name}</th>
                <td className="py-4 text-[16px] text-mute">{m.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="relationships" n="04.5" title="Partners and engagement" className="py-[clamp(70px,9vw,120px)]">
        <h2 className="display max-w-[900px] text-[clamp(36px,4.6vw,76px)]">
          Describe each relationship <Accent>exactly.</Accent>
        </h2>
        <table className="mt-10 w-full border-collapse text-left">
          <thead>
            <tr className="mono rule-strong border-y text-mute">
              <th scope="col" className="py-2 font-normal">Organization</th>
              <th scope="col" className="py-2 font-normal">Correct description</th>
            </tr>
          </thead>
          <tbody>
            {relationships.map((r) => (
              <tr key={r.name} className="rule border-b align-baseline">
                <th scope="row" className="py-4 pr-6 text-[20px] font-[680]">
                  {r.name}
                  <div className="text-[14px] font-normal text-mute">{r.detail}</div>
                </th>
                <td className="py-4 text-[16px]">
                  {r.kind === 'partner' ? (
                    <span>
                      <strong>Partner</strong> of Global Capital League.
                    </span>
                  ) : (
                    <span>
                      Reported engagement, interaction or recognition<Fn n={1} /> — not a formal partnership.
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Footnotes
          notes={[
            'The nature of these relationships varies and some are informal. Please do not describe them as endorsement, sponsorship or affiliation without supporting documentation — contact GCL to confirm the details of any specific relationship.',
          ]}
        />
      </Section>

      <Section n="04.6" title="Photos" className="grid-paper py-[clamp(70px,9vw,120px)]">
        <h2 className="display max-w-[900px] text-[clamp(36px,4.6vw,76px)]">
          Photos from <Accent>our sessions.</Accent>
        </h2>
        <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-ink/80">
          Open any photo to view it full size. For high-resolution files or permission to publish, email us.
        </p>
        <div className="mt-10">
          <PhotoExplorer />
        </div>
      </Section>

      <Section n="04.7" title="Brand assets" dark className="py-[clamp(70px,9vw,120px)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="border border-paper/20 p-10">
            <img data-raw src={logoImg} alt={`${site.name} logo`} width={720} height={278} className="mx-auto h-auto w-full max-w-[420px]" />
          </div>
          <div>
            <p className="text-[18px] leading-relaxed text-paper/75">
              The logo is made for dark backgrounds. Please don&apos;t alter, recolor or stretch it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={logoImg} download="global-capital-league-logo.png" className="bg-signal px-5 py-3.5 text-[15px] font-[650] text-ink transition-colors hover:bg-paper">
                Download logo (PNG)
              </a>
              <Pill href={mailto('Press enquiry')} variant="ghost-dark">
                {site.email}
              </Pill>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
