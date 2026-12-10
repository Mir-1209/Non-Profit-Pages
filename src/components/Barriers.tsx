import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { barriers } from '../config/content';
import { EASE, Sparkle } from './primitives';

/**
 * The mission as a 2000s setup wizard: scrolling runs the "installer",
 * which removes one barrier to financial education at a time until access
 * depends on nothing.
 */
export function Barriers() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const total = barriers.length;
  const [struck, setStruck] = useState(reduce ? total + 1 : 0);
  const [pct, setPct] = useState(reduce ? 100 : 0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setStruck(Math.min(total + 1, Math.floor(p * (total + 1.6))));
    setPct(Math.min(100, Math.round(p * 118)));
  });

  const done = struck > total;

  return (
    <section ref={ref} className="sky relative" style={{ height: reduce ? 'auto' : '320vh' }} aria-label="Our mission">
      <div className={`${reduce ? '' : 'sticky top-0'} gutter flex min-h-[100svh] flex-col justify-center py-[90px]`}>
        <div className="win mx-auto w-full max-w-[1100px]">
          <div className="win-title flex items-center justify-between px-3 py-1.5">
            <span className="pixel flex items-center gap-2 text-[14px] normal-case">
              <Sparkle className="h-4 w-4 text-lime" /> Setup Wizard — Financial education without barriers
            </span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="win-btn">_</span>
              <span className="win-btn close">×</span>
            </span>
          </div>
          <div className="grid md:grid-cols-[220px_1fr]">
            {/* Wizard side panel */}
            <div className="hidden flex-col justify-between bg-[linear-gradient(180deg,#1d63e6,#0a2a7a)] p-6 text-white md:flex">
              <div className="pixel text-[14px] normal-case leading-snug">
                GCL Mission
                <br />
                Installer v{new Date().getFullYear()}
              </div>
              <div className="space-y-3">
                <Sparkle className="h-10 w-10 text-lime" />
                <Sparkle className="ml-10 h-6 w-6 text-pink" delay={0.8} />
              </div>
            </div>
            <div className="p-5 sm:p-8">
              <div className="pixel text-[13px] normal-case text-pen">Step 2 of 9 — Our mission</div>
              <p className="display mt-3 text-[clamp(28px,3.6vw,56px)]">A young person&apos;s access to financial education should depend on…</p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {barriers.map((b, i) => {
                  const isStruck = struck > i;
                  return (
                    <li key={b.word} className={`flex items-start gap-3 rounded-[6px] border-2 p-3 transition-colors ${isStruck ? 'border-[#2fae2f]/50 bg-[#eaffea]' : 'border-ink/15 bg-white'}`}>
                      <span
                        className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-[3px] border-2 text-[12px] text-white ${isStruck ? 'border-[#1d8a1d] bg-[#2fae2f]' : 'border-ink/40 bg-white'}`}
                        aria-hidden="true"
                      >
                        {isStruck ? '✓' : ''}
                      </span>
                      <span className="min-w-0">
                        <span className="relative inline-block">
                          <motion.span className="text-[clamp(22px,2.4vw,34px)] font-[800] tracking-[-0.03em]" animate={{ opacity: isStruck ? 0.4 : 1 }}>
                            {b.word}
                          </motion.span>
                          <motion.span aria-hidden="true" className="strike-line" initial={false} animate={{ scaleX: isStruck ? 1 : 0 }} transition={{ duration: 0.45 }} />
                        </span>
                        <span className="block text-[13px] leading-snug text-mute">{isStruck ? 'Removed ✓ ' : ''}{b.note}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6">
                <div className="pixel mb-1 flex justify-between text-[13px] normal-case text-ink/70">
                  <span>Removing barriers…</span>
                  <span className="tabular">{pct}%</span>
                </div>
                <div className="xp-progress h-6">
                  <span style={{ width: `${pct}%` }} />
                </div>
              </div>

              <motion.div
                className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border-2 border-pen bg-paper-2 p-4"
                initial={false}
                animate={{ opacity: done ? 1 : 0.25, scale: done ? 1 : 0.98 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-live="polite"
              >
                <span className="display text-[clamp(30px,4vw,60px)]">
                  …<span className="serif text-pink"> nothing.</span>
                </span>
                <span className="max-w-[360px] text-[14px] leading-relaxed text-mute">
                  Installation complete. Geography, background, fees and missing schools should never decide who gets to understand money.
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
