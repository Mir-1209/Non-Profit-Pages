import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { ColorBars, CompactDisc, Foil, HoloCard, InkSparkle, StarField, Static, TV } from '../components/Fx';
import { PartnerSlider } from '../components/Partners';
import { Multiplier } from '../components/Multiplier';
import { Testimonials } from '../components/Testimonials';
import { PhotoStories, useViewer } from '../components/Photos';
import { LiveChart, WireGlobe } from '../components/Screens';
import { Arrow, Counter, EASE, Pill, Rise, Section, Strike, Window } from '../components/primitives';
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
export function Reel({
  src,
  poster,
  className = '',
  label,
  raw = false,
  style,
}: {
  src: string;
  poster: string;
  className?: string;
  label: string;
  raw?: boolean;
  style?: CSSProperties;
}) {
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
  return <video ref={ref} data-raw={raw || undefined} style={style} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />;
}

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

/* The word after "Money is": struck "math", a fast run through what really
   drives money decisions, then it lands on "behavior". */
const WORDS: { w: string; ms: number }[] = [
  { w: 'Math', ms: 1100 },
  { w: 'Habit', ms: 170 },
  { w: 'Bias', ms: 170 },
  { w: 'Culture', ms: 170 },
  { w: 'Pressure', ms: 170 },
  { w: 'Emotion', ms: 170 },
  { w: 'Behavior', ms: 3600 },
];

