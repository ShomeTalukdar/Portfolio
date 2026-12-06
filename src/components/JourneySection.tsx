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
      className="relative border-t border-white/25 bg-[#000000] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Strip */}
        <div className="mb-16 flex flex-wrap items-center justify-between gap-4 border-b border-white/25 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#FFFFFF]">
            <span className="glow-label">01</span>
            <span>//</span>
            <h2 id="journey-heading" className="glow-label">
              THE JOURNEY — HOW IT STARTED
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#FFFFFF]">
            EVOLUTION.LOG // 05 PHASES
          </span>
        </div>

        {/* Rich Editorial Intro + Left/Right Asymmetric Split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Narrative Column (4 cols) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-sans text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-[#FFFFFF] glow-heading sm:text-5xl">
                CURIOSITY
                <br />
                IN MOTION.
              </p>

              <p className="mt-6 text-sm leading-[1.85] text-[#FFFFFF] sm:text-base">
                {IDENTITY.name} — second-year Computer Science Engineering
                student. Every discipline I explore feeds the next: logic leads
                to interfaces, interfaces lead to interactive products, and
                curiosity keeps pushing into AI and real-time 3D worlds.
              </p>

              {/* Quiet Dossier Metadata Block */}
              <div className="mt-10 border border-white/30 bg-[#000000] p-5 font-mono text-[11px] text-[#FFFFFF] glow-panel">
                <div className="flex items-center justify-between border-b border-white/25 pb-3 text-[10px] tracking-[0.2em]">
                  <span>SUBJECT PROFILE</span>
                  <span>CSE · YEAR 02</span>
                </div>
                <dl className="mt-4 space-y-3">
                  <div className="flex justify-between gap-4">
                    <dt>IDENTITY</dt>
                    <dd>{IDENTITY.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>GITHUB</dt>
                    <dd>
                      <a
                        href={IDENTITY.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-white underline-offset-4"
                      >
                        @{IDENTITY.handle}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>ACTIVE PHASE</dt>
                    <dd>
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
              className="absolute bottom-6 left-[11px] top-4 w-[1.5px] bg-white/35 sm:left-[15px]"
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
                      className={`absolute left-[7px] top-7 h-[9px] w-[9px] rounded-full border border-white transition-all duration-300 sm:left-[11px] ${
                        isActive
                          ? 'bg-[#FFFFFF] glow-dot'
                          : 'bg-[#000000]'
                      }`}
                    />

                    <div
                      tabIndex={0}
                      className={`border bg-[#000000] p-6 transition-all duration-300 sm:p-8 ${
                        isActive
                          ? 'border-white glow-panel'
                          : 'border-white/30 hover:border-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] text-[#FFFFFF]">
                        <div className="flex items-center gap-3">
                          <span>{stage.code}</span>
                          <span>·</span>
                          <span>{stage.tag}</span>
                        </div>
                        <span>{binaryCode}</span>
                      </div>

                      <h3 className="mt-4 font-sans text-2xl font-medium tracking-[-0.025em] text-[#FFFFFF] glow-heading sm:text-3xl">
                        {stage.title}
                      </h3>

                      <p className="mt-3.5 max-w-2xl text-sm leading-[1.8] text-[#FFFFFF] sm:text-base">
                        {stage.description}
                      </p>

                      <ul
                        aria-label={`${stage.title} focus areas`}
                        className="mt-6 flex flex-wrap gap-2 border-t border-white/25 pt-4"
                      >
                        {stage.artifacts.map((artifact) => (
                          <li
                            key={artifact}
                            className="border border-white/35 bg-[#000000] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#FFFFFF]"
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
