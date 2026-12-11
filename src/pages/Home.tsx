import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { DeskIcon, type IconName } from '../components/Icons';
import { Accent } from '../components/PageHero';
import { PartnerSlider } from '../components/Partners';
import { PhotoExplorer, PhotoStories, PhotoWindow, PolaroidWall, useViewer } from '../components/Photos';
import { Counter, EASE, Pill, Rise, Section, Sparkle, Strike, Window } from '../components/primitives';
import { influences } from '../config/content';
import { photo, photos } from '../config/gallery';
import { applyHref, donateHref, mailto, site, yearsActive } from '../config/site';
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

const CLOUDS = [
  { top: '14%', scale: 1, speed: 110, delay: -20 },
  { top: '36%', scale: 0.6, speed: 80, delay: -55 },
  { top: '6%', scale: 0.75, speed: 140, delay: -95 },
  { top: '52%', scale: 0.5, speed: 95, delay: -10 },
];

/* ═══ 1 · Hero ═══════════════════════════════════════════════════════ */
function Hero() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const shown = [photo('uniform-lesson.webp'), photo('young-learners.webp'), photo('international-session.webp'), photo('secondary-class.webp')];
  const { openAt, viewer } = useViewer(shown);
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: d },
  });

  return (
    <section className="sky relative overflow-hidden pt-[60px]">
      {/* Wallpaper: clouds, bubbles, sparkles, a hill */}
      {CLOUDS.map((c, i) => (
        <span
          key={i}
          className="cloud"
          style={{ top: c.top, scale: String(c.scale), ['--cloud-speed' as string]: `${c.speed}s`, ['--cloud-delay' as string]: `${c.delay}s` }}
          aria-hidden="true"
        />
      ))}
      <span className="orb left-[44%] top-[16%] h-16 w-16" aria-hidden="true" />
      <span className="orb left-[3%] top-[62%] h-10 w-10 [animation-delay:-2s]" aria-hidden="true" />
      <span className="orb right-[4%] top-[8%] h-12 w-12 [animation-delay:-4s]" aria-hidden="true" />
      {[
        [8, 12, 0, 'h-7 w-7 text-white'],
        [52, 70, 1.2, 'h-6 w-6 text-pink'],
        [93, 46, 1.8, 'h-8 w-8 text-white'],
        [30, 86, 0.3, 'h-5 w-5 text-lime'],
      ].map(([l, t, d, c], i) => (
        <span key={i} className="pointer-events-none absolute" style={{ left: `${l}%`, top: `${t}%` }}>
          <Sparkle delay={d as number} className={c as string} />
        </span>
      ))}
      <div className="hill" aria-hidden="true" />

      <div className="gutter relative grid gap-10 pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-12 lg:pt-14">
        {/* Message */}
        <div>
          <motion.div {...fade(0.05)} className="flex flex-wrap gap-2">
            <span className="holo pixel rounded-full px-3 py-1 text-[13px] normal-case shadow-[2px_2px_0_#0a1633]">★ Est. {site.founded} · {yearsActive} years</span>
            <span className="pixel rounded-full border-2 border-ink bg-white px-3 py-1 text-[13px] normal-case">{site.positioning.replace(/\.$/, '')}</span>
          </motion.div>
          <motion.h1 {...fade(0.15)} className="display mt-8 text-[clamp(52px,7vw,124px)] leading-[0.92]">
            <span className="chrome-text block">Money is</span>
            <span className="block">
              <Strike wrong="math." right="a behavior." delay={1.4} />
            </span>
            <span className="chrome-text block">We teach it.</span>
          </motion.h1>
          <motion.p {...fade(0.3)} className="mt-8 max-w-[540px] text-[clamp(18px,1.5vw,21px)] font-[500] leading-[1.5]">
            Free financial education for young people, taught by young people. We teach how money works <em>and</em> why people decide the way they do.
          </motion.p>
          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap gap-3">
            <Pill href="#stories" variant="ink">
              See our classrooms
            </Pill>
            <Pill href={donateHref} variant="signal">
              Donate
            </Pill>
            <Pill href="/chapters#start" variant="paper">
              Start a chapter
            </Pill>
          </motion.div>

          {/* LCD impact counter — the only place the headline numbers live on this page */}
          <motion.dl {...fade(0.5)} className="mt-10 grid max-w-[620px] grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { v: <Counter value={2400} suffix="+" />, l: 'young people taught' },
              { v: <Counter value={14} suffix="+" />, l: 'countries' },
              { v: '1st', l: 'Economics Olympiad in Tajikistan' },
              { v: '$0', l: 'cost to students' },
            ].map((s) => (
              <div key={s.l} className="win-body-silver rounded-[8px] border-2 border-ink p-2 shadow-[3px_3px_0_#0a1633]">
                <dd className="lcd px-2 py-1 text-[clamp(22px,2.2vw,30px)] leading-tight">{s.v}</dd>
                <dt className="mt-1.5 px-0.5 text-[12.5px] font-[700] leading-tight">{s.l}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Draggable photo desktop */}
        <div ref={stage} className="relative h-[440px] sm:h-[560px] lg:h-[620px]">
          <PhotoWindow photo={shown[0]} constraints={stage} rotate={-3} delay={0.3} onOpen={() => openAt(0)} className="left-0 top-0 w-[64%]" />
          <PhotoWindow photo={shown[1]} constraints={stage} rotate={2.5} delay={0.45} onOpen={() => openAt(1)} className="right-0 top-[18%] w-[56%]" />
          <PhotoWindow photo={shown[2]} constraints={stage} rotate={-1.5} delay={0.6} onOpen={() => openAt(2)} className="bottom-[12%] left-[4%] w-[56%]" />
          <PhotoWindow photo={shown[3]} constraints={stage} rotate={3} delay={0.75} onOpen={() => openAt(3)} className="bottom-0 right-[1%] w-[50%]" />
          <motion.span
            {...fade(1)}
            className="holo pixel absolute -top-2 right-[8%] z-10 grid h-[78px] w-[78px] rotate-12 place-items-center rounded-full text-center text-[13px] normal-case leading-tight shadow-[3px_3px_0_#0a1633]"
          >
            real
            <br />
            photos!
          </motion.span>
          <motion.div {...fade(1.1)} className="pixel absolute -bottom-3 left-0 z-10 rounded-full border-2 border-ink bg-white px-3 py-1 text-[12px] normal-case">
            ✋ drag the photos · click to enlarge
          </motion.div>
        </div>
      </div>

      {/* Credibility strip, sitting on the hill */}
      <motion.div {...fade(0.9)} className="gutter relative pb-12 pt-14">
        <PartnerSlider />
      </motion.div>
      {viewer}
    </section>
  );
}

