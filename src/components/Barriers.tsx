import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { barriers } from '../config/content';
import { EASE } from './primitives';

/**
 * The mission as a terminal process: scrolling runs it, removing one barrier
 * to financial education at a time until access depends on nothing.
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
  const blocks = 32;
  const filled = Math.round((pct / 100) * blocks);

  return (
    <section ref={ref} className="relative bg-black" style={{ height: reduce ? 'auto' : '300vh' }} aria-label="Our mission">
      <div className={`${reduce ? '' : 'sticky top-0'} gutter flex min-h-[100svh] flex-col justify-center py-[90px]`}>
        <div className="win relative mx-auto w-full max-w-[1100px] overflow-hidden">
          <div className="win-title flex items-center justify-between px-3 py-1.5">
            <span className="mono text-[11px] normal-case tracking-[0.04em]">C:\GCL\mission.exe</span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="win-btn">_</span>
              <span className="win-btn">×</span>
            </span>
          </div>
          <div className="relative bg-black p-5 font-mono sm:p-10">
            <div className="scanlines absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative">
              <div className="text-[13px] text-faint">C:\GCL&gt; mission --remove-barriers</div>
              <p className="display crt mt-6 text-[clamp(26px,3.6vw,56px)]">Access to financial education should depend on</p>

              <ul className="mt-8 space-y-2.5 text-[clamp(13px,1.2vw,15px)]">
                {barriers.map((b, i) => {
                  const off = struck > i;
                  return (
                    <li key={b.word} className="grid grid-cols-[64px_1fr] gap-3 sm:grid-cols-[80px_200px_1fr]">
                      <span className={off ? 'text-mint' : 'text-faint'}>{off ? '[ OK ]' : '[ .. ]'}</span>
                      <span className="relative inline-block w-fit">
                        <motion.span className="text-[clamp(16px,1.6vw,20px)] font-display font-[700] uppercase text-fg" animate={{ opacity: off ? 0.35 : 1 }}>
                          {b.word}
                        </motion.span>
                        <motion.span aria-hidden="true" className="strike-line" initial={false} animate={{ scaleX: off ? 1 : 0 }} transition={{ duration: 0.45 }} />
                      </span>
                      <span className="col-span-2 text-dim sm:col-span-1">{b.note}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 text-[13px] text-dim">
                <span className="text-mint">[{'█'.repeat(filled)}</span>
                <span className="text-faint">{'░'.repeat(blocks - filled)}]</span> <span className="tabular">{pct}%</span>
              </div>

              <motion.div
                className="mt-8 border-t border-[var(--line)] pt-6"
                initial={false}
                animate={{ opacity: done ? 1 : 0.15 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-live="polite"
              >
                <span className="display crt text-[clamp(40px,6.5vw,104px)]">Nothing.</span>
                <span className="blink ml-2 text-[clamp(40px,6.5vw,104px)] text-mint">▌</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
