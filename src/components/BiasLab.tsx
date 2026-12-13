import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { EASE } from './primitives';

type Question = {
  id: string;
  prompt: string;
  a: string;
  b: string;
  /** Which answer most people give. */
  common: 'a' | 'b';
  bias: string;
  explain: string;
  lesson: string;
};

const QUESTIONS: Question[] = [
  {
    id: 'present',
    prompt: 'Someone offers you $100 today — or $110 in one week.',
    a: '$100 today',
    b: '$110 next week',
    common: 'a',
    bias: 'Present bias',
    explain:
      'Waiting seven days earns you 10%. Repeated weekly for a year, that is a return of over 14,000%. Our brains overweight “now” so heavily that most people still take the $100.',
    lesson: 'Automate the patient choice before the impatient you shows up.',
  },
  {
    id: 'loss',
    prompt: 'A coin flip: heads, you win $150. Tails, you lose $100.',
    a: 'Flip the coin',
    b: 'Walk away',
    common: 'b',
    bias: 'Loss aversion',
    explain:
      'On average the bet pays +$25 per flip — yet most people refuse it. Losses feel roughly twice as painful as equal gains feel good (Kahneman & Tversky, 1979).',
    lesson: 'Judge a decision by its expected value, not by how the worst case feels.',
  },
  {
    id: 'sunk',
    prompt: 'You paid $40 for a concert ticket. The day comes; you are exhausted and it is pouring with rain.',
    a: 'Go anyway — I paid',
    b: 'Stay home',
    common: 'a',
    bias: 'Sunk-cost fallacy',
    explain:
      'The $40 is gone whichever you choose. The only real question is which evening you would rather have — but the money already spent pulls most of us out the door.',
    lesson: 'Past spending is not a reason. Decide on what happens next.',
  },
];

/** A three-question interactive: meet the biases that run your wallet. */
export function BiasLab() {
  const [answers, setAnswers] = useState<Record<string, 'a' | 'b'>>({});
  const [idx, setIdx] = useState(0);
  const q = QUESTIONS[idx];
  const answered = answers[q.id];
  const matched = Object.entries(answers).filter(([id, v]) => QUESTIONS.find((x) => x.id === id)?.common === v).length;
  const done = Object.keys(answers).length === QUESTIONS.length;

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <div className="mono mb-6 text-mint">Exhibit A — Test yourself</div>
        <h2 className="display crt text-[clamp(32px,4.1vw,52px)]">Your brain on money.</h2>
        <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-dim">Three classic decisions from behavioral economics. Answer honestly.</p>
        <div className="mt-10 flex gap-2" role="tablist" aria-label="Questions">
          {QUESTIONS.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={`mono border px-4 py-2 transition-colors ${i === idx ? 'border-mint bg-mint text-void' : 'rule text-dim hover:border-mint'}`}
            >
              {String(i + 1).padStart(2, '0')} {answers[x.id] ? '●' : '○'}
            </button>
          ))}
        </div>
        <AnimatePresence>
          {done && (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-[440px] text-[19px] leading-snug text-phos">
              You chose with the majority on {matched} of {QUESTIONS.length}. {matched > 0 ? 'That gap between knowing and doing is what GCL studies.' : 'Rare. Most people do not.'}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="win relative min-h-[520px] overflow-hidden bg-black p-6 text-fg sm:p-10" role="tabpanel" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id + (answered ?? '')}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex h-full flex-col"
          >
            <div className="mono text-faint">
              Question {idx + 1} / {QUESTIONS.length}
            </div>
            <p className="display-n mt-5 text-[clamp(26px,2.6vw,40px)]">{q.prompt}</p>

            {!answered ? (
              <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                {(['a', 'b'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setAnswers((s) => ({ ...s, [q.id]: k }))}
                    className="group relative overflow-hidden border border-[var(--line-strong)] p-6 text-left transition-colors hover:text-void"
                  >
                    <span className="absolute inset-0 translate-y-full bg-mint transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                    <span className="mono relative block opacity-60">Option {k.toUpperCase()}</span>
                    <span className="display-n relative mt-2 block text-[26px]">{k === 'a' ? q.a : q.b}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-8 flex flex-1 flex-col">
                <div className="mono text-mint">
                  You chose “{answered === 'a' ? q.a : q.b}” · {answered === q.common ? 'the majority choice' : 'the minority choice'}
                </div>
                <div className="display crt mt-3 text-[clamp(32px,4vw,60px)]">{q.bias}</div>
                <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-dim">{q.explain}</p>
                <p className="mt-6 text-[19px] text-phos">→ {q.lesson}</p>
                <div className="mt-auto flex gap-3 pt-8">
                  {idx < QUESTIONS.length - 1 ? (
                    <button type="button" onClick={() => setIdx(idx + 1)} className="pill btn-phos px-6 py-3 text-[12px]">
                      Next question →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        setIdx(0);
                      }}
                      className="pill btn-ghost px-6 py-3 text-[12px]"
                    >
                      Start again
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
