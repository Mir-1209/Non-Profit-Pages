import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { DeskIcon, type IconName } from '../components/Icons';
import { Chain, ChromeDrip, ChromeOrb, HalftoneStar } from '../components/Ornaments';
import { PartnerSlider } from '../components/Partners';
import { PhotoStories, useViewer } from '../components/Photos';
import { Arrow, Counter, EASE, Pill, Rise, Section, Sparkle, Strike, Tag, Window } from '../components/primitives';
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

/* ═══ Hero: a CRT screen playing the end-of-session footage ═══════════ */
function Hero() {
  const reduce = useReducedMotion();
  const timecode = useTimecode();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 1, ease: EASE, delay: d },
  });

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black pt-[60px]">
      {/* Footage, re-rendered as green phosphor */}
      <Reel
        raw
        src={reelGroup}
        poster={reelGroupPoster}
        label="Students celebrating at the end of a GCL session"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
        style={{ filter: 'grayscale(1) sepia(1) hue-rotate(95deg) saturate(1.5) brightness(0.55) contrast(1.35)' }}
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,0,0,0.25),rgba(0,0,0,0.75))]" aria-hidden="true" />
      <div className="rgb-mask absolute inset-0 -z-10" aria-hidden="true" />
      <div className="scanlines absolute inset-0 -z-10" aria-hidden="true" />
      <div className="vignette absolute inset-0 -z-10" aria-hidden="true" />
      <div className="rollbar -z-10" aria-hidden="true" />

      <HalftoneStar className="pointer-events-none absolute -bottom-20 -left-24 -z-10 h-[340px] w-[340px] text-[#23302a] sm:h-[460px] sm:w-[460px]" rotate={-18} />
      <HalftoneStar className="pointer-events-none absolute right-[6%] top-[16%] -z-10 hidden h-[120px] w-[120px] text-phos/30 md:block" rotate={10} />

      {/* Camcorder overlay */}
      <div className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-[132px] top-[84px] hidden md:block" aria-hidden="true">
        {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((c) => (
          <span key={c} className={`absolute h-8 w-8 border-phos/70 ${c}`} />
        ))}
        <span className="mono crt-soft absolute left-5 top-4 flex items-center gap-2 text-[12px]">
          <span className="blink h-2.5 w-2.5 rounded-full bg-[#ff3b5c] shadow-[0_0_8px_#ff3b5c]" /> REC
        </span>
        <span className="mono crt-soft absolute right-5 top-4 text-[12px]">CH 03 · SP</span>
        <span className="mono crt-soft absolute bottom-4 left-5 text-[12px]">end_of_session.wmv</span>
        <span className="mono crt-soft absolute bottom-4 right-5 text-[12px] tabular-nums">{timecode}</span>
      </div>

      <div className="gutter relative flex flex-1 flex-col items-center justify-center py-14 text-center">
        <motion.div {...fade(0.05)} className="flex items-center gap-3 sm:gap-5">
          <Tag className="hidden sm:inline-flex">Financial literacy</Tag>
          <ChromeOrb className="h-14 w-14 sm:h-[72px] sm:w-[72px]" />
          <Tag className="hidden sm:inline-flex">Behavioral research</Tag>
        </motion.div>

        <motion.h1 {...fade(0.15)} className="display crt flicker mt-8 text-[clamp(46px,9vw,168px)] leading-[0.88]">
          <span className="block">Money is</span>
          <span className="block">
            <Strike wrong="math." right="a behavior." delay={1.5} />
          </span>
          <span className="block">We teach it.</span>
        </motion.h1>

        <motion.p {...fade(0.35)} className="mt-8 max-w-[620px] text-[clamp(16px,1.35vw,19px)] leading-[1.6] text-dim">
          {site.positioning} Free education for 2,400+ students across 14+ countries.
        </motion.p>

        <motion.div {...fade(0.45)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Pill href={donateHref} variant="ink">
            Support the work
          </Pill>
          <Pill href="#work" variant="ghost">
            See the work
          </Pill>
        </motion.div>

        <motion.div {...fade(0.55)} className="mt-10 flex items-center gap-4">
          <Sparkle className="h-5 w-5 text-phos" />
          <span className="mono text-[11px] text-faint">Est. {site.founded}</span>
          <Sparkle className="h-5 w-5 text-phos" delay={1.3} />
        </motion.div>
      </div>

      <motion.div {...fade(0.7)} className="relative">
        <PartnerSlider />
      </motion.div>
    </section>
  );
}

