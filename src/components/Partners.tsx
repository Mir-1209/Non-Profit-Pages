import { Link } from 'wouter';
import { relationships } from '../config/content';
import { Marquee } from './primitives';

/**
 * Real logo files are picked up automatically from src/assets/partners/,
 * named after the organization: peshraft.png, unicef.svg, ifc.png,
 * freedom-bank.png, ieo.png … Until a file is there, a chrome wordmark shows.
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
    <div className="plate mr-3 flex h-[60px] shrink-0 items-center gap-4 px-6">
      {logo ? (
        <img data-raw src={logo} alt={r.name} className="h-8 w-auto max-w-[150px] object-contain brightness-0 invert" />
      ) : (
        <span className="display chrome-text text-[22px] leading-none">{r.name}</span>
      )}
      <span className={`mono text-[9.5px] ${r.kind === 'partner' ? 'text-mint' : 'text-faint'}`}>{r.kind === 'partner' ? '● Partner' : '○ Engagement'}</span>
    </div>
  );
}

/** A sliding strip of the organizations GCL works with — labelled accurately. */
export function PartnerSlider() {
  const list = [...relationships, ...relationships];
  return (
    <div className="flex flex-col border-y border-[var(--line)] bg-panel/70 backdrop-blur-sm sm:flex-row sm:items-stretch">
      <div className="flex shrink-0 flex-col justify-center gap-1 border-b border-[var(--line)] px-5 py-3 sm:w-[220px] sm:border-b-0 sm:border-r">
        <span className="mono text-[10.5px] text-dim">Partner &amp; engagement</span>
        <Link href="/press#relationships" className="mono text-[10px] normal-case tracking-[0.02em] text-faint underline underline-offset-2 hover:text-phos">
          How we describe these
        </Link>
      </div>
      <div className="relative min-w-0 flex-1 py-3">
        <span className="sr-only">
          Partner: {relationships.filter((r) => r.kind === 'partner').map((r) => r.name).join(', ')}. Institutional engagement with{' '}
          {relationships.filter((r) => r.kind === 'engagement').map((r) => r.name).join(', ')}, which is not a formal partnership or endorsement.
        </span>
        <Marquee speed={42}>
          {list.map((r, i) => (
            <Plate key={`${r.name}-${i}`} r={r} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-void to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-void to-transparent" />
      </div>
    </div>
  );
}
