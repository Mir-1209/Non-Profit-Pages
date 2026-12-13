import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { Foil, StarField } from '../components/Fx';
import { PartnerSlider } from '../components/Partners';
import { ImpactReel } from '../components/ImpactReel';
import { Testimonials } from '../components/Testimonials';
import { PhotoStories } from '../components/Photos';
import { LiveChart } from '../components/Screens';
import { Arrow, EASE, Pill, Rise, Section, Strike, Window } from '../components/primitives';
import { influences } from '../config/content';
import { photo } from '../config/gallery';
import { applyHref, donateHref, mailto, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import reelGroup from '../assets/media/reel-group.mp4';
import reelGroupPoster from '../assets/media/reel-group-poster.webp';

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

/* ═══ Programs: four rows, one line each ═══════════════════════════════ */
const PROGRAMS = [
  { href: '/about#reach', t: 'Free education', d: 'No fees, no entry requirements. Remote regions included.', img: 'school-kids-3.webp' },
  { href: '/research', t: 'Research', d: 'Why people make the money decisions they do.', img: 'presentation.webp' },
  { href: '/olympiad', t: 'Economics Olympiad', d: "Tajikistan's first, organized by GCL.", img: 'school-panorama-1.webp' },
  { href: '/chapters', t: 'Chapters', d: 'Student-run GCL groups in new cities.', img: 'trio.webp' },
];

function Programs() {
  return (
    <Section n="02" title="Programs" className="py-[clamp(70px,9vw,130px)]">
      <h2 className="display crt text-[clamp(40px,6.4vw,112px)]">Four programs.</h2>
      <ul className="mt-12 border-t border-[var(--line-strong)]">
        {PROGRAMS.map((p, i) => {
          const img = photo(p.img);
          return (
            <li key={p.t} className="border-b border-[var(--line-strong)]">
              <Link href={p.href} className="group grid grid-cols-[36px_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[56px_1fr_1fr_160px] sm:gap-8 lg:grid-cols-[64px_1fr_1fr_220px]">
                <span className="mono text-[11px] text-mint">0{i + 1}</span>
                <span className="display text-[clamp(26px,3.6vw,56px)] text-fg transition-colors group-hover:text-phos">{p.t}</span>
                <span className="col-span-2 col-start-2 text-[15.5px] leading-relaxed text-dim sm:col-span-1 sm:col-start-auto">{p.d}</span>
                <span className="col-start-3 row-start-1 overflow-hidden rounded-[6px] sm:col-start-auto sm:row-start-auto">
                  <img src={img.src} alt={img.alt} loading="lazy" className="hidden aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105 sm:block" />
                  <Arrow className="h-5 w-5 text-dim transition-transform group-hover:rotate-45 group-hover:text-phos sm:hidden" />
                </span>
              </Link>
            </li>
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

/* ═══ Youth-led: photos arrive one at a time, then settle on a pile ═══ */
const PILE = [
  { file: 'strategy-table.webp', rot: -6, x: -18, y: 10 },
  { file: 'team-meeting.webp', rot: 4, x: 14, y: -6 },
  { file: 'small-group.webp', rot: -2, x: -6, y: -14 },
  { file: 'session-wide.webp', rot: 7, x: 20, y: 12 },
  { file: 'laptop-student.webp', rot: -4, x: 0, y: 2 },
];

function PileCard({ i, n, progress, file, rot, x, y }: { i: number; n: number; progress: MotionValue<number>; file: string; rot: number; x: number; y: number }) {
  const p = photo(file);
  const a = i / n;
  const w = 1 / n;
  // Enter from below → hold centred and large → drop onto the pile.
  const ty = useTransform(progress, [a - w * 0.1, a + w * 0.35, a + w * 0.7, a + w * 1.05], ['110vh', '0vh', '0vh', `${y}px`]);
  const tx = useTransform(progress, [a + w * 0.7, a + w * 1.05], ['0px', `${x}px`]);
  const sc = useTransform(progress, [a + w * 0.7, a + w * 1.05], [1, 0.62]);
  const rt = useTransform(progress, [a - w * 0.1, a + w * 0.35, a + w * 0.7, a + w * 1.05], [rot * 2, 0, 0, rot]);
  return (
    <motion.figure style={{ y: ty, x: tx, scale: sc, rotate: rt, zIndex: i + 1 }} className="polaroid absolute left-1/2 top-1/2 w-[min(78vw,560px)] -translate-x-1/2 -translate-y-1/2">
      <img src={p.src} alt={p.alt} className="aspect-[4/3] w-full object-cover" />
      <figcaption className="mt-3 text-center font-mono text-[12px] text-[#333]">{p.caption}</figcaption>
    </motion.figure>
  );
}

function Youth() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section ref={ref} className="relative" style={{ height: reduce ? 'auto' : `${PILE.length * 70 + 100}vh` }} aria-label="Youth-led">
      <div className={`${reduce ? 'py-20' : 'sticky top-0 h-[100svh]'} gutter grid grid-rows-[auto_1fr] gap-6 overflow-hidden pb-8 pt-[90px] lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-1 lg:items-center`}>
        <div>
          <h2 className="display crt text-[clamp(34px,4.6vw,80px)] leading-[1.02]">
            Young people are
            <br />
            <Strike wrong="beneficiaries." right="leaders." />
          </h2>
          <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-dim">Students teach the classes, write the curriculum and run the chapters.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Pill href="/team" variant="ghost">
              Leadership
            </Pill>
            <Pill href={applyHref} variant="ink">
              Volunteer
            </Pill>
          </div>
        </div>
        <div className="relative min-h-[300px]">
          {reduce
            ? PILE.map((c, i) => {
                const p = photo(c.file);
                return (
                  <figure key={c.file} className="polaroid absolute left-1/2 top-1/2 w-[min(70vw,420px)]" style={{ transform: `translate(calc(-50% + ${c.x}px), calc(-50% + ${c.y}px)) rotate(${c.rot}deg)`, zIndex: i }}>
                    <img src={p.src} alt={p.alt} className="aspect-[4/3] w-full object-cover" />
                  </figure>
                );
              })
            : PILE.map((c, i) => <PileCard key={c.file} i={i} n={PILE.length} progress={scrollYProgress} {...c} />)}
        </div>
      </div>
    </section>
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
      <ImpactReel />
      <Work />
      <Programs />
      <Thesis />
      <Barriers />
      <Youth />
      <Testimonials />
      <Join />
    </>
  );
}

export default Home;
