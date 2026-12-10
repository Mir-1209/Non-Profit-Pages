import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { barriers } from '../config/content';
import { EASE, EASE_IN_OUT } from './primitives';

/**
 * The mission, told with the editor's pen: a pinned section in which each
 * barrier to financial education is struck out as you scroll, until the
 * sentence resolves to "nothing".
 */
export function Barriers() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [struck, setStruck] = useState(reduce ? barriers.length + 1 : 0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setStruck(Math.min(barriers.length + 1, Math.floor(p * (barriers.length + 1.6))));
  });

  const done = struck > barriers.length;

  return (
    <section ref={ref} className="on-dark relative bg-ink text-paper" style={{ height: reduce ? 'auto' : '320vh' }} aria-label="Our mission">
      <div className={`${reduce ? '' : 'sticky top-0'} gutter flex min-h-[100svh] flex-col justify-center py-24`}>
        <div className="mono mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-paper/25 py-2.5">
          <span className="text-signal">§ 02 — Mission</span>
          <span className="text-paper/55">Financial education without barriers</span>
          <span className="tabular text-paper/55">
            Barriers removed: {Math.min(struck, barriers.length)}/{barriers.length}
          </span>
        </div>

        <p className="display max-w-[1200px] text-[clamp(34px,5vw,84px)]">
          A young person&apos;s access to financial education should depend on
        </p>

        <ul className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
          {barriers.map((b, i) => {
            const isStruck = struck > i;
            return (
              <li key={b.word} className="border-b border-paper/15 py-3">
                <div className="flex items-baseline gap-4">
                  <span className="mono w-8 shrink-0 text-paper/40">0{i + 1}</span>
                  <span className="relative inline-block">
                    <motion.span
                      className="display inline-block text-[clamp(38px,5.4vw,92px)]"
                      animate={{ opacity: isStruck ? 0.3 : 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      {b.word}
                    </motion.span>
                    <motion.span
                      aria-hidden="true"
                      className="strike-line"
                      style={{ rotate: i % 2 ? 1.5 : -2 }}
                      initial={false}
                      animate={{ scaleX: isStruck ? 1 : 0 }}
                      transition={{ duration: 0.55, ease: EASE_IN_OUT }}
                    />
                  </span>
                </div>
                <p className="ml-12 mt-1 max-w-[460px] text-[14px] leading-relaxed text-paper/55">{b.note}</p>
              </li>
            );
          })}
        </ul>

        <motion.p
          className="mt-10 flex flex-wrap items-baseline gap-x-5"
          initial={false}
          animate={{ opacity: done ? 1 : 0, y: done ? 0 : 20 }}
          transition={{ duration: 0.8, ease: EASE }}
          aria-live="polite"
        >
          <span className="serif text-[clamp(56px,8vw,140px)] italic leading-none text-signal">‸ nothing.</span>
          <span className="max-w-[420px] text-[16px] leading-relaxed text-paper/70">
            Geography, background and the availability of schools should never decide who gets to understand money.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
