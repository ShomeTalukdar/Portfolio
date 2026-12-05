import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface BinaryDecodeTextProps {
  text: string;
  active: boolean;
  instant?: boolean;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

export function BinaryDecodeText({
  text,
  active,
  instant = false,
  delayMs = 0,
  durationMs = 680,
  className = '',
}: BinaryDecodeTextProps) {
  const reducedMotion = useReducedMotion();
  const [rendered, setRendered] = useState<string>(
    instant || reducedMotion ? text : '',
  );

  useEffect(() => {
    if (instant || reducedMotion) {
      setRendered(text);
      return;
    }

    if (!active) {
      setRendered('');
      return;
    }

    let rafId = 0;
    let startAt = 0;
    const timeoutId = window.setTimeout(() => {
      startAt = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startAt) / durationMs);
        const resolvedCount = Math.floor(progress * text.length);

        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ') {
            out += ' ';
          } else if (i < resolvedCount) {
            out += ch;
          } else if (i < resolvedCount + 3 && progress > 0.04) {
            out += Math.random() > 0.5 ? '1' : '0';
          } else {
            out += progress > 0.02 ? (Math.random() > 0.5 ? '0' : '1') : '\u00A0';
          }
        }

        setRendered(out);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setRendered(text);
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, delayMs, durationMs, instant, reducedMotion, text]);

  return (
    <span className={className} aria-label={text}>
      {rendered || '\u00A0'}
    </span>
  );
}
