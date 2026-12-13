import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { photos } from '../config/gallery';

/**
 * The record: several rows of GCL photographs sliding in opposite directions
 * as you scroll. Photos recur across rows, but each row uses a different
 * order, crop and grade so repeats aren't obvious. No text — just the work.
 */

const GRADES = [
  'saturate(0.82) contrast(1.06) brightness(0.9)',
  'sepia(0.2) saturate(1.02) hue-rotate(-8deg) brightness(0.94)',
  'saturate(0.76) hue-rotate(10deg) contrast(1.08) brightness(0.9)',
  'saturate(0.7) contrast(0.94) brightness(1)',
  'sepia(0.1) saturate(0.9) contrast(1.1) brightness(0.86)',
  'grayscale(0.35) contrast(1.05) brightness(0.92)',
];
const SHAPES = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-[16/10]', 'aspect-square', 'aspect-[5/4]', 'aspect-[16/9]'];
const FOCUS = ['50% 50%', '30% 40%', '70% 45%', '50% 30%', '40% 60%', '60% 50%'];
// Each row slides its own way over the scroll.
const ROWS = [
  { offset: 0, from: '0%', to: '-38%' },
  { offset: 5, from: '-40%', to: '-2%' },
  { offset: 9, from: '-6%', to: '-44%' },
  { offset: 3, from: '-36%', to: '0%' },
];

function Row({ r, progress }: { r: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const cfg = ROWS[r];
  const x = useTransform(progress, [0, 1], [cfg.from, cfg.to]);
  // Neighbouring rows never share photos: row r uses set r, then the set
  // two rows away, then set r again in a new order — repeats sit far apart.
  const set = (k: number) => photos.filter((_, i) => i % ROWS.length === k);
  const rot = <T,>(l: T[], by: number) => l.map((_, i) => l[(i + by) % l.length]);
  const own = set(r);
  const far = set((r + 2) % ROWS.length);
  const items = [...own, ...rot(far, cfg.offset % Math.max(1, far.length)), ...rot(own, Math.ceil(own.length / 2))];
  return (
    <motion.div style={reduce ? undefined : { x }} className="flex w-max items-center gap-3 sm:gap-4">
      {items.map((p, k) => {
        const v = (k + r * 3) % 6;
        return (
          <img
            key={`${r}-${k}`}
            data-raw
            src={p.src}
            alt=""
            loading="lazy"
            decoding="async"
            className={`h-[17vh] w-auto shrink-0 rounded-[3px] object-cover sm:h-[21vh] ${SHAPES[(k * 5 + r) % SHAPES.length]}`}
            style={{ filter: GRADES[v], objectPosition: FOCUS[(k + r) % FOCUS.length] }}
          />
        );
      })}
    </motion.div>
  );
}

export function ImpactReel() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <section ref={ref} id="record" className="relative overflow-hidden bg-void py-[10vh]" aria-label="Photographs from GCL sessions">
      <div className="space-y-3 sm:space-y-4" aria-hidden="true">
        {ROWS.map((_, r) => (
          <Row key={r} r={r} progress={scrollYProgress} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[10vw] bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[10vw] bg-gradient-to-l from-void to-transparent" />
    </section>
  );
}