function FastWord() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(reduce ? WORDS.length - 1 : 0);
  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % WORDS.length), WORDS[i].ms);
    return () => window.clearTimeout(t);
  }, [i, reduce]);
  const word = WORDS[i].w;
  const struck = word === 'Math';
  const final = word === 'Behavior';
  return (
    <span className="relative block h-[0.84em] overflow-visible" aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${word}-${i}`}
          className={`cond grille-text absolute left-0 top-0 whitespace-nowrap ${struck ? 'opacity-60' : ''} ${final ? '' : ''}`}
          initial={reduce ? false : { opacity: 0, x: -14, skewX: -10, filter: 'blur(6px)' }}
          animate={{ opacity: struck ? 0.55 : 1, x: 0, skewX: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 18, transition: { duration: 0.06 } }}
          transition={{ duration: final ? 0.28 : 0.09, ease: EASE }}
        >
          {word}
          {struck && (
            <motion.span
              className="strike-line"
              style={{ rotate: -3 }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
            />
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ═══ Hero: the footage on a CRT screen, words cutting fast over it ══════ */
function Hero() {
  const reduce = useReducedMotion();
  const timecode = useTimecode();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: d },
  });

  return (
    <section className="relative flex min-h-[100svh] flex-col bg-black pt-[60px]">
      <div className="gutter flex flex-1 flex-col pb-4 pt-3">
        {/* The screen */}
        <div className="relative isolate flex min-h-[560px] flex-1 flex-col overflow-hidden rounded-[26px/34px] bg-black shadow-[0_0_0_1px_#1d2125,0_0_0_10px_#0c0e10,0_0_0_11px_#2a2f34,0_40px_120px_rgba(80,160,255,0.12)]">
          <Reel
            raw
            src={reelGroup}
            poster={reelGroupPoster}
            label="Students celebrating at the end of a GCL session"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            style={{ filter: 'contrast(1.12) saturate(0.82) brightness(0.88) hue-rotate(-6deg)' }}
          />
          {/* Legibility, CRT optics, glass */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.55)_38%,rgba(0,0,0,0.05)_72%)]" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,0.75)_0%,transparent_40%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 z-10 [background:repeating-linear-gradient(90deg,rgba(255,0,60,0.06)_0_1px,rgba(0,255,120,0.06)_1px_2px,rgba(0,90,255,0.06)_2px_3px)]" aria-hidden="true" />
          <div className="scanlines pointer-events-none absolute inset-0 z-10 opacity-40" aria-hidden="true" />
          <div className="rollbar z-10" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 z-10 rounded-[26px/34px] shadow-[inset_0_0_120px_30px_rgba(0,0,0,0.85)]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(160deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.02)_30%,transparent_42%)]" aria-hidden="true" />

          {/* On-screen display */}
          <div className="mono crt-soft pointer-events-none absolute left-6 top-5 z-20 flex items-center gap-2 text-[11.5px]" aria-hidden="true">
            <span className="blink h-2.5 w-2.5 rounded-full bg-[#ff3b5c] shadow-[0_0_8px_#ff3b5c]" /> REC · GCL-TV
          </div>
          <div className="mono crt-soft pointer-events-none absolute right-6 top-5 z-20 text-[11.5px] tabular-nums" aria-hidden="true">
            CH 01 · {timecode}
          </div>

          <div className="relative z-20 flex flex-1 flex-col justify-end p-6 pb-8 pt-16 sm:p-10 sm:pt-20 lg:p-14">
            <h1>
              <span className="sr-only">Money is a behavior. We teach it.</span>
              <motion.span {...fade(0.1)} className="display block text-[clamp(26px,3.8vw,62px)] text-white" aria-hidden="true">
                Money is
              </motion.span>
              <motion.span {...fade(0.2)} className="block text-[clamp(84px,17vw,310px)]" aria-hidden="true">
                <FastWord />
              </motion.span>
              <motion.span {...fade(0.3)} className="display mt-3 block text-[clamp(26px,3.8vw,62px)] text-white" aria-hidden="true">
                We teach it.
              </motion.span>
            </h1>
            <motion.div {...fade(0.45)} className="mt-8 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-[520px] text-[clamp(15px,1.2vw,18px)] leading-[1.55] text-fg/85">
                {site.positioning} Free education for 2,400+ students across 14+ countries.
              </p>
              <div className="flex flex-wrap gap-3">
                <Pill href={donateHref} variant="ink">
                  Support the work
                </Pill>
                <Pill href="#record" variant="ghost">
                  The record
                </Pill>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <PartnerSlider />
    </section>
  );
}

/* ═══ Ledger: a holographic card on a spray-painted star field ══════════ */
function Ledger() {
  const year = new Date().getFullYear();
  const stats: { v: ReactNode; l: string }[] = [
    { v: <Counter value={2400} suffix="+" />, l: 'Students educated' },
    { v: <Counter value={14} suffix="+" />, l: 'Countries reached' },
    { v: '1st', l: 'Economics Olympiad in Tajikistan' },
    { v: '$0', l: 'Tuition, always' },
  ];
  return (
    <section className="relative isolate overflow-hidden py-[clamp(80px,10vw,150px)]">
      <StarField className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#050607_0%,transparent_18%,transparent_82%,#050607_100%)]" aria-hidden="true" />
      <div className="gutter grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="mono text-[11px] text-ice">§ Ledger</div>
          <h2 className="display mt-6 text-[clamp(38px,5.4vw,92px)] text-white [text-shadow:0_0_30px_rgba(120,170,255,0.45)]">The numbers, on the record.</h2>
          <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-ice/80">
            {site.founded}–{year}. Counted by students taught, not by audience reached.
          </p>
          <div className="relative mt-10 aspect-[16/10] max-w-[560px] overflow-hidden border border-[#2a7cff]/40 bg-[#020611]/90 shadow-[0_0_40px_rgba(40,120,255,0.25)]">
            <WireGlobe />
            <div className="mono pointer-events-none absolute left-3 top-3 text-[10px] leading-[1.6] text-[#d8ff5a] [text-shadow:0_0_8px_rgba(216,255,90,0.6)]">
              GCL Network
              <br />
              ver {year}
            </div>
            <div className="mono pointer-events-none absolute right-3 top-3 text-right text-[10px] leading-[1.6] text-[#d8ff5a] [text-shadow:0_0_8px_rgba(216,255,90,0.6)]">
              Countries 14+
              <br />
              Students 2,400+
            </div>
            <div className="mono pointer-events-none absolute bottom-3 left-3 text-[10px] text-[#d8ff5a] [text-shadow:0_0_8px_rgba(216,255,90,0.6)]">Status · all green</div>
            <div className="mono pointer-events-none absolute bottom-3 right-3 space-y-1 text-right text-[10px] text-[#d8ff5a]">
              <div>■ Teaching</div>
              <div className="bg-[#d8ff5a] px-1 text-black">■ Research</div>
              <div>■ Chapters</div>
            </div>
            <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />
          </div>
        </div>
        <Rise>
          <HoloCard className="mx-auto w-full max-w-[560px]">
            <div className="relative p-7 text-[#07090b] sm:p-9">
              <InkSparkle className="absolute -right-4 -top-4 h-20 w-20 rotate-12" />
              <InkSparkle className="absolute bottom-6 right-24 h-9 w-9 -rotate-12" />
              <div className="mono flex justify-between text-[10.5px] text-[#07090b]/70">
                <span>Global Capital League</span>
                <span>
                  № {site.founded}/{String(year).slice(2)}
                </span>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
                {stats.map((s) => (
                  <div key={s.l}>
                    <dd className="display text-[clamp(34px,4.2vw,58px)] [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">{s.v}</dd>
                    <dt className="mono mt-2 text-[10px] text-[#07090b]/75">{s.l}</dt>
                  </div>
                ))}
              </dl>
              <div className="mono mt-10 border-t border-[#07090b]/25 pt-3 text-[9.5px] text-[#07090b]/60">Youth-led · Free · Research-based</div>
            </div>
          </HoloCard>
        </Rise>
      </div>
    </section>
  );
}

/* ═══ Field record: photo stories ══════════════════════════════════════ */
function Work() {
  return (
    <Section id="work" n="01" title="Field notes" className="overflow-hidden py-[clamp(70px,9vw,130px)]">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display crt text-[clamp(44px,7vw,128px)]">The work.</h2>
        <p className="mono max-w-[340px] text-[11px] leading-relaxed text-faint">Each caption states what the photo shows.</p>
      </div>
      <PhotoStories />
    </Section>
  );
}

/* ═══ Channels: programs on a wall of television sets ══════════════════ */
type Channel = { ch: string; node: ReactNode; title?: string; d?: string; href?: string };

function Channels() {
  const pic = (file: string) => {
    const p = photo(file);
    return <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />;
  };
  const channels: Channel[] = [
    { ch: '01', node: pic('school-panorama-1.webp'), title: 'Olympiad', d: "Tajikistan's first Economics Olympiad, organized by GCL.", href: '/olympiad' },
    { ch: '02', node: <Reel src={reelClassroom} poster={reelClassroomPoster} label="A GCL workshop in progress" className="h-full w-full object-cover" /> },
    { ch: '03', node: pic('presentation.webp'), title: 'Research', d: 'Cognitive bias, culture and financial decisions.', href: '/research' },
    { ch: '04', node: <ColorBars label="GCL · 2023" /> },
    { ch: '05', node: pic('school-kids-3.webp'), title: 'Free education', d: 'No fees. No entry requirements. Remote regions included.', href: '/about#reach' },
    {
      ch: '06',
      node: (
        <div className="relative h-full w-full">
          <Static />
          <span className="mono absolute inset-x-0 top-1/2 -translate-y-1/2 bg-black/80 py-2 text-center text-[11px] text-white">No signal: your city</span>
        </div>
      ),
      title: 'Start a chapter',
      d: 'Ten people and one room. We supply the rest.',
      href: '/chapters#start',
    },
    { ch: '07', node: <Reel src={reelKid} poster={reelKidPoster} label="A young student following a session" className="h-full w-full object-cover" /> },
    { ch: '08', node: pic('trio.webp'), title: 'Chapters', d: 'Student-run. Locally led. One standard.', href: '/chapters' },
  ];

  return (
    <Section n="02" title="Programs" className="relative overflow-hidden py-[clamp(70px,9vw,130px)]">
      <div className="mb-14 flex flex-wrap items-center justify-between gap-8">
        <h2 className="display crt text-[clamp(44px,7vw,128px)]">On every channel.</h2>
        <CompactDisc className="w-[120px] sm:w-[160px]" />
      </div>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {channels.map((c, i) => {
          const set = (
            <TV channel={c.ch} className="aspect-[4/3.1]">
              <div className="relative h-full w-full">
                {c.node}
                {c.title && (
                  <span className="cond absolute bottom-[8%] left-[7%] right-[7%] text-[clamp(30px,3.2vw,48px)] leading-[0.85] text-white [text-shadow:0_0_16px_rgba(190,255,235,0.55),0_2px_0_rgba(0,0,0,0.6)]">
                    {c.title}
                  </span>
                )}
                {c.title && <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.7))]" />}
                {c.title && <span className="grain absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-60" />}
              </div>
            </TV>
          );
          return (
            <Rise key={c.ch} delay={(i % 4) * 0.06}>
              <li className={i % 2 ? 'xl:translate-y-6' : ''}>
                {c.href ? (
                  <Link href={c.href} className="group block">
                    {set}
                    <span className="mt-4 flex items-start justify-between gap-4">
                      <span className="text-[14.5px] leading-snug text-dim group-hover:text-fg">{c.d}</span>
                      <Arrow className="mt-1 h-4 w-4 shrink-0 text-faint transition-transform group-hover:rotate-45 group-hover:text-phos" />
                    </span>
                  </Link>
                ) : (
                  <div className="group">{set}</div>
                )}
              </li>
            </Rise>
          );
        })}
      </ul>
    </Section>
  );
}

/* ═══ Thesis ═══════════════════════════════════════════════════════════ */
function Thesis() {
  return (
    <section className="relative isolate overflow-hidden py-[clamp(80px,10vw,150px)]">
      <StarField tone="violet" className="absolute inset-0 -z-10 h-full w-full opacity-70" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#050607,rgba(5,6,7,0.4)_30%,rgba(5,6,7,0.4)_70%,#050607)]" aria-hidden="true" />
      <div className="gutter grid gap-12 xl:grid-cols-[0.85fr_1.15fr] xl:items-center">
        <h2 className="display min-w-0 text-[clamp(34px,6.2vw,104px)] xl:text-[clamp(34px,4.6vw,96px)] leading-[0.86] text-white [text-shadow:0_0_40px_rgba(170,140,255,0.5)]">
          Knowledge
          <br />
          <span className="text-pink [text-shadow:0_0_24px_rgba(255,95,200,0.7)]">≠</span> behavior.
        </h2>
        <div className="min-w-0">
          <p className="max-w-[520px] text-[clamp(18px,1.5vw,22px)] leading-[1.5] text-fg">Most financial education stops at definitions. Ours addresses what drives the decision.</p>
          <Rise className="mt-10">
            <Window title="C:\GCL\decision.chart — live" bodyClassName="bg-black">
              <div className="aspect-[16/10]">
                <LiveChart />
              </div>
              <div className="mono flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[#2b3238] px-4 py-2.5 text-[10px] text-dim">
                <span className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#ff3d5e] shadow-[0_0_6px_#ff3d5e]" /> Knowledge
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-white shadow-[0_0_6px_#fff]" /> Behavior
                </span>
                <span className="text-faint normal-case tracking-[0.02em]">Driven by {influences.slice(0, 3).map((x) => x.toLowerCase()).join(', ')} and more.</span>
              </div>
            </Window>
          </Rise>
        </div>
      </div>
    </section>
  );
}

/* ═══ Youth-led (broken-grid collage) ══════════════════════════════════ */
const COLLAGE = [
  { file: 'strategy-table.webp', cls: 'lg:col-span-5 lg:-rotate-2', ratio: 'aspect-[16/10]' },
  { file: 'team-meeting.webp', cls: 'lg:col-span-4 lg:mt-24 lg:rotate-2', ratio: 'aspect-[16/10]' },
  { file: 'small-group.webp', cls: 'col-span-2 sm:col-span-1 lg:col-span-3 lg:row-span-2 lg:-rotate-1', ratio: 'aspect-[3/4]' },
  { file: 'session-wide.webp', cls: 'lg:col-span-4 lg:col-start-2 lg:-mt-4 lg:rotate-1', ratio: 'aspect-[4/3]' },
  { file: 'laptop-student.webp', cls: 'lg:col-span-4 lg:mt-12 lg:-rotate-2', ratio: 'aspect-[4/3]' },
];

function Youth() {
  const list = COLLAGE.map((c) => photo(c.file));
  const { openAt, viewer } = useViewer(list);
  return (
    <Section n="03" title="Leadership" className="relative overflow-hidden py-[clamp(70px,9vw,130px)]">
      <h2 className="display crt relative text-[clamp(38px,6.4vw,112px)] leading-[1.02]">
        Young people are
        <br />
        <Strike wrong="beneficiaries." right="leaders." />
      </h2>
      <div className="relative mt-8 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[480px] text-[18px] leading-relaxed text-dim">Students teach the classes, write the curriculum and run the chapters.</p>
        <div className="flex flex-wrap gap-3">
          <Pill href="/team" variant="ghost">
            Leadership
          </Pill>
          <Pill href={applyHref} variant="ink">
            Volunteer
          </Pill>
        </div>
      </div>
      <ul className="relative mt-16 grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-12">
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
              <span className="mt-2.5 block truncate text-center font-mono text-[11.5px] text-[#333]">{list[i].caption}</span>
            </button>
          </motion.li>
        ))}
      </ul>
      {viewer}
    </Section>
  );
}

/* ═══ Join: on crumpled foil ═══════════════════════════════════════════ */
function Join() {
  const options = [
    { t: 'Donate', d: 'Fund free education.', href: donateHref },
    { t: 'Volunteer', d: 'Teach, research or build.', href: applyHref },
    { t: 'Partner', d: 'For institutions.', href: mailto('Partnership with Global Capital League') },
    { t: 'Start a chapter', d: 'Bring GCL to your city.', href: '/chapters#start' },
  ];
  return (
    <Foil className="py-[clamp(80px,10vw,150px)]">
      <div className="gutter relative mx-auto max-w-[1200px] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
        <div className="mono text-[11px] text-white/80">§ Join</div>
        <h2 className="display mt-6 text-[clamp(48px,8vw,140px)] [text-shadow:0_4px_30px_rgba(0,0,0,0.9)]">Join the work.</h2>
        <ul className="mt-12 border-t-2 border-white/80">
          {options.map((o, i) => {
            const cls = 'group grid grid-cols-[40px_1fr_auto] items-center gap-4 bg-black/35 px-3 py-5 backdrop-blur-[2px] transition-colors hover:bg-black/60 sm:grid-cols-[64px_1fr_1fr_auto] sm:py-6';
            const inner = (
              <>
                <span className="mono text-[11px] text-mint">0{i + 1}</span>
                <span className="display text-[clamp(24px,3.4vw,52px)]">{o.t}</span>
                <span className="hidden text-[15px] font-[600] text-white/85 sm:block">{o.d}</span>
                <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
              </>
            );
            return (
              <li key={o.t} className="border-b border-white/25">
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
        <p className="mono mt-8 text-[11px] text-white/80">
          Direct line:{' '}
          <a className="underline underline-offset-4" href={mailto()}>
            {site.email}
          </a>
        </p>
      </div>
    </Foil>
  );
}

export function Home() {
  usePageMeta('');
  return (
    <>
      <Hero />
      <Multiplier />
      <Ledger />
      <Work />
      <Channels />
      <Thesis />
      <Barriers />
      <Youth />
      <Testimonials />
      <Join />
    </>
  );
}

export default Home;
