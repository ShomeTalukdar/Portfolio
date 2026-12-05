import { motion } from 'framer-motion';
import { NEXT_CHAPTER_GOALS } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function NextChapterSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="next"
      aria-labelledby="next-heading"
      className="relative border-t border-[#161616] bg-[#030303] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1A1A] pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em]">
            <span className="text-[#E2E2E2] glow-label">05</span>
            <span className="text-[#3A3A3A]">//</span>
            <h2 id="next-heading" className="text-[#F5F5F5] glow-label">
              THE NEXT CHAPTER
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C5C5C]">
            DIRECTION // GROUNDED AMBITIONS
          </span>
        </div>

        {/* Wide Editorial Lead */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-[#F5F5F5] glow-heading sm:text-5xl lg:text-6xl">
              WHERE THIS
              <br />
              <span className="text-[#787878]">IS HEADING.</span>
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.85] text-[#8E8E8E] sm:text-base">
              I am still early in my computer science journey, which is the best
              place to stay curious and deliberate. These are the directions
              guiding what I learn and build next.
            </p>
          </div>
        </div>

        {/* 6-Point Architectural Trajectory Matrix */}
        <div className="grid grid-cols-1 border-l border-t border-[#1A1A1A] md:grid-cols-2 lg:grid-cols-3">
          {NEXT_CHAPTER_GOALS.map((goal, idx) => (
            <motion.article
              key={goal.index}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="group flex flex-col justify-between border-b border-r border-[#1A1A1A] bg-[#050505] p-7 transition-all duration-300 hover:bg-[#090909] sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em]">
                  <span className="text-[#A8A8A8] transition-colors group-hover:text-[#FFFFFF] group-hover:glow-label">
                    DIR // {goal.index}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#3A3A3A] transition-all group-hover:bg-[#FFFFFF] group-hover:glow-dot" />
                </div>

                <h3 className="mt-6 font-sans text-xl font-medium leading-snug tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
                  {goal.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.8] text-[#888888] transition-colors group-hover:text-[#A4A4A4]">
                  {goal.detail}
                </p>
              </div>

              <div className="mt-8 font-mono text-[10px] tracking-[0.2em] text-[#3E3E3E] transition-colors group-hover:text-[#787878]">
                {(idx + 1).toString(2).padStart(4, '0')} · IN PROGRESS
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
