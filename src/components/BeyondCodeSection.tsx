import { useState } from 'react';
import { motion } from 'framer-motion';
import { CREATIVE_DISCIPLINES } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function BeyondCodeSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const reducedMotion = useReducedMotion();
  const active = CREATIVE_DISCIPLINES[selectedIdx];

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative border-t border-white/25 bg-[#000000] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-white/25 pb-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#FFFFFF]">
              <span className="glow-label">04</span>
              <span>//</span>
              <h2 id="beyond-heading" className="glow-label">
                BEYOND THE CODE
              </h2>
            </div>
            <p className="mt-5 max-w-3xl font-sans text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#FFFFFF] glow-heading sm:text-4xl lg:text-5xl">
              Software is only half the picture. I care deeply about visual
              design, storytelling, graphics, and the complete human experience.
            </p>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#FFFFFF]">
            08 CREATIVE FACETS
          </span>
        </div>

        {/* Interactive Multidisciplinary Grid + Sticky Editorial Lens */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: 2-Column Tactile Typographic Matrix */}
          <div
            role="tablist"
            aria-label="Creative disciplines beyond code"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7"
          >
            {CREATIVE_DISCIPLINES.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.03 }}
                  onClick={() => setSelectedIdx(idx)}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`group flex cursor-pointer flex-col justify-between border p-5 text-left transition-all duration-300 sm:p-6 ${
                    isSelected
                      ? 'border-white bg-[#FFFFFF] text-[#000000]'
                      : 'border-white/30 bg-[#000000] text-[#FFFFFF] hover:border-white'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                    <span>{item.index}</span>
                    <span>{item.aspect}</span>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-sans text-lg font-medium tracking-[-0.02em] sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right 5 Columns: Sticky Editorial Lens */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-white/40 bg-[#000000] p-7 text-[#FFFFFF] glow-panel sm:p-9 lg:sticky lg:top-24 lg:min-h-[420px]">
              <div>
                <div className="flex items-center justify-between border-b border-white/25 pb-4 font-mono text-[10px] tracking-[0.22em]">
                  <span>DISCIPLINE LENS</span>
                  <span>{active.aspect}</span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-6 font-sans text-7xl font-bold leading-none tracking-[-0.05em] text-[#FFFFFF] glow-heading sm:text-8xl"
                >
                  {active.index}
                </div>

                <h3 className="mt-3 font-sans text-2xl font-medium tracking-[-0.025em] text-[#FFFFFF] glow-heading sm:text-3xl">
                  {active.title}
                </h3>

                <p className="mt-5 text-sm leading-[1.85] text-[#FFFFFF] sm:text-base">
                  {active.description}
                </p>
              </div>

              <div className="mt-10 border-t border-white/25 pt-5">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#FFFFFF]">
                  CORE FOCUS
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="border border-white/40 bg-[#000000] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#FFFFFF]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
