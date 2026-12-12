import { useState } from 'react';
import { Accent, PageHero } from '../components/PageHero';
import { PhotoExplorer } from '../components/Photos';
import { Fn, Footnotes, Pill, Section } from '../components/primitives';
import { relationships, team } from '../config/content';
import { boilerplate, facts, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';
import logoImg from '../assets/media/gcl-logo.png';

const HIERARCHY = [
  ['Positioning', site.positioning],
  ['Philosophy', site.philosophy],
  ['Mission', site.mission],
  ['Legacy', site.legacy],
] as const;

function CopyBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="win">
      <div className="win-title mono flex items-center justify-between px-3 py-2 text-[10.5px]">
        <span>Boilerplate · {text.split(' ').length} words · use as written</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(text).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            });
          }}
          className="pill btn-ghost px-3 py-1 text-[10px]"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="p-6 text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-fg sm:p-8">
        <strong className="text-phos">About Global Capital League. </strong>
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
            Press <Accent>kit.</Accent>
          </>
        }
        intro="Facts, boilerplate, leadership, photographs and brand assets."
        aside={
          <Pill href={mailto('Press enquiry')} variant="ink">
            Media contact
          </Pill>
        }
      />

      <Section n="04.1" title="Facts" className="py-[clamp(60px,8vw,110px)]">
        <dl className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(facts).map((f) => (
            <div key={f.label} className="bg-void p-6">
              <dt className="mono text-[10.5px] text-faint">{f.note}</dt>
              <dd className="mt-8">
                <div className="display crt text-[clamp(40px,4vw,64px)]">{f.display}</div>
                <div className="mt-3 text-[15px] text-dim">{f.label}</div>
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-8 grid gap-x-10 text-[15px] sm:grid-cols-3">
          {[
            ['Founder', site.founder],
            ['Founded', String(site.founded)],
            ['Type', 'Youth-led nonprofit'],
          ].map(([k, v]) => (
            <li key={k} className="flex gap-4 border-b border-[var(--line)] py-3">
              <span className="mono w-20 text-[10.5px] text-mint">{k}</span>
              <span className="text-fg">{v}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section n="04.2" title="Boilerplate" className="grid-screen py-[clamp(60px,8vw,110px)]">
        <CopyBlock text={boilerplate} />
      </Section>

      <Section n="04.3" title="Messaging" className="py-[clamp(60px,8vw,110px)]">
        <ol>
          {HIERARCHY.map(([k, v], i) => (
            <li key={k} className="grid gap-2 border-b border-[var(--line)] py-6 md:grid-cols-[220px_1fr] md:items-baseline">
              <span className="mono text-[10.5px] text-mint">
                0{i + 1} · {k}
              </span>
              <span className="display-n text-[clamp(22px,2.6vw,40px)] text-fg">{v}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section n="04.4" title="Leadership" className="py-[clamp(60px,8vw,110px)]">
        <table className="w-full border-collapse text-left">
          <tbody>
            {team.map((m) => (
              <tr key={m.name} className="border-b border-[var(--line)]">
                <th scope="row" className="display-n py-4 pr-6 text-[clamp(18px,1.7vw,24px)] text-fg">
                  {m.name}
                </th>
                <td className="mono py-4 text-[11px] text-dim">{m.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="relationships" n="04.5" title="Relationships" className="py-[clamp(60px,8vw,110px)]">
        <h2 className="display crt max-w-[900px] text-[clamp(32px,4.4vw,72px)]">Describe each relationship exactly.</h2>
        <table className="mt-10 w-full border-collapse text-left">
          <thead>
            <tr className="mono border-y border-[var(--line-strong)] text-[10.5px] text-faint">
              <th scope="col" className="py-2 font-normal">Organization</th>
              <th scope="col" className="py-2 font-normal">Correct description</th>
            </tr>
          </thead>
          <tbody>
            {relationships.map((r) => (
              <tr key={r.name} className="border-b border-[var(--line)] align-baseline">
                <th scope="row" className="py-4 pr-6">
                  <span className="display text-[18px] text-fg">{r.name}</span>
                  <div className="mt-1 text-[13px] font-normal text-faint">{r.detail}</div>
                </th>
                <td className="py-4 text-[15px] text-dim">
                  {r.kind === 'partner' ? (
                    <span>
                      <strong className="text-mint">Partner</strong> of Global Capital League.
                    </span>
                  ) : (
                    <span>
                      Engagement, interaction or recognition
                      <Fn n={1} />. Not a formal partnership.
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Footnotes notes={['Some of these relationships are informal. Do not describe them as endorsement, sponsorship or affiliation without documentation. Contact GCL to confirm any specific relationship.']} />
      </Section>

      <Section n="04.6" title="Photographs" className="grid-screen py-[clamp(60px,8vw,110px)]">
        <p className="mb-10 max-w-[560px] text-[16px] leading-relaxed text-dim">Select any image to view it full size. For high-resolution files or permission to publish, email us.</p>
        <PhotoExplorer />
      </Section>

      <Section n="04.7" title="Brand" className="py-[clamp(60px,8vw,110px)]">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center [&>*]:min-w-0">
          <div className="win grid place-items-center bg-black p-8 sm:p-12">
            <img data-raw src={logoImg} alt={`${site.name} logo`} width={720} height={278} className="h-auto w-full max-w-[420px]" />
          </div>
          <div>
            <p className="text-[17px] leading-relaxed text-dim">Made for dark backgrounds. Do not alter, recolor or stretch it.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={logoImg} download="global-capital-league-logo.png" className="pill btn-phos px-6 py-3 text-[12px]">
                Download logo (PNG)
              </a>
              <Pill href={mailto('Press enquiry')} variant="ghost" className="max-w-full normal-case [overflow-wrap:anywhere]">
                {site.email}
              </Pill>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
