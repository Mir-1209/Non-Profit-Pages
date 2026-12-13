import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { photos } from '../config/gallery';

/**
 * The record. A pinned section: scrolling slides every GCL photograph past —
 * each one once — while the count of students taught climbs to 2,400+.
 * Photos get slightly different grades so they read as separate sessions.
 */
const TARGET = 2400;

const GRADES = [
  'saturate(0.82) contrast(1.06) brightness(0.9)', // neutral
  'sepia(0.2) saturate(1.02) hue-rotate(-8deg) brightness(0.94)', // warm
  'saturate(0.78) hue-rotate(10deg) contrast(1.08) brightness(0.9)', // cool
  'saturate(0.7) contrast(0.94) brightness(1.0)', // soft
  'sepia(0.1) saturate(0.9) contrast(1.1) brightness(0.88)', // deep warm
];

export function ImpactReel() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [count, setCount] = useState(reduce ? TARGET : 0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const t = Math.min(1, Math.max(0, (p - 0.04) / 0.9));
    setCount(Math.round(TARGET * t));
  });

  const done = count >= TARGET;

  return (
    <section ref={section} id="record" className="relative bg-void" style={{ height: reduce ? 'auto' : '420vh' }} aria-label="2,400+ students taught">
      <div className={`${reduce ? 'py-20' : 'sticky top-0 h-[100svh]'} flex flex-col justify-center overflow-hidden pt-[60px]`}>
        <div className="gutter mb-8 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-[300px] text-[15px] leading-relaxed text-dim">Every photograph is a GCL session.</p>
          <div className="text-right">
            <div className="display crt text-[clamp(48px,8vw,136px)] tabular-nums leading-none">
              {count.toLocaleString('en-US')}
              {done ? '+' : ''}
            </div>
            <div className="mono mt-2 text-[10.5px] text-dim">students taught</div>
          </div>
        </div>

        <motion.div ref={track} style={reduce ? undefined : { x }} className={`flex items-center gap-5 pl-[var(--gutter)] pr-[30vw] ${reduce ? 'overflow-x-auto' : ''}`}>
          {photos.map((p, i) => (
            <figure key={p.file} className={`shrink-0 ${i % 2 ? 'mt-[6vh]' : 'mb-[6vh]'}`}>
              <img
                data-raw
                src={p.src}
                alt={p.alt}
                loading={i < 6 ? 'eager' : 'lazy'}
                decoding="async"
                className={`w-auto rounded-[4px] object-cover ${i % 3 === 0 ? 'h-[46vh]' : i % 3 === 1 ? 'h-[38vh]' : 'h-[42vh]'}`}
                style={{ filter: GRADES[i % GRADES.length] }}
              />
              <figcaption className="mono mt-2.5 text-[10px] normal-case tracking-[0.02em] text-faint">{p.caption}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
