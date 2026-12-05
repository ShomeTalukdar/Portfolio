import { useState } from 'react';
import { motion } from 'framer-motion';
import { IDENTITY, JOURNEY_STAGES } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function JourneySection() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative border-t border-[#161616] bg-[#030303] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Strip */}
        <div className="mb-16 flex flex-wrap items-center justify-between gap-4 border-b border-[#191919] pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em]">
            <span className="text-[#E2E2E2] glow-label">01</span>
            <span className="text-[#3A3A3A]">//</span>
            <h2 id="journey-heading" className="text-[#F5F5F5] glow-label">
              THE JOURNEY — HOW IT STARTED
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C5C5C]">
            EVOLUTION.LOG // 05 PHASES
          </span>
        </div>

        {/* Rich Editorial Intro + Left/Right Asymmetric Split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Narrative Column (4 cols) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-sans text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-[#F5F5F5] glow-heading sm:text-5xl">
                CURIOSITY
                <br />
                <span className="text-[#787878]">IN MOTION.</span>
              </p>

              <p className="mt-6 text-sm leading-[1.85] text-[#8E8E8E] sm:text-base">
                {IDENTITY.name} — second-year Computer Science Engineering
                student. Every discipline I explore feeds the next: logic leads
                to interfaces, interfaces lead to interactive products, and
                curiosity keeps pushing into AI and real-time 3D worlds.
              </p>

              {/* Quiet Dossier Metadata Block */}
              <div className="mt-10 border border-[#1B1B1B] bg-[#070707] p-5 font-mono text-[11px] glow-panel">
                <div className="flex items-center justify-between border-b border-[#161616] pb-3 text-[10px] tracking-[0.2em] text-[#666666]">
                  <span>SUBJECT PROFILE</span>
                  <span className="text-[#CFCFCF]">CSE · YEAR 02</span>
                </div>
                <dl className="mt-4 space-y-3 text-[#9A9A9A]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5A5A5A]">IDENTITY</dt>
                    <dd className="text-[#EAEAEA]">{IDENTITY.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5A5A5A]">GITHUB</dt>
                    <dd>
                      <a
                        href={IDENTITY.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#DCDCDC] underline decoration-[#2E2E2E] underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                      >
                        @{IDENTITY.handle}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5A5A5A]">ACTIVE PHASE</dt>
                    <dd className="text-[#EAEAEA]">
                      {JOURNEY_STAGES[activeStage].index} // {JOURNEY_STAGES[activeStage].title}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Right Luminous Vertical Timeline (8 cols) */}
          <div className="relative lg:col-span-8">
            {/* Vertical Spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[11px] top-4 w-px bg-gradient-to-b from-[#FFFFFF]/35 via-[#242424] to-[#121212] sm:left-[15px]"
            />

            <ol className="space-y-8 sm:space-y-10">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                const binaryCode = (idx + 1).toString(2).padStart(5, '0');
                return (
                  <motion.li
                    key={stage.index}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: idx * 0.05 }}
                    onMouseEnter={() => setActiveStage(idx)}
                    onFocus={() => setActiveStage(idx)}
                    className="relative pl-10 sm:pl-14"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[7px] top-7 h-[9px] w-[9px] rounded-full border transition-all duration-300 sm:left-[11px] ${
                        isActive
                          ? 'border-[#FFFFFF] bg-[#FFFFFF] glow-dot'
                          : 'border-[#444444] bg-[#030303]'
                      }`}
                    />

                    <div
                      tabIndex={0}
                      className={`border p-6 transition-all duration-300 sm:p-8 ${
                        isActive
                          ? 'border-[#FFFFFF]/22 bg-[#080808] glow-panel'
                          : 'border-[#181818] bg-[#050505] hover:border-[#2A2A2A]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em]">
                        <div className="flex items-center gap-3">
                          <span className="text-[#E0E0E0]">{stage.code}</span>
                          <span className="text-[#3A3A3A]">·</span>
                          <span className="text-[#727272]">{stage.tag}</span>
                        </div>
                        <span className="text-[#444444]">{binaryCode}</span>
                      </div>

                      <h3 className="mt-4 font-sans text-2xl font-medium tracking-[-0.025em] text-[#F5F5F5] glow-heading sm:text-3xl">
                        {stage.title}
                      </h3>

                      <p className="mt-3.5 max-w-2xl text-sm leading-[1.8] text-[#949494] sm:text-base">
                        {stage.description}
                      </p>

                      <ul
                        aria-label={`${stage.title} focus areas`}
                        className="mt-6 flex flex-wrap gap-2 border-t border-[#161616] pt-4"
                      >
                        {stage.artifacts.map((artifact) => (
                          <li
                            key={artifact}
                            className="border border-[#1E1E1E] bg-[#0B0B0B] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#A2A2A2]"
                          >
                            {artifact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
