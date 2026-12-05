import { useState } from 'react';
import { motion } from 'framer-motion';
import { EXPLORATION_DOMAINS } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ExploringSection() {
  const [activeId, setActiveId] = useState<string>(EXPLORATION_DOMAINS[0].id);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="relative border-t border-[#161616] bg-[#030303] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 grid grid-cols-1 gap-8 border-b border-[#1A1A1A] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em]">
              <span className="text-[#E2E2E2] glow-label">03</span>
              <span className="text-[#3A3A3A]">//</span>
              <h2 id="exploring-heading" className="text-[#F5F5F5] glow-label">
                CURRENTLY EXPLORING
              </h2>
            </div>
            <p className="mt-5 font-sans text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#F5F5F5] glow-heading sm:text-4xl lg:text-5xl">
              A live development log of tools, disciplines, and active
              curiosities.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono text-[11px] leading-relaxed text-[#727272]">
              No synthetic percentages or inflated ratings — simply the living
              stack I build with, study, and experiment across today.
            </p>
          </div>
        </div>

        {/* Live Development Log Rows */}
        <div className="divide-y divide-[#181818] border-b border-[#181818]">
          {EXPLORATION_DOMAINS.map((domain, idx) => {
            const isActive = activeId === domain.id;
            return (
              <motion.div
                key={domain.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.04 }}
                onMouseEnter={() => setActiveId(domain.id)}
                onFocus={() => setActiveId(domain.id)}
                tabIndex={0}
                className={`group grid grid-cols-1 gap-6 py-8 transition-all duration-300 sm:px-5 lg:grid-cols-12 lg:items-center lg:gap-8 ${
                  isActive
                    ? 'bg-[#080808] shadow-[inset_2px_0_0_rgba(255,255,255,0.75)]'
                    : 'hover:bg-[#060606]'
                }`}
              >
                {/* Domain Identity */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em]">
                    <span
                      className={
                        isActive ? 'text-[#FFFFFF] glow-label' : 'text-[#555555]'
                      }
                    >
                      LOG // {domain.index}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] glow-dot"
                      />
                    )}
                  </div>
                  <h3 className="mt-2 font-sans text-xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
                    {domain.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#666666]">
                    {domain.subtitle}
                  </p>
                </div>

                {/* Active Technologies / Interests */}
                <div className="lg:col-span-5">
                  <ul
                    aria-label={`${domain.title} technologies`}
                    className="flex flex-wrap gap-2"
                  >
                    {domain.items.map((item) => (
                      <li
                        key={item}
                        className={`border px-3 py-1.5 font-mono text-xs tracking-[0.06em] transition-colors ${
                          isActive
                            ? 'border-[#FFFFFF]/25 bg-[#0F0F0F] text-[#F5F5F5]'
                            : 'border-[#1C1C1C] bg-[#060606] text-[#A8A8A8]'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Honest Development Note */}
                <div className="lg:col-span-4">
                  <p
                    className={`text-xs leading-[1.75] transition-colors sm:text-sm ${
                      isActive ? 'text-[#B2B2B2]' : 'text-[#6E6E6E]'
                    }`}
                  >
                    {domain.logNote}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
