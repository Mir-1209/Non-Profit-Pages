import { Link } from 'wouter';
import { relationships } from '../config/content';
import { Marquee } from './primitives';

/**
 * Real logo files are picked up automatically from src/assets/partners/,
 * named after the organization: peshraft.png, unicef.svg, ifc.png,
 * freedom-bank.png, ieo.png … Until a file is there, a wordmark plate shows.
 * Only add a logo you have permission to use.
 */
const logoFiles = import.meta.glob<string>('../assets/partners/*.{png,svg,webp,jpg,jpeg}', { eager: true, import: 'default' });
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function logoFor(name: string) {
  const hit = Object.entries(logoFiles).find(([path]) => path.split('/').pop()?.replace(/\.[a-z]+$/i, '') === slug(name));
  return hit?.[1];
}

function Plate({ r }: { r: (typeof relationships)[number] }) {
  const logo = logoFor(r.name);
  return (
    <div className="plate mr-4 flex h-[64px] shrink-0 items-center gap-3 px-5">
      {logo ? (
        <img data-raw src={logo} alt={r.name} className="h-9 w-auto max-w-[150px] object-contain" />
      ) : (
        <span className="display text-[24px] leading-none tracking-[-0.03em] text-ink">{r.name}</span>
      )}
      <span
        className={`pixel rounded-full border px-2 py-0.5 text-[11px] normal-case ${
          r.kind === 'partner' ? 'border-[#1d8a1d] bg-[#dcffd6] text-[#145c14]' : 'border-ink/25 bg-white text-mute'
        }`}
      >
        {r.kind === 'partner' ? 'Partner' : 'Engagement'}
      </span>
    </div>
  );
}

/** A sliding strip of the organizations GCL works with — labelled accurately. */
export function PartnerSlider() {
  // Repeat the list so the strip is always wider than the screen.
  const list = [...relationships, ...relationships];
  return (
    <div className="win relative">
      <div className="flex flex-col sm:flex-row sm:items-stretch">
        <div className="win-title flex shrink-0 flex-col justify-center gap-0.5 px-4 py-2.5 sm:w-[210px]">
          <span className="pixel text-[13px] normal-case">Partners &amp; engagement</span>
          <Link href="/press#relationships" className="text-[12px] text-white/85 underline underline-offset-2 hover:text-white">
            How we describe these ▸
          </Link>
        </div>
        <div className="win-body-silver relative min-w-0 flex-1 py-3">
          <span className="sr-only">
            Partner: {relationships.filter((r) => r.kind === 'partner').map((r) => r.name).join(', ')}. Institutional engagement with{' '}
            {relationships.filter((r) => r.kind === 'engagement').map((r) => r.name).join(', ')} — not a formal partnership or endorsement.
          </span>
          <Marquee speed={38}>
            {list.map((r, i) => (
              <Plate key={`${r.name}-${i}`} r={r} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#eef2fa] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#eef2fa] to-transparent" />
        </div>
      </div>
    </div>
  );
}