/* ═══ Ledger: the numbers, hung from chrome chain ══════════════════════ */
function Ledger() {
  const stats = [
    { v: <Counter value={2400} suffix="+" />, l: 'Students educated' },
    { v: <Counter value={14} suffix="+" />, l: 'Countries' },
    { v: '1st', l: 'Economics Olympiad in Tajikistan' },
    { v: '$0', l: 'Tuition' },
  ];
  return (
    <section className="relative bg-void pb-[clamp(70px,9vw,120px)]">
      <ChromeDrip />
      <div className="gutter relative -mt-6">
        <div className="sway relative mx-auto max-w-[1100px] pt-[110px] sm:pt-[130px]">
          <Chain links={6} className="absolute left-[14%] top-0 h-[120px] w-6 sm:h-[140px] sm:w-7" />
          <Chain links={6} className="absolute right-[14%] top-0 h-[120px] w-6 sm:h-[140px] sm:w-7" />
          <div className="relative border border-[#3a4248] bg-[linear-gradient(180deg,#14191c,#070909)] p-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.12)]">
            <dl className="grid grid-cols-2 gap-px bg-[var(--line)] md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l} className="bg-black px-5 py-7 sm:px-7">
                  <dd className="display crt text-[clamp(38px,4.6vw,72px)]">{s.v}</dd>
                  <dt className="mono mt-3 text-[10.5px] text-dim">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ The work: photo stories ══════════════════════════════════════════ */
function Work() {
  return (
    <Section id="work" n="01" title="Field record" className="overflow-hidden py-[clamp(70px,9vw,130px)]">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display crt text-[clamp(44px,7vw,128px)]">The work.</h2>
        <p className="mono max-w-[340px] text-[11px] leading-relaxed text-faint">Sessions, 2023 to now. Each caption states what the photo shows.</p>
      </div>
      <PhotoStories />

      <div className="relative mx-auto mt-24 grid max-w-[980px] gap-8 sm:grid-cols-2">
        <HalftoneStar className="pointer-events-none absolute -right-20 -top-16 h-[220px] w-[220px] text-[#1b2226]" rotate={22} />
        {[
          { src: reelClassroom, poster: reelClassroomPoster, t: 'workshop.wmv', l: 'A GCL workshop in progress', cls: 'sm:-rotate-2' },
          { src: reelKid, poster: reelKidPoster, t: 'student.wmv', l: 'A young student following a session', cls: 'sm:mt-28 sm:rotate-2' },
        ].map((v, i) => (
          <Rise key={v.t} delay={i * 0.1} className={`relative min-w-0 ${v.cls}`}>
            <Window title={`${v.t} — media player`} bodyClassName="bg-black">
              <div className="relative aspect-[4/5]">
                <Reel src={v.src} poster={v.poster} label={v.l} className="h-full w-full object-cover" />
                <span className="scanlines absolute inset-0 opacity-40" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-3 border-t border-[#2b3238] px-3 py-2">
                <span className="mono text-[10px] text-mint">▶</span>
                <span className="h-[3px] flex-1 bg-[var(--line)]">
                  <span className="block h-full w-2/3 bg-mint shadow-[0_0_8px_#72ffb6]" />
                </span>
                <span className="mono text-[10px] text-faint">{v.l.split(' ').slice(-2).join(' ')}</span>
              </div>
            </Window>
          </Rise>
        ))}
      </div>
    </Section>
  );
}

/* ═══ Thesis ═══════════════════════════════════════════════════════════ */
function Thesis() {
  return (
    <Section n="02" title="Thesis" className="grid-screen overflow-hidden py-[clamp(70px,9vw,130px)]">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <h2 className="display crt min-w-0 text-[clamp(34px,8vw,150px)] leading-[0.86]">
          Knowledge
          <br />
          <span className="text-pink [text-shadow:0_0_24px_rgba(255,95,200,0.6)]">≠</span> behavior.
        </h2>
        <div className="min-w-0">
          <p className="max-w-[520px] text-[clamp(18px,1.5vw,22px)] leading-[1.5] text-fg">
            Most financial education stops at definitions. Ours addresses what drives the decision.
          </p>
          <Rise className="mt-10">
            <Window title="C:\GCL\decision.txt" bodyClassName="bg-black p-5 font-mono sm:p-6">
              <div className="text-[12px] text-faint">// inputs to a financial decision</div>
              <div className="mt-4 space-y-1.5 text-[clamp(13px,1.15vw,15px)]">
                <div>
                  <span className="text-dim">decision</span> <span className="text-mint">=</span> knowledge
                </div>
                {influences.map((f) => (
                  <div key={f} className="pl-[5.6em]">
                    <span className="text-mint">+</span> {f.toLowerCase()}
                  </div>
                ))}
                <span className="blink text-mint">▌</span>
              </div>
            </Window>
          </Rise>
        </div>
      </div>
    </Section>
  );
}

/* ═══ Programs (bento) ═════════════════════════════════════════════════ */
const PROGRAMS: { href: string; icon: IconName; k: string; t: string; d: string; img: string; cls: string }[] = [
  { href: '/olympiad', icon: 'trophy', k: 'Milestone', t: 'Economics Olympiad', d: "Tajikistan's first. Organized by GCL.", img: 'school-panorama-1.webp', cls: 'lg:col-span-2 lg:row-span-2' },
  { href: '/about#reach', icon: 'heart', k: 'Access', t: 'Free education', d: 'No fees. No entry requirements. Remote regions included.', img: 'school-kids-3.webp', cls: 'lg:col-span-2' },
  { href: '/research', icon: 'doc', k: 'Inquiry', t: 'Research', d: 'Cognitive bias, culture and financial decisions.', img: 'presentation.webp', cls: '' },
  { href: '/chapters', icon: 'globe', k: 'Network', t: 'Chapters', d: 'Student-run. Locally led. One standard.', img: 'trio.webp', cls: '' },
];

function Programs() {
  return (
    <Section n="03" title="Programs" className="py-[clamp(70px,9vw,130px)]">
      <h2 className="display crt text-[clamp(44px,7vw,128px)]">Four programs.</h2>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-4">
        {PROGRAMS.map((p, i) => {
          const img = photo(p.img);
          return (
            <Rise key={p.t} delay={i * 0.06} className={`h-full ${p.cls}`}>
              <li className="h-full">
                <Link href={p.href} className="win group relative flex h-full min-h-[300px] flex-col overflow-hidden">
                  <img src={img.src} alt={img.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.92)_100%)]" />
                  <span className="scanlines absolute inset-0 opacity-50" aria-hidden="true" />
                  <div className="relative flex items-center justify-between p-4">
                    <span className="mono flex items-center gap-2 text-[10.5px] text-mint">
                      <DeskIcon name={p.icon} className="h-4 w-4" />
                      {p.k}
                    </span>
                    <Arrow className="h-4 w-4 text-dim transition-transform duration-300 group-hover:rotate-45 group-hover:text-phos" />
                  </div>
                  <div className="relative mt-auto p-5">
                    <span className={`display block text-fg ${i === 0 ? 'crt text-[clamp(32px,3.6vw,60px)]' : 'text-[22px]'}`}>{p.t}</span>
                    <span className="mt-2 block max-w-[420px] text-[14.5px] leading-snug text-dim">{p.d}</span>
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
    <Section n="04" title="Leadership" className="relative overflow-hidden py-[clamp(70px,9vw,130px)]">
      <HalftoneStar className="pointer-events-none absolute -left-28 top-[40%] h-[420px] w-[420px] text-[#161c1f]" rotate={-8} />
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

/* ═══ Join ═════════════════════════════════════════════════════════════ */
function Join() {
  const options = [
    { t: 'Donate', d: 'Fund free education.', href: donateHref },
    { t: 'Volunteer', d: 'Teach, research or build.', href: applyHref },
    { t: 'Partner', d: 'For institutions.', href: mailto('Partnership with Global Capital League') },
    { t: 'Start a chapter', d: 'Bring GCL to your city.', href: '/chapters#start' },
  ];
  return (
    <section className="grid-screen gutter relative overflow-hidden py-[clamp(80px,10vw,150px)]">
      <div className="vignette absolute inset-0" aria-hidden="true" />
      <HalftoneStar className="pointer-events-none absolute -right-16 bottom-0 h-[360px] w-[360px] text-[#1b2226]" rotate={8} />
      <div className="relative mx-auto max-w-[1100px]">
        <h2 className="display crt text-[clamp(44px,7vw,128px)]">Join the work.</h2>
        <ul className="mt-12 border-t border-[var(--line-strong)]">
          {options.map((o, i) => {
            const cls = 'group grid grid-cols-[44px_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-[rgb(200_255_226/0.04)] sm:grid-cols-[64px_1fr_1fr_auto] sm:py-7';
            const inner = (
              <>
                <span className="mono text-[11px] text-mint">0{i + 1}</span>
                <span className="display text-[clamp(24px,3.4vw,52px)] text-fg transition-colors group-hover:text-phos">{o.t}</span>
                <span className="hidden text-[15px] text-dim sm:block">{o.d}</span>
                <Arrow className="h-5 w-5 text-dim transition-transform duration-300 group-hover:rotate-45 group-hover:text-phos" />
              </>
            );
            return (
              <li key={o.t} className="border-b border-[var(--line-strong)]">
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
        <p className="mono mt-8 text-[11px] text-faint">
          Direct line: <a className="link-u text-dim" href={mailto()}>{site.email}</a>
        </p>
      </div>
    </section>
  );
}

export function Home() {
  usePageMeta('');
  return (
    <>
      <Hero />
      <Ledger />
      <Work />
      <Thesis />
      <Barriers />
      <Programs />
      <Youth />
      <Join />
    </>
  );
}

export default Home;
