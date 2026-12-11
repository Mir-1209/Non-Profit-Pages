import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { DeskIcon, type IconName } from '../components/Icons';
import { Accent } from '../components/PageHero';
import { PartnerSlider } from '../components/Partners';
import { PhotoStories, useViewer } from '../components/Photos';
import { Counter, EASE, Pill, Rise, Section, Sparkle, Strike, Window } from '../components/primitives';
import { influences } from '../config/content';
import { photo } from '../config/gallery';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import reelGroup from '../assets/media/reel-group.mp4';
import reelGroupPoster from '../assets/media/reel-group-poster.webp';
import reelClassroom from '../assets/media/reel-classroom.mp4';
import reelClassroomPoster from '../assets/media/reel-classroom-poster.webp';
import reelKid from '../assets/media/reel-kid.mp4';
import reelKidPoster from '../assets/media/reel-kid-poster.webp';

/* ─── Autoplaying, muted, inline video (never steals focus or audio) ─── */
export function Reel({ src, poster, className = '', label }: { src: string; poster: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => undefined);
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />;
}

/** A running camcorder timecode for the hero overlay. */
function useTimecode() {
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setT((x) => x + 1), 1000);
    return () => window.clearInterval(id);
  }, [reduce]);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
}

/* ═══ 1 · Hero: the end-of-session celebration, playing behind the message ═══ */
function Hero() {
  const reduce = useReducedMotion();
  const timecode = useTimecode();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: d },
  });

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#cfe6ff] pt-[60px]">
      {/* Background footage, a little transparent */}
      <Reel src={reelGroup} poster={reelGroupPoster} label="Students celebrating at the end of a GCL session" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 -z-10 bg-[rgba(225,238,255,0.8)] lg:hidden" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(225,238,255,0.95)_0%,rgba(225,238,255,0.8)_40%,rgba(225,238,255,0.15)_78%,rgba(225,238,255,0)_100%)] lg:block"
        aria-hidden="true"
      />
      <div className="scanlines absolute inset-0 -z-10" aria-hidden="true" />
      <span className="orb left-[46%] top-[18%] h-14 w-14" aria-hidden="true" />
      <span className="orb right-[6%] top-[70%] h-10 w-10 [animation-delay:-3s]" aria-hidden="true" />
      {[
        [6, 16, 0, 'h-6 w-6 text-white'],
        [58, 64, 1.2, 'h-5 w-5 text-pink'],
        [36, 88, 0.4, 'h-4 w-4 text-lime'],
      ].map(([l, t, d, c], i) => (
        <span key={i} className="pointer-events-none absolute" style={{ left: `${l}%`, top: `${t}%` }}>
          <Sparkle delay={d as number} className={c as string} />
        </span>
      ))}

      {/* Camcorder viewfinder over the right half */}
      <div className="viewfinder pointer-events-none absolute bottom-[150px] right-[var(--gutter)] top-[96px] hidden w-[40%] lg:block" aria-hidden="true">
        <span className="vf-b" />
        <div className="hud absolute left-5 top-4 flex items-center gap-2 text-[15px]">
          <span className="blink h-3 w-3 rounded-full bg-[#ff3b3b]" /> REC
        </div>
        <div className="hud absolute right-5 top-4 text-[15px]">▶ PLAY · SP</div>
        <div className="hud absolute bottom-4 left-5 text-[13px]">end_of_session.wmv</div>
        <div className="hud absolute bottom-4 right-5 text-[15px] tabular-nums">{timecode}</div>
      </div>

      <div className="gutter relative grid flex-1 items-end gap-10 pb-10 pt-12 lg:grid-cols-[1.3fr_0.7fr] lg:pt-16">
        <div>
          <motion.p {...fade(0.05)} className="pixel flex items-center gap-2 text-[14px] normal-case text-pen">
            <Sparkle className="h-4 w-4 text-pink" /> {site.name} · since {site.founded}
          </motion.p>
          <motion.h1 {...fade(0.15)} className="display mt-6 text-[clamp(56px,8.2vw,150px)] leading-[0.9]">
            <span className="chrome-text block">Money is</span>
            <span className="block">
              <Strike wrong="math." right="a behavior." delay={1.4} />
            </span>
            <span className="chrome-text block">We teach it.</span>
          </motion.h1>
          <motion.p {...fade(0.3)} className="mt-8 max-w-[560px] text-[clamp(18px,1.5vw,21px)] font-[500] leading-[1.5]">
            Free money lessons for school and university students in 14+ countries, taught by young people and built on our research into how people spend, save and borrow.
          </motion.p>
          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap gap-3">
            <Pill href="#stories" variant="ink">
              Inside our classes
            </Pill>
            <Pill href={donateHref} variant="signal">
              Donate
            </Pill>
            <Pill href="/chapters#start" variant="paper">
              Start a chapter
            </Pill>
          </motion.div>
        </div>

        {/* Impact readout */}
        <motion.div {...fade(0.55)} className="lg:mb-6 lg:rotate-[1.5deg]">
          <Window title="impact.exe" className="max-w-[420px] lg:ml-auto" bodyClassName="win-body-silver p-3">
            <dl className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {[
                { v: <Counter value={2400} suffix="+" />, l: 'students taught' },
                { v: <Counter value={14} suffix="+" />, l: 'countries' },
                { v: '1st', l: 'economics olympiad in Tajikistan' },
                { v: '$0', l: 'paid by any student' },
              ].map((s) => (
                <div key={s.l} className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-3">
                  <dd className="lcd shrink-0 px-2.5 py-1 text-[clamp(22px,2vw,30px)] leading-tight lg:w-[128px]">{s.v}</dd>
                  <dt className="text-[13.5px] font-[700] leading-tight">{s.l}</dt>
                </div>
              ))}
            </dl>
          </Window>
        </motion.div>
      </div>

      <motion.div {...fade(0.8)} className="gutter relative pb-10">
        <PartnerSlider />
      </motion.div>
    </section>
  );
}

