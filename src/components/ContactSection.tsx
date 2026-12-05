import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { ObservingVoidCanvas } from './ObservingVoidCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#161616] bg-[#030303] py-28 sm:py-36 lg:py-44"
    >
      {/* Symmetrical Peripheral Observing Void Bookend */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-55">
        <ObservingVoidCanvas mode="footer" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Contact Composition */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <div className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.24em]">
            <span className="text-[#E2E2E2] glow-label">06</span>
            <span className="text-[#3A3A3A]">//</span>
            <h2 id="contact-heading" className="text-[#F5F5F5] glow-label">
              CONTACT
            </h2>
          </div>

          <p className="font-sans text-[clamp(2.35rem,5.8vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.038em] text-[#F5F5F5] glow-hero">
            EVERY SYSTEM HAS
            <br />
            <span className="text-[#848484]">AN ENTRY POINT.</span>
          </p>

          <p className="mt-6 max-w-lg text-sm leading-[1.85] text-[#8E8E8E] sm:text-base">
            Open to conversations around software engineering, AI/ML
            experiments, interactive design, game development, and creative
            collaborations.
          </p>

          {/* Centered Contact Channels */}
          <div className="mt-12 w-full max-w-xl divide-y divide-[#181818] border border-[#1C1C1C] bg-[#060606]/88 text-left backdrop-blur-sm glow-panel">
            <div className="flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
              <div className="text-center sm:text-left">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#606060]">
                  PRIMARY MAIL
                </span>
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="mt-1 inline-block font-mono text-sm tracking-[0.04em] text-[#F5F5F5] transition-colors hover:text-[#CCCCCC] sm:text-base"
                >
                  {IDENTITY.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-[#242424] bg-[#0B0B0B] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#D0D0D0] transition-colors hover:border-[#FFFFFF]/35 hover:text-[#FFFFFF]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#FFFFFF]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#828282]" />
                      <span>COPY</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="inline-flex items-center gap-1 border border-[#242424] bg-[#0B0B0B] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#D0D0D0] transition-colors hover:border-[#FFFFFF]/35 hover:text-[#FFFFFF]"
                >
                  <span>OPEN</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
              <div className="text-center sm:text-left">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#606060]">
                  GITHUB
                </span>
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block font-mono text-sm tracking-[0.04em] text-[#DCDCDC] transition-colors hover:text-[#FFFFFF] sm:text-base"
                >
                  github.com/{IDENTITY.handle}
                </a>
              </div>

              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#242424] bg-[#0B0B0B] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#D0D0D0] transition-colors hover:border-[#FFFFFF]/35 hover:text-[#FFFFFF]"
              >
                <span>VISIT</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
