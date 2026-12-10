import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE } from './primitives';

/**
 * Inner-page opener, set like the title page of a document: a metadata row
 * (section, document type, revision), a large title and a standfirst.
 */
export function PageHero({
  n,
  label,
  title,
  intro,
  aside,
}: {
  n: string;
  label: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="gutter grid-paper pb-16 pt-[120px] md:pb-20 md:pt-[136px]">
      <div className="mono rule-strong grid grid-cols-2 gap-2 border-y py-2.5 sm:grid-cols-4">
        <span className="text-pen">§ {n}</span>
        <span>{label}</span>
        <span className="hidden sm:block">Global Capital League</span>
        <span className="hidden text-right sm:block">Rev. {new Date().getFullYear()}</span>
      </div>
      <motion.h1
        className="display mt-16 max-w-[1300px] text-[clamp(52px,8.4vw,150px)] md:mt-24"
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
      >
        {title}
      </motion.h1>
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">
        <motion.div
          className="max-w-[640px] text-[clamp(18px,1.6vw,22px)] leading-[1.5]"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        >
          {intro}
        </motion.div>
        {aside && <div className="md:justify-self-end">{aside}</div>}
      </div>
    </section>
  );
}

/** The editor's-pen accent used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="serif italic tracking-[-0.02em] text-pen">{children}</span>;
}
