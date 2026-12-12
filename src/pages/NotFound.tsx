import { HalftoneStar } from '../components/Ornaments';
import { Pill } from '../components/primitives';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.');
  return (
    <section className="grid-screen gutter relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-[120px]">
      <div className="vignette absolute inset-0" aria-hidden="true" />
      <div className="scanlines absolute inset-0 opacity-50" aria-hidden="true" />
      <HalftoneStar className="pointer-events-none absolute -right-20 top-20 h-[380px] w-[380px] text-[#1a2023]" rotate={12} />
      <div className="relative">
        <div className="mono text-[11px] text-mint">Error 404 · file not found</div>
        <h1 className="display crt flicker mt-8 text-[clamp(56px,12vw,220px)]">No signal.</h1>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[480px] text-[17px] leading-relaxed text-dim">The link is broken or the page has moved.</p>
          <Pill href="/" variant="ink">
            Return home
          </Pill>
        </div>
      </div>
    </section>
  );
}
