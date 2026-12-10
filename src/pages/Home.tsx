import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { Barriers } from '../components/Barriers';
import { Accent } from '../components/PageHero';
import { Arrow, Check, Counter, EASE, Figure, Fn, Footnotes, Pill, Rise, ScrollInk, Section, Strike } from '../components/primitives';
import { achievements, differentiators, influences, pillars, priorities, relationships, researchAreas, youthRoles } from '../config/content';
import { donateHref, facts, site } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

import reelGroup from '../assets/media/reel-group.mp4';
import reelGroupPoster from '../assets/media/reel-group-poster.webp';
import imgSpeaker from '../assets/media/speaker.webp';
import imgKids3 from '../assets/media/school-kids-3.webp';
import imgTrio from '../assets/media/trio.webp';
import imgPanorama from '../assets/media/school-panorama-1.webp';
import imgSelfie from '../assets/media/selfie.webp';
import imgLaptop from '../assets/media/laptop-student.webp';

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

function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay: d },
  });
  const rows = [
    { big: <Counter value={facts.youth.value} suffix="+" />, ...facts.youth },
    { big: <Counter value={facts.countries.value} suffix="+" />, ...facts.countries },
    { big: facts.olympiad.display, ...facts.olympiad },
    { big: facts.free.display, ...facts.free },
  ];

  return (
    <section className="gutter grid-paper pb-16 pt-[104px]">
      <motion.div {...fade(0.1)} className="mono rule-strong grid grid-cols-2 gap-2 border-y py-2.5 md:grid-cols-4">
        <span className="text-pen">Institutional profile</span>
        <span>{site.name}</span>
        <span className="hidden md:block">Youth-led nonprofit</span>
        <span className="hidden text-right md:block">Free financial &amp; economic education</span>
      </motion.div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <div>
          <motion.p {...fade(0.2)} className="max-w-[560px] text-[clamp(17px,1.4vw,20px)] leading-snug">
            <span className="font-[650]">{site.positioning}</span>
          </motion.p>
          <h1 className="display mt-[clamp(48px,7vw,110px)] text-[clamp(64px,10.6vw,196px)] leading-[0.9]">
            <motion.span {...fade(0.3)} className="block">
              Money is
            </motion.span>
            <motion.span {...fade(0.45)} className="block">
              <Strike wrong="math." right="a behavior." delay={1.1} />
            </motion.span>
            <motion.span {...fade(0.6)} className="block">
              We teach&nbsp;it.
            </motion.span>
          </h1>
          <motion.div {...fade(0.9)} className="mt-10 flex flex-wrap gap-3">
            <Pill href="/about" variant="ink">Read the profile</Pill>
            <Pill href={donateHref} variant="ghost">Support the mission</Pill>
          </motion.div>
        </div>

        <motion.div {...fade(0.5)} className="flex flex-col gap-6">
          <Figure n={1} caption="Students celebrating at the end of a GCL session.">
            <div className="aspect-[16/10]">
              <Reel src={reelGroup} poster={reelGroupPoster} label="GCL students celebrating after a session" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Figure>
          <table className="w-full border-collapse text-left">
            <caption className="mono mb-2 text-left text-mute">Table 1 — Defining achievements</caption>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="rule-strong border-t align-baseline last:border-b">
                  <th scope="row" className="display w-[42%] py-3 pr-4 text-[clamp(36px,3.6vw,56px)] font-[760]">
                    {r.big}
                  </th>
                  <td className="py-3">
                    <div className="text-[16px] font-[620] leading-tight">{r.label}</div>
                    <div className="mt-1 text-[13px] text-mute">{r.note}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

/** §01 — the problem, written as an inequality. */
function Problem() {
  return (
    <Section
      n="01"
      title="The problem"
      className="py-[clamp(80px,10vw,150px)]"
      margin={<>Knowing how interest rates, savings or investments work does not necessarily translate into responsible financial behavior.</>}
    >
      <div className="display flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(56px,10vw,190px)]">
        <span>Knowing</span>
        <span className="serif italic text-pen">≠</span>
        <span>doing.</span>
      </div>
      <ScrollInk
        className="mt-12 max-w-[1100px] text-[clamp(24px,2.8vw,44px)] font-[520] leading-[1.18] tracking-[-0.02em]"
        text="Global Capital League treats financial literacy as a behavioral, psychological, cultural and educational challenge — not simply a question of financial knowledge. Decisions about money are shaped by forces no textbook formula captures."
        accent={['behavioral,', 'psychological,', 'cultural', 'educational']}
      />

      {/* The decision "equation" */}
      <Rise className="mt-16">
        <div className="mono mb-3 text-mute">Eq. 1 — What actually drives a financial decision</div>
        <div className="rule-strong flex flex-wrap items-baseline gap-x-4 gap-y-3 border-y py-6 text-[clamp(20px,2.2vw,34px)] font-[600] leading-tight">
          <span>Decision</span>
          <span className="text-pen">=</span>
          <span className="text-mute line-through decoration-signal decoration-[3px]">knowledge</span>
          {influences.map((f) => (
            <span key={f} className="flex items-baseline gap-4">
              <span className="text-pen">+</span>
              <span>{f.toLowerCase()}</span>
            </span>
          ))}
        </div>
        <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-mute">
          Knowledge still counts — but on its own it rarely decides the outcome. GCL connects financial knowledge with critical thinking and an understanding of human behavior.
        </p>
      </Rise>
    </Section>
  );
}

/** §03 — what GCL does, set as a table of contents. */
function Contents() {
  return (
    <Section n="03" title="What GCL does" className="py-[clamp(80px,10vw,150px)]" margin="Five interconnected efforts to address gaps in financial and economic education.">
      <h2 className="display max-w-[1000px] text-[clamp(44px,6vw,104px)]">
        Not another workshop. <Accent>An institution.</Accent>
      </h2>
      <ol className="mt-12">
        {pillars.map((p, i) => (
          <li key={p.href + p.t}>
            <Link href={p.href} className="group rule grid grid-cols-[48px_1fr_auto] items-baseline gap-4 border-t py-5 transition-colors hover:bg-ink hover:text-paper md:grid-cols-[64px_1fr_1fr_auto] md:px-3">
              <span className="mono text-pen group-hover:text-signal">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[clamp(22px,2.2vw,34px)] font-[680] leading-tight tracking-[-0.02em]">{p.t}</span>
              <span className="col-start-2 text-[15px] text-mute group-hover:text-paper/70 md:col-start-auto">{p.d}</span>
              <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** §04 — the Olympiad, set as an exam paper. */
function Olympiad() {
  return (
    <Section n="04" title="National milestone" className="grid-paper py-[clamp(80px,10vw,150px)]" margin="An expansion of GCL's mission from financial literacy into broader economic education and academic opportunity.">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <div className="display text-[clamp(110px,20vw,340px)] leading-[0.8] text-pen">First.</div>
          <h2 className="mt-6 text-[clamp(26px,2.6vw,40px)] font-[680] leading-tight tracking-[-0.02em]">Tajikistan&apos;s first Economics Olympiad — organized by Global Capital League.</h2>
        </div>
        <div className="bg-white p-6 shadow-[0_1px_0_rgba(10,22,51,0.2)] ring-1 ring-ink/15 sm:p-8">
          <div className="mono rule flex justify-between border-b pb-3 text-mute">
            <span>Examination paper</span>
            <span>Question 1 of 1</span>
          </div>
          <p className="mt-6 text-[19px] font-[560] leading-snug">
            Q1. Before this Olympiad, where could a student in Tajikistan compete in economics at a national level?
          </p>
          <div className="mt-10 border-b border-dashed border-ink/40 pb-3 text-[clamp(30px,3.4vw,48px)]">
            <span className="mono mr-3 text-mute">A.</span>
            <Strike wrong="Nowhere." right="Here." />
          </div>
          <p className="mt-6 text-[15px] leading-relaxed text-mute">
            The Olympiad addressed a specific gap: limited access to specialized economics competitions and to ways for students to develop and demonstrate their understanding beyond the classroom.
          </p>
          <div className="mt-6">
            <Pill href="/olympiad" variant="ink">About the Olympiad</Pill>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** §05 — the research agenda as an errata sheet. */
function Research() {
  return (
    <Section n="05" title="Research" className="py-[clamp(80px,10vw,150px)]" margin="GCL studies why people make financial decisions — not simply what they know about finance.">
      <h2 className="display max-w-[1100px] text-[clamp(44px,6vw,104px)]">
        Errata: <Accent>the mistakes we study.</Accent>
      </h2>
      <table className="mt-12 w-full border-collapse text-left">
        <caption className="mono mb-2 text-left text-mute">Table 2 — Areas of investigation</caption>
        <thead>
          <tr className="mono rule-strong border-y text-mute">
            <th scope="col" className="w-[90px] py-2 font-normal">Ref.</th>
            <th scope="col" className="py-2 font-normal">Area</th>
            <th scope="col" className="hidden py-2 font-normal md:table-cell">Question</th>
          </tr>
        </thead>
        <tbody>
          {researchAreas.map((r) => (
            <tr key={r.code} className="rule border-b align-baseline">
              <td className="mono py-4 text-pen">{r.code}</td>
              <th scope="row" className="py-4 pr-6 text-[clamp(20px,2vw,30px)] font-[650] tracking-[-0.015em]">
                {r.t}
                <p className="mt-1 text-[15px] font-normal tracking-normal text-mute md:hidden">{r.d}</p>
              </th>
              <td className="hidden py-4 text-[16px] text-mute md:table-cell">{r.d}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-8 flex flex-wrap gap-3">
        <Pill href="/research" variant="ink">Read about the research</Pill>
        <Pill href="/research#exhibit" variant="ghost">Try the bias experiment</Pill>
      </div>
    </Section>
  );
}

/** §06 — youth leadership, with field photographs. */
function Youth() {
  return (
    <Section n="06" title="Youth leadership" className="py-[clamp(80px,10vw,150px)]" margin="GCL's youth-led structure is a defining institutional characteristic.">
      <h2 className="display text-[clamp(48px,7vw,124px)] leading-[1.05]">
        Young people are <Strike wrong="beneficiaries." right="leaders." />
      </h2>
      <p className="mt-10 max-w-[760px] text-[clamp(18px,1.5vw,21px)] leading-[1.55]">
        GCL does not view young people only as recipients of education. It recognizes them as <strong>researchers, educators, organizers, leaders</strong> and <strong>contributors to societal development</strong> — and gives them real institutional responsibility.
      </p>
      <ul className="mt-10 flex flex-wrap gap-2">
        {youthRoles.map((r) => (
          <li key={r} className="border border-ink/25 px-3 py-1.5 text-[14px]">
            {r}
          </li>
        ))}
      </ul>

      <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <Figure n={2} caption="A GCL educator teaching the types of income." className="col-span-2 md:col-span-2">
          <img src={imgSpeaker} alt="A GCL educator presenting to a classroom" loading="lazy" className="aspect-[4/3] w-full object-cover" />
        </Figure>
        <Figure n={3} caption="Volunteers after a session.">
          <img src={imgTrio} alt="Three GCL volunteers" loading="lazy" className="aspect-[3/4] w-full object-cover" />
        </Figure>
        <Figure n={4} caption="Following a session online.">
          <img src={imgLaptop} alt="A student following a GCL session on a laptop" loading="lazy" className="aspect-[3/4] w-full object-cover" />
        </Figure>
        <Figure n={5} caption="Secondary school students working through GCL materials." className="col-span-2">
          <img src={imgKids3} alt="Secondary school students in a classroom" loading="lazy" className="aspect-[16/9] w-full object-cover" />
        </Figure>
        <Figure n={6} caption="A full classroom during a school session." className="col-span-2">
          <img src={imgPanorama} alt="A classroom full of students" loading="lazy" className="aspect-[16/9] w-full object-cover" />
        </Figure>
      </div>
    </Section>
  );
}

/** §07 — what makes GCL different. */
function Different() {
  return (
    <Section n="07" title="Distinction" dark className="py-[clamp(80px,10vw,150px)]" margin="How GCL differs from organizations that only run financial literacy workshops.">
      <h2 className="display max-w-[1100px] text-[clamp(44px,6vw,104px)]">
        Seven ways GCL is <span className="serif italic text-signal">not generic.</span>
      </h2>
      <table className="mt-12 w-full border-collapse text-left">
        <caption className="mono mb-2 text-left text-paper/50">Table 3 — Dimension / GCL&apos;s approach</caption>
        <tbody>
          {differentiators.map(([d, a], i) => (
            <tr key={d} className="border-t border-paper/20 align-baseline last:border-b">
              <td className="mono w-[48px] py-5 text-signal">{String(i + 1).padStart(2, '0')}</td>
              <th scope="row" className="w-[30%] py-5 pr-6 text-[clamp(20px,2vw,30px)] font-[650] tracking-[-0.015em]">
                {d}
              </th>
              <td className="py-5 text-[16px] leading-relaxed text-paper/70">{a}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

/** §08 — partners and engagement, footnoted for accuracy. */
function Relationships() {
  return (
    <Section n="08" title="Partners & engagement" className="py-[clamp(80px,10vw,150px)]" margin="Each relationship is described individually and accurately.">
      <h2 className="display max-w-[1000px] text-[clamp(44px,6vw,104px)]">
        Across education, philanthropy, development <Accent>and finance.</Accent>
      </h2>
      <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5">
        {relationships.map((r) => (
          <li key={r.name} className="rule border-t py-6 pr-6 sm:border-l sm:pl-5 lg:[&:nth-child(5n+1)]:border-l-0 lg:[&:nth-child(5n+1)]:pl-0">
            <div className="mono mb-6 text-pen">
              {r.kind === 'partner' ? 'Partner' : 'Engagement'}
              {r.kind === 'engagement' && <Fn n={1} />}
            </div>
            <div className="text-[clamp(26px,2.4vw,38px)] font-[720] leading-none tracking-[-0.02em]">{r.name}</div>
            <div className="mt-2 text-[14px] text-mute">{r.detail}</div>
          </li>
        ))}
      </ul>
      <Footnotes
        notes={[
          <>
            Engagement, interaction or recognition reported by GCL. These relationships are informal and are not a formal partnership, endorsement, sponsorship or affiliation. Only Peshraft is a formal partner.
          </>,
        ]}
      />
    </Section>
  );
}

/** §09 — the record and the plan, visibly kept apart. */
function Ledger() {
  return (
    <Section n="09" title="Record & direction" className="py-[clamp(80px,10vw,150px)]" margin="Achievements are checked. Planned priorities are left open — they are direction, not results.">
      <h2 className="display max-w-[1100px] text-[clamp(44px,6vw,104px)]">
        What is done. <Accent>What comes next.</Accent>
      </h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div>
          <div className="mono rule-strong mb-2 border-b pb-2">The record</div>
          <ul>
            {achievements.map((a) => (
              <li key={a} className="rule flex gap-4 border-b py-4 text-[17px] leading-snug">
                <Check done />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mono rule-strong mb-2 border-b pb-2">The plan</div>
          <ul>
            {priorities.slice(0, 6).map((p) => (
              <li key={p} className="rule flex gap-4 border-b py-4 text-[17px] leading-snug text-ink/80">
                <Check done={false} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-3">
        <Pill href="/get-involved" variant="ink">Help write the next line</Pill>
        <Pill href="/team" variant="ghost">Meet the team</Pill>
      </div>
    </Section>
  );
}

export function Home() {
  usePageMeta('');
  return (
    <>
      <Hero />
      <Problem />
      <Barriers />
      <Contents />
      <Olympiad />
      <Research />
      <Youth />
      <Different />
      <Relationships />
      <Ledger />
      <section className="gutter pb-24">
        <Figure n={7} caption="The GCL team, together after an event.">
          <img src={imgSelfie} alt="GCL volunteers taking a group selfie" loading="lazy" className="aspect-[21/9] w-full object-cover" />
        </Figure>
      </section>
    </>
  );
}

export default Home;