/* ═══ 2 · Stories ════════════════════════════════════════════════════ */
function Stories() {
  return (
    <section id="stories" className="grid-paper gutter py-[clamp(70px,9vw,130px)]">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h2 className="display text-[clamp(44px,6.2vw,108px)]">
          What a GCL lesson <Accent>looks like.</Accent>
        </h2>
        <p className="max-w-[460px] text-[18px] leading-relaxed text-ink/80 lg:justify-self-end">
          No stock photos. Every picture here is one of our sessions, and every caption says what is happening in it.
        </p>
      </div>
      <div className="mt-10">
        <PhotoStories />
      </div>

      {/* Media player row */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          { src: reelGroup, poster: reelGroupPoster, t: 'end_of_session.wmv', l: 'Students celebrating at the end of a session' },
          { src: reelClassroom, poster: reelClassroomPoster, t: 'live_workshop.wmv', l: 'A GCL workshop in progress' },
          { src: reelKid, poster: reelKidPoster, t: 'young_learner.wmv', l: 'A young student following a session' },
        ].map((v, i) => (
          <Rise key={v.t} delay={i * 0.08} className="min-w-0">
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
    <Section n="01" title="Why we teach behavior" className="py-[clamp(70px,9vw,130px)]">
      <div className="display flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(56px,9vw,170px)]">
        <span>Knowing</span>
        <span className="serif text-pink">≠</span>
        <span>doing.</span>
      </div>
      <p className="mt-8 max-w-[720px] text-[clamp(19px,1.7vw,24px)] font-[500] leading-[1.45]">
        You can know exactly how interest works and still borrow badly. So we teach the facts <strong>and</strong> the habits, biases and pressures around them.
      </p>
      <Rise className="mt-10">
        <Window title="decision.txt — Notepad" bodyClassName="bg-white p-5 sm:p-6">
          <div className="pixel text-[13px] normal-case text-mute">// what actually drives a money decision</div>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-[clamp(19px,2vw,30px)] font-[700] leading-tight">
            <span>Decision</span>
            <span className="text-pen">=</span>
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
    </Section>
  );
}

/* ═══ 5 · What we do ═════════════════════════════════════════════════ */
const PROGRAMS: { href: string; icon: IconName; t: string; d: string; img: string; badge?: string }[] = [
  { href: '/about#reach', icon: 'heart', t: 'Free lessons', d: 'Classes in schools and communities, including remote regions. Students never pay.', img: 'school-kids-3.webp' },
  { href: '/research', icon: 'doc', t: 'Research', d: 'We study the biases and habits behind money choices, then teach with what we find.', img: 'whiteboard-lesson.webp' },
  { href: '/olympiad', icon: 'trophy', t: 'Economics Olympiad', d: "We organized Tajikistan's first. Next: countries that still have none.", img: 'school-panorama-1.webp', badge: 'Achievement unlocked' },
  { href: '/chapters', icon: 'globe', t: 'Chapters', d: 'Students open GCL chapters in their own cities. Ten attendees is enough to start.', img: 'trio.webp' },
];

function Programs() {
  return (
    <Section n="02" title="What we do" className="sky py-[clamp(70px,9vw,130px)]">
      <h2 className="display text-[clamp(42px,5.6vw,96px)]">
        Four programs. <Accent>One goal.</Accent>
      </h2>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {PROGRAMS.map((p, i) => (
          <Rise key={p.t} delay={i * 0.06} className="h-full">
            <li className="h-full">
              <Link href={p.href} className="win group flex h-full flex-col transition-transform hover:-translate-y-1.5">
                <div className="win-title flex items-center gap-2 px-2.5 py-1.5">
                  <DeskIcon name={p.icon} className="h-5 w-5" />
                  <span className="pixel truncate text-[13px] normal-case">C:\GCL\{p.t}</span>
                </div>
                <div className="relative overflow-hidden">
                  <img src={photo(p.img).src} alt={photo(p.img).alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {p.badge && (
                    <span className="holo pixel absolute bottom-2 left-2 rounded-full px-2.5 py-0.5 text-[12px] normal-case shadow-[2px_2px_0_#0a1633]">🏆 {p.badge}</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[24px] font-[800] leading-tight tracking-[-0.02em]">{p.t}</span>
                  <span className="mt-2 flex-1 text-[15px] leading-snug text-ink/75">{p.d}</span>
                  <span className="btn-aqua mt-5 self-start rounded-full px-4 py-1.5 text-[13px] font-[700]">Open ▶</span>
                </div>
              </Link>
            </li>
          </Rise>
        ))}
      </ul>
    </Section>
  );
}

/* ═══ 6 · Youth-led ══════════════════════════════════════════════════ */
function Youth() {
  return (
    <Section n="03" title="Youth-led" className="py-[clamp(70px,9vw,130px)]">
      <div>
        <h2 className="display text-[clamp(40px,6.4vw,112px)] leading-[1.02]">
          Young people are <Strike wrong="beneficiaries." right="leaders." />
        </h2>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-[460px] text-[18px] leading-relaxed text-ink/80">
            Our leadership team is young. So are the people who teach, research, write the curriculum and run the chapters.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Pill href="/team" variant="ink">
              Meet the team
            </Pill>
            <Pill href={applyHref} variant="paper">
              Volunteer
            </Pill>
          </div>
        </div>
      </div>
      <PolaroidWall
        className="mt-14"
        list={[photo('trio.webp'), photo('session-wide.webp'), photo('strategy-table.webp'), photo('team-meeting.webp'), photo('small-group.webp'), photo('school-panorama-2.webp')]}
      />
    </Section>
  );
}

/* ═══ 7 · Album ══════════════════════════════════════════════════════ */
function Album() {
  return (
    <section className="grid-paper gutter py-[clamp(70px,9vw,130px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-[clamp(40px,5.2vw,88px)]">
          The full album. <span className="serif text-pink">{photos.length} photos</span> <span className="text-[0.5em] text-mute">and counting</span>
        </h2>
      </div>
      <PhotoExplorer />
    </section>
  );
}

/* ═══ 8 · Next step ══════════════════════════════════════════════════ */
function NextStep() {
  const options = [
    { t: 'Donate', d: 'Keep lessons free', href: donateHref, icon: 'heart' as IconName },
    { t: 'Volunteer', d: 'Teach, research or build', href: applyHref, icon: 'people' as IconName },
    { t: 'Partner', d: 'For institutions', href: mailto('Partnership with Global Capital League'), icon: 'chart' as IconName },
    { t: 'Start a chapter', d: 'Bring GCL to your city', href: '/chapters#start', icon: 'globe' as IconName },
  ];
  return (
    <section className="sky gutter relative overflow-hidden py-[clamp(70px,9vw,130px)]">
      <span className="orb left-[6%] top-[18%] h-14 w-14" aria-hidden="true" />
      <span className="orb right-[8%] top-[60%] h-10 w-10 [animation-delay:-3s]" aria-hidden="true" />
      <Window title="New Connection Wizard" className="relative mx-auto max-w-[1000px]" bodyClassName="win-body-silver p-6 sm:p-10">
        <div className="pixel text-[13px] normal-case text-pen">Step 1 of 1</div>
        <h2 className="display mt-2 text-[clamp(38px,4.6vw,72px)]">How would you like to help?</h2>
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
      <Album />
      <NextStep />
    </>
  );
}

export default Home;
