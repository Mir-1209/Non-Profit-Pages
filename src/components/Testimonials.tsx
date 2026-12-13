import { useReducedMotion } from 'framer-motion';
import { site } from '../config/site';
import { testimonials, type Testimonial } from '../config/testimonials';

/*
 * Testimonials: columns of quotes drifting up and down at once, mixed
 * together. Hover a column to pause it.
 *
 * Only approved quotes appear on the live site; placeholders show on preview
 * links and local builds only.
 */

function isPreview() {
  if (import.meta.env.DEV) return true;
  try {
    return window.location.hostname !== new URL(site.url).hostname;
  } catch {
    return false;
  }
}

/* Deterministic shuffle so every visit shows the same mix. */
function mix<T>(list: T[]) {
  const a = [...list];
  let s = 20231;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TINTS = [
  { glow: 'rgba(114,255,182,0.16)', edge: 'rgba(114,255,182,0.45)' },
  { glow: 'rgba(138,108,255,0.18)', edge: 'rgba(170,150,255,0.5)' },
  { glow: 'rgba(116,232,255,0.15)', edge: 'rgba(116,232,255,0.45)' },
  { glow: 'rgba(255,95,200,0.13)', edge: 'rgba(255,120,210,0.45)' },
];

function initials(name: string) {
  if (/^(anonymous|a student)/i.test(name)) return '·';
  return name
    .replace(/[^\p{L}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function Card({ q, i }: { q: Testimonial; i: number }) {
  const short = q.text.length <= 70;
  const tint = TINTS[i % TINTS.length];
  return (
    <figure
      className="relative overflow-hidden rounded-[18px] p-[1px]"
      style={{ background: `linear-gradient(150deg, ${tint.edge}, rgba(255,255,255,0.06) 38%, rgba(255,255,255,0.03) 70%, ${tint.edge})` }}
    >
      <div
        className="relative rounded-[17px] px-6 pb-5 pt-6"
        style={{ background: `radial-gradient(120% 80% at 0% 0%, ${tint.glow}, transparent 60%), linear-gradient(180deg, #101417, #0a0d0f)` }}
      >
        <span aria-hidden="true" className="absolute right-5 top-2 font-serif text-[64px] leading-none text-white/[0.07]">
          ”
        </span>
        <blockquote className={short ? 'display-n text-[clamp(20px,1.6vw,25px)] leading-[1.18] text-fg' : 'text-[15.5px] leading-[1.65] text-fg/90'}>{q.text}</blockquote>
        <figcaption className="mt-5 flex items-center gap-3">
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-display font-[700] text-void"
            style={{ background: `linear-gradient(135deg, #ffffff, ${tint.edge.replace(/[\d.]+\)$/, '1)')})` }}
            aria-hidden="true"
          >
            {initials(q.name)}
          </span>
          <span className="min-w-0 text-[13px] leading-tight">
            <span className="block truncate font-display font-[700] text-fg">{q.name}</span>
            <span className="block truncate text-dim">
              {q.country}
              {q.lang ? ' · translated' : ''}
            </span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

function Column({ list, offset, reverse, seconds }: { list: Testimonial[]; offset: number; reverse: boolean; seconds: number }) {
  const reduce = useReducedMotion();
  const items = (dup: boolean) =>
    list.map((q, k) => (
      <li key={`${dup ? 'd' : 'o'}${q.id}`} className="pb-5" aria-hidden={dup || undefined}>
        <Card q={q} i={k + offset} />
      </li>
    ));
  return (
    <div className="group relative h-full overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul
        className="will-change-transform group-hover:[animation-play-state:paused]"
        style={reduce ? undefined : { animation: `${reverse ? 'marquee-y-rev' : 'marquee-y'} ${seconds}s linear infinite` }}
      >
        {items(false)}
        {!reduce && items(true)}
      </ul>
    </div>
  );
}

export function Testimonials() {
  const preview = isPreview();
  const shown = mix(testimonials.filter((q) => q.status === 'approved' || (preview && q.status === 'placeholder')));
  if (!shown.length) return null;
  const split = (n: number) => Array.from({ length: n }, (_, c) => shown.filter((_, i) => i % n === c));
  const pace = (n: number) => Math.max(40, n * 7);

  return (
    <section className="relative overflow-hidden py-[clamp(60px,8vw,110px)]" aria-label="What students and ambassadors say">
      <div className="gutter">
        <div className="hidden h-[min(86vh,880px)] grid-cols-4 gap-5 lg:grid">
          {split(4).map((list, i) => (
            <Column key={i} list={list} offset={i} reverse={i % 2 === 1} seconds={pace(list.length) + i * 6} />
          ))}
        </div>
        <div className="hidden h-[80vh] grid-cols-2 gap-4 sm:grid lg:hidden">
          {split(2).map((list, i) => (
            <Column key={i} list={list} offset={i} reverse={i === 1} seconds={pace(list.length)} />
          ))}
        </div>
        <div className="h-[80vh] sm:hidden">
          <Column list={shown} offset={0} reverse={false} seconds={pace(shown.length) * 0.8} />
        </div>
      </div>
    </section>
  );
}
