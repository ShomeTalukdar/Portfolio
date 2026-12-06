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
      className="relative overflow-hidden border-t border-white/25 bg-[#000000] py-28 sm:py-36 lg:py-44"
    >
      {/* Symmetrical Peripheral Observing Void Bookend */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
        <ObservingVoidCanvas mode="footer" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Contact Composition — Pure Black & White */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <div className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#FFFFFF]">
            <span className="glow-label">06</span>
            <span>//</span>
            <h2 id="contact-heading" className="glow-label">
              CONTACT
            </h2>
          </div>

          <p className="font-sans text-[clamp(2.35rem,5.8vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.038em] text-[#FFFFFF] glow-hero">
            EVERY SYSTEM HAS
            <br />
            AN ENTRY POINT.
          </p>

          <p className="mt-6 max-w-lg text-sm leading-[1.85] text-[#FFFFFF] sm:text-base">
            Open to conversations around software engineering, AI/ML
            experiments, interactive design, game development, and creative
            collaborations.
          </p>

          {/* Centered Contact Channels */}
          <div className="mt-12 w-full max-w-xl divide-y divide-white/25 border border-white/35 bg-[#000000] text-left glow-panel">
            <div className="flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
              <div className="text-center sm:text-left">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#FFFFFF]">
                  PRIMARY MAIL
                </span>
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="mt-1 inline-block font-mono text-sm tracking-[0.04em] text-[#FFFFFF] glow-white-soft sm:text-base"
                >
                  {IDENTITY.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-white/45 bg-[#000000] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#000000]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>COPY</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="inline-flex items-center gap-1 border border-white/45 bg-[#000000] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#000000]"
                >
                  <span>OPEN</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
              <div className="text-center sm:text-left">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#FFFFFF]">
                  GITHUB
                </span>
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block font-mono text-sm tracking-[0.04em] text-[#FFFFFF] glow-white-soft sm:text-base"
                >
                  github.com/{IDENTITY.handle}
                </a>
              </div>

              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/45 bg-[#000000] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#000000]"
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
