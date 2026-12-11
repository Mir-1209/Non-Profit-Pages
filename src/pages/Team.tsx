import { FilmStrip } from '../components/Photos';
import { Accent, PageHero } from '../components/PageHero';
import { Figure, Pill, Rise, Section } from '../components/primitives';
import { team } from '../config/content';
import { photo } from '../config/gallery';
import { applyHref } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const AVATAR_BG = [
  'bg-[linear-gradient(135deg,#8fdcff,#1f8cf0)]',
  'bg-[linear-gradient(135deg,#ffc2ec,#e8249f)]',
  'bg-[linear-gradient(135deg,#d9ff9a,#3fc13f)]',
  'bg-[linear-gradient(135deg,#e2d6ff,#7d5cff)]',
  'bg-[linear-gradient(135deg,#fff3a6,#f0b400)]',
];

export default function Team() {
  usePageMeta('Team', 'The youth leadership team of Global Capital League, led by founder Mirzo Abdulloev.');
  const group = photo('selfie.webp');
  const meeting = photo('team-meeting.webp');
  const table = photo('roundtable.webp');
  const present = photo('presentation.webp');

  return (
    <>
      <PageHero
        n="05"
        label="Team"
        title={
          <>
            Young people, <Accent>running an institution.</Accent>
          </>
        }
        intro="Five people lead GCL's strategy, operations, technology, curriculum and chapters. Many more teach and research alongside them."
      />

      <Section n="05.1" title="Leadership" className="py-[clamp(60px,8vw,110px)]">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Rise key={m.name} delay={(i % 3) * 0.06} className="h-full">
              <li className="win flex h-full flex-col">
                <div className="win-title flex items-center justify-between px-2.5 py-1.5">
                  <span className="pixel truncate text-[13px] normal-case">{m.name} — Profile</span>
                  <span className="flex items-center gap-1.5 text-[12px]">
                    <span className="h-2.5 w-2.5 rounded-full border border-white bg-[#3fc13f]" aria-hidden="true" />
                    <span className="pixel normal-case">Online</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col bg-white p-5 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className={`grid h-[84px] w-[84px] shrink-0 place-items-center rounded-[10px] border-2 border-ink shadow-[3px_3px_0_#0a1633] ${AVATAR_BG[i % AVATAR_BG.length]}`}>
                      <span className="display text-[34px] text-white [text-shadow:2px_2px_0_#0a1633]">{m.initials}</span>
                    </div>
                    <div>
                      <span className="holo pixel inline-block rounded-full px-2.5 py-0.5 text-[12px] normal-case">{m.role}</span>
                      <div className="mt-2 text-[clamp(22px,2vw,28px)] font-[800] leading-tight tracking-[-0.02em]">{m.name}</div>
                    </div>
                  </div>
                  <p className="mt-5 text-[15.5px] leading-relaxed text-ink/80">{m.bio}</p>
                </div>
              </li>
            </Rise>
          ))}
          <li className="win flex flex-col">
            <div className="win-title px-2.5 py-1.5">
              <span className="pixel text-[13px] normal-case">You? — New profile</span>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-6 bg-ink p-6 text-paper">
              <p className="text-[19px] leading-snug">Educators, researchers, chapter leads and volunteers make up the rest of GCL. There is room for you.</p>
              <Pill href={applyHref} variant="signal">
                Join the team
              </Pill>
            </div>
          </li>
        </ul>
      </Section>

      <Section n="05.2" title="At work" className="pb-[clamp(70px,9vw,120px)] pt-4">
        <div className="grid gap-5 md:grid-cols-3">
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
      <FilmStrip />
    </>
  );
}
