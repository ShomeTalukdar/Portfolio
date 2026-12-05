import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { IDENTITY } from '../data/portfolio';
import { ObservingVoidCanvas } from './ObservingVoidCanvas';
import { BinaryDecodeText } from './BinaryDecodeText';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  playAwakening: boolean;
  awakened: boolean;
  chromeVisible: boolean;
  onSkipAwakening: () => void;
}

export function HeroSection({
  playAwakening,
  awakened,
  chromeVisible,
  onSkipAwakening,
}: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const [decodeStarted, setDecodeStarted] = useState(
    !playAwakening || awakened || reducedMotion,
  );

  useEffect(() => {
    if (!playAwakening || awakened || reducedMotion) {
      setDecodeStarted(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setDecodeStarted(true);
    }, 1360);

    return () => window.clearTimeout(timer);
  }, [awakened, playAwakening, reducedMotion]);

  const instant = !playAwakening || awakened || reducedMotion;

  return (
    <section
      id="top"
      aria-label="Shome Talukdar"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#030303]"
    >
      {/* Full-Viewport Matte Black Observing Void of Single Binary Eyes */}
      <div className="absolute inset-0 z-0">
        <ObservingVoidCanvas
          mode="hero"
          playAwakening={playAwakening}
          awakened={awakened}
        />
      </div>

      {/* Centrepiece Identity — Horizontally and Vertically Centred */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={instant ? false : { opacity: 0 }}
          animate={{ opacity: decodeStarted ? 1 : 0 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-auto select-text font-sans text-[clamp(3.2rem,10.8vw,9.2rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-[#F5F5F5] glow-hero"
        >
          <span className="block">
            <BinaryDecodeText
              text={IDENTITY.firstName}
              active={decodeStarted}
              instant={instant}
              delayMs={0}
              durationMs={620}
            />
          </span>
          <span className="block">
            <BinaryDecodeText
              text={IDENTITY.lastName}
              active={decodeStarted}
              instant={instant}
              delayMs={120}
              durationMs={700}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={instant ? false : { opacity: 0, y: 10 }}
          animate={
            chromeVisible
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 10 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 font-mono text-[11px] uppercase tracking-[0.28em] text-[#A2A2A2] glow-label sm:mt-8 sm:text-xs"
        >
          {IDENTITY.heroSubtitle}
        </motion.p>

        <motion.p
          initial={instant ? false : { opacity: 0 }}
          animate={chromeVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="mt-3.5 max-w-md text-xs leading-[1.8] text-[#787878] sm:text-sm"
        >
          {IDENTITY.heroIntro}
        </motion.p>
      </div>

      {/* Discreet Skip Option During Initial 2.6s Awakening */}
      {playAwakening && !awakened && !reducedMotion && (
        <button
          type="button"
          onClick={onSkipAwakening}
          className="fixed bottom-6 right-6 z-50 border border-[#262626] bg-[#030303]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#8E8E8E] transition-colors hover:border-[#555555] hover:text-[#F5F5F5]"
        >
          SKIP INTRO
        </button>
      )}
    </section>
  );
}