/* ═══ 2 · Stories ════════════════════════════════════════════════════ */
function Stories() {
  return (
    <section id="stories" className="grid-paper gutter py-[clamp(70px,9vw,130px)]">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h2 className="display text-[clamp(44px,6.2vw,108px)]">
          Inside our <Accent>classes.</Accent>
        </h2>
        <p className="max-w-[440px] text-[18px] leading-relaxed text-ink/80 lg:justify-self-end">Photos from our sessions, each with a note on what was happening.</p>
      </div>
      <div className="holo-frame mt-12">
        <PhotoStories />
      </div>

      {/* Two clips, staggered */}
      <div className="mx-auto mt-20 grid max-w-[980px] gap-6 sm:grid-cols-2">
        {[
          { src: reelClassroom, poster: reelClassroomPoster, t: 'live_workshop.wmv', l: 'A GCL workshop in progress', cls: 'sm:-rotate-2' },
          { src: reelKid, poster: reelKidPoster, t: 'young_learner.wmv', l: 'A young student following a session', cls: 'sm:mt-24 sm:rotate-2' },
        ].map((v, i) => (
          <Rise key={v.t} delay={i * 0.1} className={`min-w-0 ${v.cls}`}>
            <Window title={`${v.t} — GCL Player`} bodyClassName="bg-black">
              <div className="aspect-[4/5]">
                <Reel src={v.src} poster={v.poster} label={v.l} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center gap-3 bg-[linear-gradient(180deg,#3a3f52,#14182a)] px-3 py-2.5 text-white">
                <span className="cd h-9 w-9 shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <div className="lcd truncate px-2 py-0.5 text-[12px]">♪ {v.l}</div>
                  <div className="mt-1.5 flex items-end gap-[3px]" aria-hidden="true">
                    {[5, 9, 6, 11, 7, 10, 4, 8, 12, 6, 9, 5, 7, 10].map((h, k) => (
                      <span key={k} className="w-[5px] rounded-[1px] bg-lime/80" style={{ height: `${h}px` }} />
                    ))}
                  </div>
                </div>
              </div>
            </Window>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/* ═══ 3 · Why behavior ═══════════════════════════════════════════════ */
function Problem() {
  return (
    <Section n="01" title="Why behavior" className="py-[clamp(70px,9vw,130px)]">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="display text-[clamp(72px,11vw,200px)] leading-[0.82]">
          <span className="block">Knowing</span>
          <span className="serif block -rotate-6 pl-[0.4em] text-pink">≠</span>
          <span className="block pl-[0.6em]">doing.</span>
        </div>
        <div>
          <p className="max-w-[560px] text-[clamp(19px,1.7vw,24px)] font-[500] leading-[1.45]">
            Plenty of people know how interest works and still take on debt they can&apos;t afford. So our lessons cover the habits and pressures behind money decisions as well as the facts.
          </p>
          <Rise className="mt-8">
            <Window title="decision.txt — Notepad" bodyClassName="bg-white p-5 sm:p-6">
              <div className="pixel text-[13px] normal-case text-mute">// what goes into a money decision</div>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-[clamp(18px,1.7vw,26px)] font-[700] leading-tight">
                <span>knowledge</span>
                {influences.map((f) => (
                  <span key={f} className="flex items-baseline gap-3">
                    <span className="text-pen">+</span>
                    <span>{f.toLowerCase()}</span>
                  </span>
                ))}
                <span className="blink text-pen">▌</span>
              </div>
            </Window>
          </Rise>
        </div>
      </div>
    </Section>
  );
}

/* ═══ 5 · What we run (bento) ════════════════════════════════════════ */
const PROGRAMS: { href: string; icon: IconName; t: string; d: string; img: string; cls: string }[] = [
  { href: '/olympiad', icon: 'trophy', t: 'Economics Olympiad', d: "We organized Tajikistan's first. Now we want to help start more.", img: 'school-panorama-1.webp', cls: 'lg:col-span-2 lg:row-span-2' },
  { href: '/about#reach', icon: 'heart', t: 'Free lessons', d: 'Classes in schools and communities, including remote regions. Students pay nothing.', img: 'school-kids-3.webp', cls: 'lg:col-span-2' },
  { href: '/research', icon: 'doc', t: 'Research', d: 'Why people make the money choices they do. The findings go into our lessons.', img: 'presentation.webp', cls: '' },
  { href: '/chapters', icon: 'globe', t: 'Chapters', d: 'Student-run GCL groups. Ten people at a first event is enough to start one.', img: 'trio.webp', cls: '' },
];

function Programs() {
  return (
    <Section n="02" title="What we run" className="sky py-[clamp(70px,9vw,130px)]">
      <h2 className="display text-[clamp(42px,5.6vw,96px)]">
        Four programs, <Accent>one mission.</Accent>
      </h2>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-4">
        {PROGRAMS.map((p, i) => {
          const img = photo(p.img);
          return (
            <Rise key={p.t} delay={i * 0.06} className={`h-full ${p.cls}`}>
              <li className="h-full">
                <Link href={p.href} className="win group flex h-full flex-col transition-transform hover:-translate-y-1.5">
                  <div className="win-title flex items-center gap-2 px-2.5 py-1.5">
                    <DeskIcon name={p.icon} className="h-5 w-5" />
                    <span className="pixel truncate text-[13px] normal-case">C:\GCL\{p.t}</span>
                  </div>
                  <div className="relative min-h-[280px] flex-1 overflow-hidden">
                    <img src={img.src} alt={img.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(10,22,51,0.88)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className={`block font-[800] leading-tight tracking-[-0.02em] ${i === 0 ? 'text-[clamp(30px,3vw,48px)]' : 'text-[24px]'}`}>{p.t}</span>
                      <span className="mt-1.5 block max-w-[460px] text-[15px] leading-snug text-white/85">{p.d}</span>
                      <span className="pixel mt-3 inline-block text-[13px] normal-case text-lime">Open ▶</span>
                    </div>
                  </div>
                </Link>
              </li>
            </Rise>
          );
        })}
      </ul>
    </Section>
  );
}

/* ═══ 6 · Youth-led (broken-grid collage) ════════════════════════════ */
const COLLAGE = [
  { file: 'strategy-table.webp', cls: 'lg:col-span-5 lg:-rotate-2', ratio: 'aspect-[16/10]' },
  { file: 'team-meeting.webp', cls: 'lg:col-span-4 lg:mt-20 lg:rotate-2', ratio: 'aspect-[16/10]' },
  { file: 'small-group.webp', cls: 'col-span-2 sm:col-span-1 lg:col-span-3 lg:row-span-2 lg:-rotate-1', ratio: 'aspect-[3/4]' },
  { file: 'session-wide.webp', cls: 'lg:col-span-4 lg:col-start-2 lg:-mt-6 lg:rotate-1', ratio: 'aspect-[4/3]' },
  { file: 'laptop-student.webp', cls: 'lg:col-span-4 lg:mt-10 lg:-rotate-2', ratio: 'aspect-[4/3]' },
];

function Youth() {
  const list = COLLAGE.map((c) => photo(c.file));
  const { openAt, viewer } = useViewer(list);
  return (
    <Section n="03" title="Youth-led" className="py-[clamp(70px,9vw,130px)]">
      <h2 className="display text-[clamp(40px,6.4vw,112px)] leading-[1.02]">
        Young people are
        <br />
        <Strike wrong="beneficiaries." right="leaders." />
      </h2>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[520px] text-[18px] leading-relaxed text-ink/80">
          GCL&apos;s leadership team is made up of young people. Students teach the classes, write the curriculum and run the chapters.
        </p>
        <div className="flex flex-wrap gap-3">
          <Pill href="/team" variant="ink">
            Meet the team
          </Pill>
          <Pill href={applyHref} variant="paper">
            Volunteer
          </Pill>
        </div>
      </div>
      <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12">
        {COLLAGE.map((c, i) => (
          <motion.li
            key={c.file}
            className={c.cls}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.08 }}
          >
            <button type="button" onClick={() => openAt(i)} className="polaroid block w-full text-left" aria-label={`Open photo: ${list[i].caption}`}>
              <img src={list[i].src} alt={list[i].alt} loading="lazy" className={`w-full object-cover ${c.ratio}`} />
              <span className="pixel mt-2 block truncate text-center text-[14px] normal-case text-ink">{list[i].caption}</span>
            </button>
          </motion.li>
        ))}
      </ul>
      {viewer}
    </Section>
  );
}

/* ═══ 7 · Next step ══════════════════════════════════════════════════ */
function NextStep() {
  const options = [
    { t: 'Donate', d: 'Keeps lessons free', href: donateHref, icon: 'heart' as IconName },
    { t: 'Volunteer', d: 'Teach, research or build', href: applyHref, icon: 'people' as IconName },
    { t: 'Partner', d: 'For institutions', href: mailto('Partnership with Global Capital League'), icon: 'chart' as IconName },
    { t: 'Start a chapter', d: 'In your school or city', href: '/chapters#start', icon: 'globe' as IconName },
  ];
  return (
    <section className="sky gutter relative overflow-hidden py-[clamp(70px,9vw,130px)]">
      <span className="orb left-[6%] top-[18%] h-14 w-14" aria-hidden="true" />
      <span className="orb right-[8%] top-[60%] h-10 w-10 [animation-delay:-3s]" aria-hidden="true" />
      <Window title="New Connection Wizard" className="relative mx-auto max-w-[1000px]" bodyClassName="win-body-silver p-6 sm:p-10">
        <h2 className="display text-[clamp(38px,4.6vw,72px)]">How would you like to help?</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {options.map((o) => {
            const cls = 'group flex items-center gap-4 rounded-[8px] border-2 border-ink/20 bg-white p-4 transition-colors hover:border-pen hover:bg-[#eef4ff]';
            const inner = (
              <>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink/40 bg-white group-hover:border-pen" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-pen opacity-0 group-hover:opacity-100" />
                </span>
                <DeskIcon name={o.icon} className="h-10 w-10 shrink-0" />
                <span>
                  <span className="block text-[20px] font-[800] leading-tight">{o.t}</span>
                  <span className="block text-[14px] text-mute">{o.d}</span>
                </span>
              </>
            );
            return (
              <li key={o.t}>
                {o.href.startsWith('/') ? (
                  <Link href={o.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <a href={o.href} className={cls}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-5">
          <span className="text-[14px] text-mute">
            Questions? <a className="link-u text-pen" href={mailto()}>{site.email}</a>
          </span>
          <Pill href="/get-involved" variant="ink">
            All the ways to help
          </Pill>
        </div>
      </Window>
    </section>
  );
}

export function Home() {
  usePageMeta('');
  return (
    <>
      <Hero />
      <Stories />
      <Problem />
      <Barriers />
      <Programs />
      <Youth />
      <NextStep />
    </>
  );
}

export default Home;
