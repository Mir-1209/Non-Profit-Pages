import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { DeskIcon, type IconName } from '../components/Icons';
import { Accent } from '../components/PageHero';
import { FilmStrip, PhotoExplorer, PhotoWindow, PolaroidWall, useViewer } from '../components/Photos';
import { Check, Counter, EASE, Fn, Footnotes, Marquee, Pill, Rise, ScrollInk, Section, Sparkle, Strike, Window } from '../components/primitives';
import { achievements, differentiators, influences, pillars, priorities, relationships, researchAreas, youthRoles } from '../config/content';
import { photo, photos } from '../config/gallery';
import { donateHref, facts, site, yearsActive } from '../config/site';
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

const DESKTOP: { href: string; label: string; icon: IconName }[] = [
  { href: '/about', label: 'About GCL', icon: 'folder' },
  { href: '/research', label: 'Research.doc', icon: 'doc' },
  { href: '/olympiad', label: 'Olympiad', icon: 'trophy' },
  { href: '/chapters', label: 'Chapters', icon: 'globe' },
  { href: '/team', label: 'Our Team', icon: 'people' },
  { href: '/press', label: 'Press Kit', icon: 'news' },
  { href: '/get-involved', label: 'Get Involved', icon: 'heart' },
];

/** The classic Find & Replace dialog, correcting the oldest idea about money. */
function FindReplace() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const find = 'math';
  const repl = 'a behavior';
  const [step, setStep] = useState(reduce ? find.length + repl.length + 2 : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = window.setInterval(() => setStep((s) => (s > find.length + repl.length + 2 ? s : s + 1)), 110);
    return () => window.clearInterval(t);
  }, [inView, reduce]);

  const f = find.slice(0, Math.min(step, find.length));
  const r = repl.slice(0, Math.max(0, step - find.length));
  const done = step > find.length + repl.length + 1;

  return (
    <div ref={ref}>
      <Window title="Find and Replace" className="w-full max-w-[420px]" bodyClassName="win-body-silver p-4 text-[14px]">
        <div className="grid grid-cols-[96px_1fr] items-center gap-2">
          <label className="text-ink/80">Find what:</label>
          <div className="pixel h-8 rounded-[3px] border-2 border-[#6b7ea8] bg-white px-2 pt-0.5 text-[16px] normal-case">
            {f}
            {!done && step <= find.length && <span className="animate-pulse">|</span>}
          </div>
          <label className="text-ink/80">Replace with:</label>
          <div className="pixel h-8 rounded-[3px] border-2 border-[#6b7ea8] bg-white px-2 pt-0.5 text-[16px] normal-case">
            {r}
            {!done && step > find.length && <span className="animate-pulse">|</span>}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className={`pixel text-[13px] normal-case ${done ? 'text-[#1d8a1d]' : 'text-ink/50'}`}>{done ? '✓ 1 replacement made' : 'Searching…'}</span>
          <span className={`rounded-full px-4 py-1.5 text-[13px] font-[700] ${done ? 'btn-chrome' : 'btn-aqua'}`}>Replace All</span>
        </div>
      </Window>
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const shown = [photo('speaker.webp'), photo('school-kids-3.webp'), photo('selfie.webp'), photo('trio.webp')];
  const { openAt, viewer } = useViewer(shown);
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: d },
  });

  return (
    <section className="sky relative overflow-hidden pb-14 pt-[84px]">
      {/* Wallpaper sparkles */}
      {[
        [3, 20, 0, 'h-7 w-7 text-white'],
        [46, 9, 0.6, 'h-5 w-5 text-white'],
        [58, 82, 1.2, 'h-6 w-6 text-pink'],
        [96, 40, 1.8, 'h-8 w-8 text-white'],
        [30, 92, 0.3, 'h-4 w-4 text-lime'],
      ].map(([l, t, d, c], i) => (
        <span key={i} className="pointer-events-none absolute" style={{ left: `${l}%`, top: `${t}%` }}>
          <Sparkle delay={d as number} className={c as string} />
        </span>
      ))}

      <div className="gutter relative grid gap-10 lg:grid-cols-[96px_1.1fr_1fr] lg:gap-8">
        {/* Desktop icons */}
        <nav aria-label="Desktop" className="hidden flex-col gap-3 pt-4 lg:flex">
          {DESKTOP.map((d, i) => (
            <motion.div key={d.href} {...fade(0.2 + i * 0.05)}>
              <Link href={d.href} className="group flex flex-col items-center gap-1 rounded-[4px] p-1.5 text-center hover:bg-white/40 focus-visible:bg-white/40">
                <DeskIcon name={d.icon} className="h-11 w-11 drop-shadow-[1px_2px_0_rgba(10,22,51,0.35)] transition-transform group-hover:scale-110" />
                <span className="text-[12px] font-[600] leading-tight text-ink [text-shadow:0_1px_0_#fff]">{d.label}</span>
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Headline */}
        <div className="pt-6">
          <motion.div {...fade(0.1)} className="flex flex-wrap gap-2">
            <span className="pixel rounded-full border-2 border-ink bg-lime px-3 py-1 text-[13px] normal-case">★ {site.positioning.replace(/\.$/, '')}</span>
            <span className="pixel rounded-full border-2 border-ink bg-white px-3 py-1 text-[13px] normal-case">est. {site.founded} · {yearsActive} years</span>
          </motion.div>
          <motion.h1 {...fade(0.2)} className="display mt-8 text-[clamp(54px,7vw,128px)] leading-[0.92]">
            <span className="chrome-text block">Money is</span>
            <span className="block">
              <Strike wrong="math." right="a behavior." delay={1.6} />
            </span>
            <span className="chrome-text block">We teach it.</span>
          </motion.h1>
          <motion.p {...fade(0.4)} className="mt-8 max-w-[560px] text-[clamp(17px,1.4vw,20px)] font-[500] leading-[1.5]">
            Free financial and economic education for young people — built on research into how people <em>really</em> make decisions about money. Youth-led, across {facts.countries.display} countries.
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-8 flex flex-wrap gap-3">
            <Pill href="/about" variant="ink">
              Read our story
            </Pill>
            <Pill href={donateHref} variant="signal">
              Support the mission
            </Pill>
          </motion.div>
          <motion.div {...fade(0.6)} className="mt-10">
            <FindReplace />
          </motion.div>
        </div>

        {/* Draggable photo desktop */}
        <div>
          <div ref={stage} className="relative h-[460px] sm:h-[560px] lg:h-[640px]">
            <PhotoWindow photo={shown[0]} constraints={stage} rotate={-3} delay={0.3} onOpen={() => openAt(0)} className="left-0 top-0 w-[62%]" />
            <PhotoWindow photo={shown[1]} constraints={stage} rotate={2.5} delay={0.45} onOpen={() => openAt(1)} className="right-0 top-[14%] w-[58%]" />
            <PhotoWindow photo={shown[2]} constraints={stage} rotate={-1.5} delay={0.6} onOpen={() => openAt(2)} className="bottom-[16%] left-[6%] w-[56%]" />
            <PhotoWindow photo={shown[3]} constraints={stage} rotate={3} delay={0.75} onOpen={() => openAt(3)} className="bottom-0 right-[2%] w-[48%]" />
            <motion.div {...fade(1)} className="pixel absolute -bottom-2 left-0 rounded-full border-2 border-ink bg-white px-3 py-1 text-[12px] normal-case">
              ✋ drag the photos around
            </motion.div>
          </div>

          {/* Impact counter */}
          <motion.div {...fade(0.8)} className="mt-10">
            <Window title="Impact.exe" bodyClassName="grid grid-cols-2 gap-px bg-ink/15">
              {[
                { v: <Counter value={facts.youth.value} suffix="+" />, l: 'young people educated' },
                { v: <Counter value={facts.countries.value} suffix="+" />, l: 'countries reached' },
                { v: '1st', l: 'Economics Olympiad in Tajikistan' },
                { v: '$0', l: 'cost to every student' },
              ].map((s) => (
                <div key={s.l} className="bg-white p-4">
                  <div className="pixel inline-block rounded-[3px] bg-ink px-2 py-0.5 text-[clamp(26px,2.8vw,40px)] normal-case leading-tight text-lime">{s.v}</div>
                  <div className="mt-2 text-[14px] font-[600] leading-snug">{s.l}</div>
                </div>
              ))}
            </Window>
          </motion.div>
        </div>
      </div>
      {viewer}
    </section>
  );
}

function ChromeMarquee() {
  const items = [`${facts.youth.display} young people educated`, `${facts.countries.display} countries`, "Tajikistan's first Economics Olympiad", '100% free', `${yearsActive} years of GCL`, 'youth-led', site.philosophy];
  return (
    <div className="border-y-2 border-ink bg-[linear-gradient(180deg,#ffffff,#d6dff0_50%,#aab8d2_51%,#eef2fa)] py-2.5">
      <Marquee speed={45}>
        {items.map((t) => (
          <span key={t} className="pixel flex items-center gap-4 pr-4 text-[16px] normal-case text-ink">
            {t} <Sparkle className="h-4 w-4 text-pink" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/** Impact, shown through the photos themselves. */
function ImpactPhotos() {
  return (
    <section className="grid-paper gutter py-[clamp(70px,9vw,130px)]">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <h2 className="display text-[clamp(44px,6.6vw,118px)]">
          <span className="aqua-text">{facts.youth.display}</span> young people.
          <br />
          <Accent>Here are some of them.</Accent>
        </h2>
        <p className="max-w-[520px] text-[18px] leading-relaxed text-ink/80 lg:justify-self-end">
          Every number on this site is a classroom, a workshop or a volunteer team. These are real GCL sessions — open any picture to see it full size.
        </p>
      </div>

      {/* Impact stickers */}
      <ul className="mt-10 flex flex-wrap gap-3">
        {[
          ['bg-lime', `${facts.youth.display} educated`],
          ['bg-white', `${facts.countries.display} countries`],
          ['bg-pink text-white', '1st Olympiad in Tajikistan'],
          ['bg-signal', '$0 for every student'],
          ['bg-lilac', `${photos.length}+ photos & counting`],
        ].map(([c, t], i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 16, delay: i * 0.06 }}
            className={`pixel rounded-[6px] border-2 border-ink px-4 py-2 text-[17px] normal-case shadow-[3px_3px_0_#0a1633] ${c}`}
          >
            {t}
          </motion.li>
        ))}
      </ul>

      <div className="mt-10">
        <PhotoExplorer />
      </div>

      {/* Now playing */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          { src: reelGroup, poster: reelGroupPoster, t: 'end_of_session.wmv', l: 'Students celebrating at the end of a session' },
          { src: reelClassroom, poster: reelClassroomPoster, t: 'live_workshop.wmv', l: 'A GCL workshop in progress' },
          { src: reelKid, poster: reelKidPoster, t: 'every_learner.wmv', l: 'A young student following a session' },
        ].map((v, i) => (
          <Rise key={v.t} delay={i * 0.08}>
            <Window title={`${v.t} — Media Player`} bodyClassName="bg-black">
              <div className="aspect-[4/5]">
                <Reel src={v.src} poster={v.poster} label={v.l} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center gap-2 bg-[linear-gradient(180deg,#3a3f52,#14182a)] px-3 py-2 text-white">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(180deg,#8fdcff,#1f8cf0)] text-[11px]" aria-hidden="true">
                  ▶
                </span>
                <div className="h-1.5 flex-1 rounded-full bg-white/20">
                  <div className="h-full w-2/3 rounded-full bg-lime" />
                </div>
                <span className="pixel text-[12px] normal-case text-white/70">Now playing</span>
              </div>
            </Window>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/** §01 — the problem, as a README file. */
function Problem() {
  return (
    <Section n="01" title="The problem" className="py-[clamp(70px,9vw,130px)]" margin="Knowing how interest rates, savings or investments work does not necessarily translate into responsible financial behavior.">
      <div className="display flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(56px,9vw,170px)]">
        <span>Knowing</span>
        <span className="serif text-pink">≠</span>
        <span>doing.</span>
      </div>
      <ScrollInk
        className="mt-10 max-w-[1050px] text-[clamp(22px,2.6vw,40px)] font-[600] leading-[1.2] tracking-[-0.02em]"
        text="Global Capital League treats financial literacy as a behavioral, psychological, cultural and educational challenge — not simply a question of financial knowledge."
        accent={['behavioral,', 'psychological,', 'cultural', 'educational']}
      />
      <Rise className="mt-12">
        <Window title="decision.txt — Notepad" bodyClassName="bg-white p-5 sm:p-6">
          <div className="pixel text-[13px] normal-case text-mute">// what actually drives a financial decision</div>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-[clamp(19px,2vw,30px)] font-[700] leading-tight">
            <span>Decision</span>
            <span className="text-pen">=</span>
            <span className="text-mute line-through decoration-pink decoration-[3px]">knowledge</span>
            {influences.map((f) => (
              <span key={f} className="flex items-baseline gap-3">
                <span className="text-pen">+</span>
                <span>{f.toLowerCase()}</span>
              </span>
            ))}
          </div>
          <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-mute">
            Knowledge still counts — but on its own it rarely decides the outcome. GCL connects financial knowledge with critical thinking and an understanding of human behavior.
          </p>
        </Window>
      </Rise>
    </Section>
  );
}

/** §03 — what GCL does, as desktop folders. */
function Contents() {
  const icons: IconName[] = ['doc', 'chart', 'trophy', 'heart', 'globe'];
  return (
    <Section n="03" title="What GCL does" className="py-[clamp(70px,9vw,130px)]" margin="Five connected efforts to close gaps in financial and economic education.">
      <h2 className="display max-w-[1000px] text-[clamp(42px,5.6vw,96px)]">
        Not another workshop. <Accent>An institution.</Accent>
      </h2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {pillars.map((p, i) => (
          <Rise key={p.t} delay={i * 0.05} className="h-full">
            <li className="h-full">
              <Link href={p.href} className="win group flex h-full flex-col p-5 transition-transform hover:-translate-y-1">
                <DeskIcon name={icons[i]} className="h-14 w-14 transition-transform group-hover:scale-110" />
                <span className="mt-5 text-[20px] font-[750] leading-tight tracking-[-0.02em]">{p.t}</span>
                <span className="mt-2 flex-1 text-[14px] leading-snug text-mute">{p.d}</span>
                <span className="pixel mt-4 text-[13px] normal-case text-pen">Open ▶</span>
              </Link>
            </li>
          </Rise>
        ))}
      </ul>
    </Section>
  );
}

/** §04 — the Olympiad as an "achievement unlocked" dialog. */
function Olympiad() {
  return (
    <section className="sky gutter py-[clamp(70px,9vw,130px)]">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <Rise>
          <Window title="Achievement unlocked!" bodyClassName="win-body-silver p-6 sm:p-8">
            <div className="flex items-start gap-5">
              <DeskIcon name="trophy" className="h-20 w-20 shrink-0 drop-shadow-[2px_3px_0_rgba(10,22,51,0.3)]" />
              <div>
                <div className="pixel text-[14px] normal-case text-pen">National milestone</div>
                <h2 className="display mt-2 text-[clamp(40px,5vw,84px)] leading-[0.95]">
                  <span className="aqua-text">First</span> Economics Olympiad in Tajikistan.
                </h2>
              </div>
            </div>
            <p className="mt-6 text-[17px] leading-relaxed text-ink/80">
              Before GCL, students in Tajikistan had limited access to specialized economics competitions. GCL organized the country&apos;s first Economics Olympiad — an academic platform that had not existed in that form before.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill href="/olympiad" variant="ink">
                About the Olympiad
              </Pill>
              <span className="btn-chrome inline-flex items-center rounded-full px-5 py-3 text-[14px] font-[700]">OK</span>
            </div>
          </Window>
        </Rise>
        <PolaroidWall list={[photo('school-panorama-1.webp'), photo('school-kids-2.webp'), photo('school-kids-1.webp')]} />
      </div>
    </section>
  );
}

/** §05 — research areas as a spreadsheet. */
function Research() {
  return (
    <Section n="05" title="Research" className="py-[clamp(70px,9vw,130px)]" margin="GCL studies why people make financial decisions — not simply what they know about finance.">
      <h2 className="display max-w-[1100px] text-[clamp(42px,5.6vw,96px)]">
        The bugs in our <Accent>money brains.</Accent>
      </h2>
      <Rise className="mt-10">
        <Window title="research_areas.xls" bodyClassName="overflow-x-auto bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="pixel bg-[#e9edf6] text-[13px] normal-case text-ink/70">
                <th className="w-10 border border-ink/15 px-2 py-1 font-normal" />
                <th className="w-24 border border-ink/15 px-2 py-1 font-normal">A</th>
                <th className="border border-ink/15 px-2 py-1 font-normal">B</th>
                <th className="border border-ink/15 px-2 py-1 font-normal">C</th>
              </tr>
            </thead>
            <tbody>
              {researchAreas.map((r, i) => (
                <tr key={r.code} className="hover:bg-[#fff8c8]">
                  <td className="pixel border border-ink/15 bg-[#e9edf6] px-2 py-3 text-center text-[13px] normal-case text-ink/60">{i + 1}</td>
                  <td className="pixel border border-ink/15 px-2 py-3 text-[13px] normal-case text-pen">{r.code}</td>
                  <th scope="row" className="border border-ink/15 px-3 py-3 text-[18px] font-[700]">
                    {r.t}
                  </th>
                  <td className="border border-ink/15 px-3 py-3 text-mute">{r.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Window>
      </Rise>
      <div className="mt-8 flex flex-wrap gap-3">
        <Pill href="/research" variant="ink">
          Read about the research
        </Pill>
        <Pill href="/research#exhibit" variant="paper">
          Try the bias experiment
        </Pill>
      </div>
    </Section>
  );
}

/** §06 — youth leadership, with a polaroid wall. */
function Youth() {
  return (
    <Section n="06" title="Youth leadership" className="py-[clamp(70px,9vw,130px)]" margin="GCL's youth-led structure is a defining institutional characteristic.">
      <h2 className="display text-[clamp(46px,6.6vw,118px)] leading-[1.02]">
        Young people are <Strike wrong="beneficiaries." right="leaders." />
      </h2>
      <p className="mt-8 max-w-[760px] text-[clamp(17px,1.4vw,20px)] leading-[1.55]">
        GCL sees young people as <strong>researchers, educators, organizers, leaders</strong> and <strong>contributors to society</strong> — and gives them real responsibility.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {youthRoles.map((r) => (
          <li key={r} className="btn-chrome rounded-full px-3.5 py-1.5 text-[14px] font-[600]">
            {r}
          </li>
        ))}
      </ul>
      <PolaroidWall className="mt-14" list={[photo('trio.webp'), photo('room-wide.webp'), photo('laptop-student.webp'), photo('session-wide.webp'), photo('classroom-back.webp'), photo('school-panorama-2.webp')]} />
    </Section>
  );
}

/** §07 — what makes GCL different. */
function Different() {
  return (
    <Section n="07" title="What makes GCL different" dark className="py-[clamp(70px,9vw,130px)]" margin="How GCL differs from organizations that only run financial literacy workshops.">
      <h2 className="display max-w-[1100px] text-[clamp(42px,5.6vw,96px)]">
        Seven ways GCL is <span className="serif text-signal">not generic.</span>
      </h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {differentiators.map(([d, a], i) => (
          <Rise key={d} delay={(i % 2) * 0.06}>
            <li className="flex gap-4 rounded-[8px] border-2 border-paper/20 bg-ink-2 p-5">
              <span className="pixel grid h-9 w-9 shrink-0 place-items-center rounded-[4px] bg-lime text-[15px] normal-case text-ink">{i + 1}</span>
              <span>
                <span className="block text-[20px] font-[750]">{d}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-paper/70">{a}</span>
              </span>
            </li>
          </Rise>
        ))}
      </ul>
    </Section>
  );
}

/** §08 — partners and engagement as a buddy list. */
function Relationships() {
  return (
    <Section n="08" title="Partners & engagement" className="py-[clamp(70px,9vw,130px)]" margin="Each relationship is described individually and accurately.">
      <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
        <h2 className="display text-[clamp(42px,5.6vw,96px)]">
          Across education, philanthropy, development <Accent>and finance.</Accent>
        </h2>
        <Window title="GCL Buddy List" bodyClassName="bg-white">
          {(['partner', 'engagement'] as const).map((k) => (
            <div key={k}>
              <div className="pixel border-b border-ink/10 bg-[#e9edf6] px-3 py-1 text-[13px] normal-case text-ink/70">
                ▾ {k === 'partner' ? 'Partners' : 'Engagement'} ({relationships.filter((r) => r.kind === k).length})
              </div>
              <ul>
                {relationships
                  .filter((r) => r.kind === k)
                  .map((r) => (
                    <li key={r.name} className="flex items-center gap-3 border-b border-ink/10 px-3 py-2.5">
                      <span className={`h-3 w-3 rounded-full border border-ink/30 ${k === 'partner' ? 'bg-[#2fae2f]' : 'bg-[#ffd23f]'}`} aria-hidden="true" />
                      <span>
                        <span className="block text-[16px] font-[700]">
                          {r.name}
                          {k === 'engagement' && <Fn n={1} />}
                        </span>
                        <span className="block text-[13px] text-mute">{r.detail}</span>
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </Window>
      </div>
      <Footnotes
        notes={[<>Engagement, interaction or recognition reported by GCL. These relationships are informal and are not a formal partnership, endorsement, sponsorship or affiliation. Only Peshraft is a formal partner.</>]}
      />
    </Section>
  );
}

/** §09 — the record and the plan. */
function Ledger() {
  return (
    <Section n="09" title="Record & direction" className="py-[clamp(70px,9vw,130px)]" margin="Achievements are checked. Planned priorities are left open — they are direction, not results.">
      <h2 className="display max-w-[1100px] text-[clamp(42px,5.6vw,96px)]">
        {yearsActive} years in. <Accent>What comes next.</Accent>
      </h2>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Window title="done.txt" bodyClassName="bg-white p-2">
          <ul>
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 border-b border-ink/10 px-3 py-3 text-[16px] leading-snug last:border-0">
                <Check done />
                {a}
              </li>
            ))}
          </ul>
        </Window>
        <Window title="next.txt" bodyClassName="bg-white p-2">
          <ul>
            {priorities.slice(0, 6).map((p) => (
              <li key={p} className="flex gap-3 border-b border-ink/10 px-3 py-3 text-[16px] leading-snug text-ink/80 last:border-0">
                <Check done={false} />
                {p}
              </li>
            ))}
          </ul>
        </Window>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Pill href="/get-involved" variant="ink">
          Help write the next line
        </Pill>
        <Pill href="/team" variant="paper">
          Meet the team
        </Pill>
      </div>
    </Section>
  );
}

export function Home() {
  usePageMeta('');
  return (
    <>
      <Hero />
      <ChromeMarquee />
      <ImpactPhotos />
      <Problem />
      <Barriers />
      <Contents />
      <Olympiad />
      <Research />
      <FilmStrip />
      <Youth />
      <Different />
      <Relationships />
      <Ledger />
      <FilmStrip speed={110} />
    </>
  );
}

export default Home;
