import { Pill, Strike } from '../components/primitives';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.');
  return (
    <section className="gutter grid-paper flex min-h-[100svh] flex-col justify-center pb-16 pt-[120px]">
      <div className="mono rule-strong mb-16 border-y py-2.5 text-pen">§ 404 — Erratum</div>
      <h1 className="display text-[clamp(56px,10vw,180px)] leading-[1.05]">
        This page <Strike wrong="exists." right="doesn't exist." />
      </h1>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <p className="max-w-[560px] text-[19px] leading-relaxed text-mute">
          The link may be old or mistyped. Every corrected record has a few of these.
        </p>
        <Pill href="/" variant="ink">Back to the beginning</Pill>
      </div>
    </section>
  );
}
