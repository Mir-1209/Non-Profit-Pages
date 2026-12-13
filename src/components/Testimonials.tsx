import { useReducedMotion } from 'framer-motion';
import { site } from '../config/site';
import { testimonials, type Testimonial } from '../config/testimonials';

/*
 * "In their words": four columns of messages drifting up and down at once,
 * arranged as a story — where they started → the room → what changed →
 * who they teach next. Hover a column to pause it.
 *
 * Only approved quotes appear on the live site. Placeholders show on preview
 * links and local builds, labelled as such.
 */

const STAGES: { key: Testimonial['stage']; n: string; t: string; sub: string }[] = [
  { key: 'before', n: '01', t: 'Before', sub: 'Where they started' },
  { key: 'room', n: '02', t: 'In the room', sub: 'What the classes felt like' },
  { key: 'after', n: '03', t: 'After', sub: 'What changed' },
  { key: 'pass', n: '04', t: 'Passing it on', sub: 'Who they teach next' },
];

function isPreview() {
  if (import.meta.env.DEV) return true;
  try {
    return window.location.hostname !== new URL(site.url).hostname;
  } catch {
    return false;
  }
}

function Card({ q }: { q: Testimonial }) {
  const short = q.text.length <= 64;
  const amb = q.role === 'Ambassador';
  const by = (
    <div className="mono mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-dim">
      <span className="text-fg">{q.name}</span>
      <span className="text-faint">·</span>
      <span className={amb ? 'text-mint' : ''}>{q.role}</span>
      <span className="ml-auto border border-[var(--line-strong)] px-1.5 py-[1px] text-[9.5px] text-phos" title={q.country}>
        {q.cc}
      </span>
      {q.lang && <span className="w-full normal-case tracking-[0.02em] text-faint">Translated from {q.lang}</span>}
    </div>
  );

  if (short) {
    return (
      <figure className="border-t border-[var(--line-strong)] px-1 pb-2 pt-5">
        <blockquote className="display-n crt-soft text-[clamp(21px,1.7vw,27px)] leading-[1.12]">“{q.text}”</blockquote>
        <figcaption>{by}</figcaption>
      </figure>
    );
  }
  if (amb) {
    return (
      <figure className="relative rounded-[10px] p-[1px] [background:linear-gradient(135deg,#f3f6f9,#6b737c_30%,#cfd5dc_55%,#2a2f35_80%,#e6eaee)]">
        <div className="rounded-[9px] bg-[linear-gradient(180deg,#13181c,#0a0d0f)] p-5">
          <div className="mono mb-3 flex items-center gap-2 text-[9.5px] text-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_6px_#72ffb6]" /> Ambassador report
          </div>
          <blockquote className="text-[15px] leading-[1.6] text-fg">{q.text}</blockquote>
          <figcaption>{by}</figcaption>
        </div>
      </figure>
    );
  }
  return (
    <figure className="win">
      <div className="win-title mono flex items-center justify-between px-2.5 py-1 text-[9.5px] normal-case tracking-[0.04em]">
        <span>msg_{String(q.id).padStart(3, '0')}.txt</span>
        <span className="text-faint">{q.country}</span>
      </div>
      <div className="p-4">
        <blockquote className="text-[15px] leading-[1.6] text-fg/90">{q.text}</blockquote>
        <figcaption>{by}</figcaption>
      </div>
    </figure>
  );
}

function Column({ list, reverse, seconds }: { list: Testimonial[]; reverse: boolean; seconds: number }) {
  const reduce = useReducedMotion();
  const items = (dup: boolean) =>
    list.map((q) => (
      <li key={`${dup ? 'd' : 'o'}${q.id}`} className="pb-5" aria-hidden={dup || undefined}>
        <Card q={q} />
      </li>
    ));
  return (
    <div className="group relative h-full overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_9%,#000_91%,transparent)]">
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
  const shown = testimonials.filter((q) => q.status === 'approved' || (preview && q.status === 'placeholder'));
  if (!shown.length) return null;
  const placeholders = shown.some((q) => q.status === 'placeholder');
  const by = (k: Testimonial['stage']) => shown.filter((q) => q.stage === k);
  const countries = new Set(shown.map((q) => q.country)).size;
  const pace = (n: number) => Math.max(40, n * 7);
  const merged = [
    [...by('before'), ...by('room')],
    [...by('after'), ...by('pass')],
  ];

  return (
    <section className="relative overflow-hidden py-[clamp(70px,9vw,130px)]" aria-label="Testimonials">
      <div className="gutter">
        <div className="mono mb-12 flex items-center gap-4 text-dim">
          <span className="text-mint">§ 05</span>
          <span className="h-px flex-1 bg-[var(--line-strong)]" />
          <span className="crt-soft">Transmissions</span>
        </div>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display crt text-[clamp(44px,7vw,128px)]">In their words.</h2>
          <div className="text-right">
            <p className="mono text-[11px] text-dim">
              {shown.length} messages · {countries} countries · hover to pause
            </p>
            {placeholders && <p className="mono mt-2 inline-block border border-pink/60 px-2 py-1 text-[10px] text-pink">Preview · placeholder quotes, not shown on the live site</p>}
          </div>
        </div>

        {/* Story headers */}
        <ol className="mb-6 hidden grid-cols-4 gap-6 lg:grid">
          {STAGES.map((s, i) => (
            <li key={s.key} className="relative flex items-baseline gap-3 border-b border-[var(--line-strong)] pb-3">
              <span className="mono text-[11px] text-mint">{s.n}</span>
              <span>
                <span className="display block text-[18px] text-fg">{s.t}</span>
                <span className="mono mt-1 block text-[10px] normal-case tracking-[0.02em] text-faint">{s.sub}</span>
              </span>
              {i < STAGES.length - 1 && <span className="absolute -right-5 top-1 text-[18px] text-mint" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>

        {/* Desktop: four story columns */}
        <div className="hidden h-[min(80vh,820px)] grid-cols-4 gap-6 lg:grid">
          {STAGES.map((s, i) => {
            const list = by(s.key);
            return <Column key={s.key} list={list} reverse={i % 2 === 1} seconds={pace(list.length)} />;
          })}
        </div>

        {/* Tablets: two columns, same order */}
        <div className="hidden h-[78vh] grid-cols-2 gap-4 sm:grid lg:hidden">
          {merged.map((list, i) => (
            <Column key={i} list={list} reverse={i === 1} seconds={pace(list.length)} />
          ))}
        </div>

        {/* Phones: one column with the whole story */}
        <div className="h-[78vh] sm:hidden">
          <Column list={shown} reverse={false} seconds={pace(shown.length) * 0.8} />
        </div>
      </div>
    </section>
  );
}
