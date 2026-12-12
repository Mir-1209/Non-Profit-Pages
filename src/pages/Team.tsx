import { HalftoneStar } from '../components/Ornaments';
import { FilmStrip } from '../components/Photos';
import { PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section } from '../components/primitives';
import { team } from '../config/content';
import { photo } from '../config/gallery';
import { applyHref } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Team() {
  usePageMeta('Team', 'The leadership of Global Capital League, led by founder Mirzo Abdulloev.');
  const group = photo('selfie.webp');
  const meeting = photo('team-meeting.webp');
  const table = photo('roundtable.webp');
  const present = photo('presentation.webp');

  return (
    <>
      <PageHero n="05" label="Leadership" title="Leadership." intro="GCL is run by young people. Five lead it; many more teach, research and run chapters." />

      <Section n="05.1" title="Directory" className="relative overflow-hidden py-[clamp(60px,8vw,110px)]">
        <HalftoneStar className="pointer-events-none absolute -right-24 top-20 h-[380px] w-[380px] text-[#161c1f]" rotate={12} />
        <ul className="relative grid gap-px bg-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Rise key={m.name} delay={(i % 3) * 0.06} className="h-full">
              <li className="flex h-full flex-col bg-void p-7">
                <div className="flex items-center justify-between">
                  <span className="mono text-[10.5px] text-mint">0{i + 1}</span>
                  <span className="lcd px-2.5 py-1 text-[18px] leading-none">{m.initials}</span>
                </div>
                <div className="display crt mt-10 text-[clamp(24px,2.2vw,32px)]">{m.name}</div>
                <div className="mono mt-3 text-[10.5px] text-dim">{m.role}</div>
                <p className="mt-5 text-[15px] leading-relaxed text-dim">{m.bio}</p>
              </li>
            </Rise>
          ))}
          <li className="flex flex-col justify-between gap-8 bg-panel p-7">
            <span className="mono text-[10.5px] text-faint">06 · Open</span>
            <p className="display-n text-[24px] text-fg">Educators, researchers and chapter leads.</p>
            <Pill href={applyHref} variant="ink">
              Join
            </Pill>
          </li>
        </ul>
      </Section>

      <Section n="05.2" title="In session" className="pb-[clamp(70px,9vw,120px)] pt-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Figure n={1} caption={meeting.caption} className="md:col-span-2">
            <img src={meeting.src} alt={meeting.alt} loading="lazy" className="aspect-[16/9] w-full object-cover" />
          </Figure>
          <Figure n={2} caption={table.caption}>
            <img src={table.src} alt={table.alt} loading="lazy" className="aspect-[16/9] w-full object-cover md:aspect-[8/9]" />
          </Figure>
          <Figure n={3} caption={group.caption}>
            <img src={group.src} alt={group.alt} loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-[8/7]" />
          </Figure>
          <Figure n={4} caption={present.caption} className="md:col-span-2">
            <img src={present.src} alt={present.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_40%] md:aspect-[16/7]" />
          </Figure>
        </div>
      </Section>
      <FilmStrip exclude={['selfie.webp', 'team-meeting.webp', 'roundtable.webp', 'presentation.webp']} />
    </>
  );
}
