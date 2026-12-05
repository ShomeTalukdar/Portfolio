import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SingleEye {
  id: number;
  nx: number;
  ny: number;
  depth: number; // 0.16 (distant) -> 1.0 (prominent foreground)
  distFromCenter: number;
  rx: number;
  ry: number;
  tilt: number;
  // Gaze tracking
  gazeX: number;
  gazeY: number;
  targetGazeX: number;
  targetGazeY: number;
  saccadeX: number;
  saccadeY: number;
  nextSaccadeAt: number;
  // Independent blinking (after simultaneous opening)
  openness: number;
  blinkState: 'open' | 'closing' | 'closed' | 'opening';
  nextBlinkAt: number;
  doubleBlinkQueued: boolean;
  closedUntil: number;
  // Awareness & breathing
  awareness: number;
  breathPhase: number;
  breathSpeed: number;
  // Persistent mutating binary buffer
  bits: Uint8Array;
}

interface AmbientBit {
  nx: number;
  ny: number;
  depth: number;
  vx: number;
  vy: number;
  char: '0' | '1';
  alpha: number;
  phase: number;
  flickerSpeed: number;
}

interface EyePreset {
  nx: number;
  ny: number;
  depth: number;
  tilt: number;
  aspect?: number;
  mobile?: { nx: number; ny: number; depth: number };
}

interface ObservingVoidCanvasProps {
  mode?: 'hero' | 'footer';
  /** When true, plays the synchronized 2.6s awakening sequence from pure darkness */
  playAwakening?: boolean;
  /** When switched to true (e.g. via Skip button), snaps immediately to full interactive state */
  awakened?: boolean;
  className?: string;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

// Curated orbital constellation of INDIVIDUAL SINGLE EYES surrounding the centered name.
const HERO_SINGLE_EYE_PRESETS: EyePreset[] = [
  // Prominent foreground observers (4 single eyes anchored asymmetrically around the name)
  { nx: 0.16, ny: 0.25, depth: 0.96, tilt: 0.08, aspect: 0.43, mobile: { nx: 0.2, ny: 0.18, depth: 0.88 } },
  { nx: 0.83, ny: 0.3, depth: 0.92, tilt: -0.07, aspect: 0.42, mobile: { nx: 0.79, ny: 0.21, depth: 0.84 } },
  { nx: 0.8, ny: 0.74, depth: 0.88, tilt: 0.06, aspect: 0.41, mobile: { nx: 0.76, ny: 0.8, depth: 0.8 } },
  { nx: 0.19, ny: 0.76, depth: 0.82, tilt: -0.09, aspect: 0.43, mobile: { nx: 0.23, ny: 0.82, depth: 0.76 } },

  // Inner-orbit observers near the edges of the centered typography
  { nx: 0.36, ny: 0.19, depth: 0.66, tilt: 0.04, aspect: 0.4, mobile: { nx: 0.5, ny: 0.13, depth: 0.58 } },
  { nx: 0.65, ny: 0.18, depth: 0.61, tilt: -0.05, aspect: 0.42 },
  { nx: 0.13, ny: 0.52, depth: 0.71, tilt: 0.03, aspect: 0.41, mobile: { nx: 0.12, ny: 0.31, depth: 0.54 } },
  { nx: 0.88, ny: 0.54, depth: 0.68, tilt: -0.04, aspect: 0.42, mobile: { nx: 0.88, ny: 0.7, depth: 0.52 } },
  { nx: 0.34, ny: 0.83, depth: 0.62, tilt: -0.05, aspect: 0.4, mobile: { nx: 0.48, ny: 0.87, depth: 0.56 } },
  { nx: 0.64, ny: 0.84, depth: 0.58, tilt: 0.06, aspect: 0.41 },

  // Mid-void scattered single eyes
  { nx: 0.07, ny: 0.15, depth: 0.48, tilt: 0.12, mobile: { nx: 0.85, ny: 0.12, depth: 0.42 } },
  { nx: 0.26, ny: 0.12, depth: 0.44, tilt: -0.03 },
  { nx: 0.51, ny: 0.12, depth: 0.52, tilt: 0.02 },
  { nx: 0.76, ny: 0.14, depth: 0.47, tilt: 0.09 },
  { nx: 0.92, ny: 0.19, depth: 0.45, tilt: -0.11 },
  { nx: 0.07, ny: 0.39, depth: 0.49, tilt: -0.06 },
  { nx: 0.24, ny: 0.38, depth: 0.39, tilt: 0.05, mobile: { nx: 0.46, ny: 0.27, depth: 0.36 } },
  { nx: 0.76, ny: 0.44, depth: 0.42, tilt: -0.06, mobile: { nx: 0.82, ny: 0.33, depth: 0.38 } },
  { nx: 0.94, ny: 0.41, depth: 0.43, tilt: 0.08 },
  { nx: 0.09, ny: 0.67, depth: 0.5, tilt: 0.07, mobile: { nx: 0.14, ny: 0.72, depth: 0.44 } },
  { nx: 0.27, ny: 0.66, depth: 0.38, tilt: -0.04 },
  { nx: 0.73, ny: 0.64, depth: 0.41, tilt: 0.05, mobile: { nx: 0.58, ny: 0.74, depth: 0.36 } },
  { nx: 0.92, ny: 0.69, depth: 0.46, tilt: -0.08 },
  { nx: 0.08, ny: 0.87, depth: 0.42, tilt: -0.05 },
  { nx: 0.49, ny: 0.89, depth: 0.39, tilt: 0.03 },
  { nx: 0.91, ny: 0.87, depth: 0.4, tilt: 0.09 },

  // Deep-void faint whispers
  { nx: 0.44, ny: 0.23, depth: 0.24, tilt: -0.04, mobile: { nx: 0.32, ny: 0.26, depth: 0.26 } },
  { nx: 0.58, ny: 0.24, depth: 0.26, tilt: 0.05 },
  { nx: 0.21, ny: 0.48, depth: 0.25, tilt: -0.02 },
  { nx: 0.81, ny: 0.59, depth: 0.23, tilt: 0.04 },
  { nx: 0.42, ny: 0.77, depth: 0.24, tilt: -0.03, mobile: { nx: 0.35, ny: 0.76, depth: 0.24 } },
  { nx: 0.58, ny: 0.76, depth: 0.22, tilt: 0.02 },
  { nx: 0.15, ny: 0.89, depth: 0.21, tilt: 0.06 },
  { nx: 0.84, ny: 0.11, depth: 0.22, tilt: -0.07 },
];

const FOOTER_SINGLE_EYE_PRESETS: EyePreset[] = [
  { nx: 0.12, ny: 0.26, depth: 0.72, tilt: 0.05, mobile: { nx: 0.16, ny: 0.18, depth: 0.62 } },
  { nx: 0.88, ny: 0.28, depth: 0.74, tilt: -0.05, mobile: { nx: 0.84, ny: 0.2, depth: 0.64 } },
  { nx: 0.15, ny: 0.72, depth: 0.52, tilt: -0.04, mobile: { nx: 0.18, ny: 0.78, depth: 0.46 } },
  { nx: 0.85, ny: 0.7, depth: 0.54, tilt: 0.04, mobile: { nx: 0.82, ny: 0.76, depth: 0.48 } },
  { nx: 0.06, ny: 0.5, depth: 0.34, tilt: 0.03 },
  { nx: 0.94, ny: 0.48, depth: 0.32, tilt: -0.03 },
  { nx: 0.26, ny: 0.15, depth: 0.26, tilt: 0.02 },
  { nx: 0.74, ny: 0.16, depth: 0.28, tilt: -0.02 },
];

function almondEnvelope(u: number): number {
  const clamped = Math.max(-1, Math.min(1, u));
  return Math.pow(Math.max(0, 1 - clamped * clamped), 0.74);
}

function upperLidY(u: number, ry: number): number {
  return -ry * almondEnvelope(u) * (1 + 0.06 * u);
}

function lowerLidY(u: number, ry: number): number {
  return ry * 0.86 * almondEnvelope(u) * (1 - 0.05 * u);
}

export function ObservingVoidCanvas({
  mode = 'hero',
  playAwakening = false,
  awakened = true,
  className = '',
}: ObservingVoidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const awakenedRef = useRef(awakened);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    awakenedRef.current = awakened;
  }, [awakened]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    const shouldAnimateOpening = mode === 'hero' && playAwakening && !reducedMotion;
    const rand = seededRandom(mode === 'hero' ? 7331 : 2029);

    let eyes: SingleEye[] = [];
    let ambientBits: AmbientBit[] = [];

    const pointer = {
      x: 0,
      y: 0,
      smoothX: 0,
      smoothY: 0,
      active: false,
      lastInputAt: 0,
    };

    const buildScene = (w: number, h: number) => {
      const isCompact = w < 768;
      const baseScale = Math.min(1.18, Math.max(0.7, w / 1280));
      const source = mode === 'hero' ? HERO_SINGLE_EYE_PRESETS : FOOTER_SINGLE_EYE_PRESETS;
      const filtered = source.filter((p) => !isCompact || p.mobile);

      eyes = filtered.map((preset, idx) => {
        const nx = isCompact && preset.mobile ? preset.mobile.nx : preset.nx;
        const ny = isCompact && preset.mobile ? preset.mobile.ny : preset.ny;
        const depth = isCompact && preset.mobile ? preset.mobile.depth : preset.depth;
        const distFromCenter = Math.min(1, Math.hypot(nx - 0.5, ny - 0.5) / 0.65);

        const sizeFactor = (0.34 + Math.pow(depth, 1.55) * 1.28) * baseScale;
        const rx = Math.round(40 * sizeFactor);
        const ry = Math.round(rx * (preset.aspect ?? 0.41));

        const bits = new Uint8Array(192);
        for (let i = 0; i < bits.length; i++) {
          bits[i] = rand() > 0.48 ? 1 : 0;
        }

        // First independent blink begins strictly AFTER the simultaneous opening completes (~2.7s+)
        const firstBlinkDelay = shouldAnimateOpening
          ? 2750 + rand() * 6800
          : 1800 + rand() * 6800;

        return {
          id: idx,
          nx,
          ny,
          depth,
          distFromCenter,
          rx,
          ry,
          tilt: preset.tilt,
          gazeX: 0,
          gazeY: 0,
          targetGazeX: 0,
          targetGazeY: 0,
          saccadeX: (rand() - 0.5) * 0.3,
          saccadeY: (rand() - 0.5) * 0.2,
          nextSaccadeAt: 2800 + rand() * 4400,
          openness: shouldAnimateOpening && !awakenedRef.current ? 0.03 : 1,
          blinkState: 'open',
          nextBlinkAt: firstBlinkDelay,
          doubleBlinkQueued: false,
          closedUntil: 0,
          awareness: 0,
          breathPhase: rand() * Math.PI * 2,
          breathSpeed: 0.18 + rand() * 0.26,
          bits,
        };
      });

      eyes.sort((a, b) => a.depth - b.depth);

      // Tiny ambient binary particles scattered throughout the void
      const bitCount = mode === 'hero' ? (isCompact ? 34 : 72) : 24;
      ambientBits = Array.from({ length: bitCount }, () => ({
        nx: rand(),
        ny: rand(),
        depth: 0.15 + rand() * 0.85,
        vx: (rand() - 0.5) * 0.000012,
        vy: 0.000008 + rand() * 0.00002,
        char: rand() > 0.5 ? '1' : '0',
        alpha: 0.05 + rand() * 0.13,
        phase: rand() * Math.PI * 2,
        flickerSpeed: 0.7 + rand() * 1.6,
      }));

      pointer.smoothX = w * 0.5;
      pointer.smoothY = h * 0.5;
      pointer.x = w * 0.5;
      pointer.y = h * 0.5;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildScene(width, height);
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (clientY >= rect.top - 160 && clientY <= rect.bottom + 160) {
        pointer.x = clientX - rect.left;
        pointer.y = clientY - rect.top;
        pointer.active = true;
        pointer.lastInputAt = performance.now();
      }
    };

    const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const drawSingleBinaryEye = (
      eye: SingleEye,
      cx: number,
      cy: number,
      alpha: number,
      openFactor: number,
      awakeningBoost: number,
    ) => {
      if (alpha <= 0.01) return;

      const { rx, ry, gazeX, gazeY, depth, awareness, bits } = eye;
      const currentRy = ry * Math.max(0.04, openFactor);
      const glyphSize = Math.max(5.2, Math.min(10.5, rx * 0.21));

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(eye.tilt);

      // Delicate, restrained slight white glow behind every open eye (subtle, never hazy or loud)
      const bloomR = rx * (1.22 + awareness * 0.14);
      const bloomStrength =
        (0.02 + depth * 0.03 + awareness * 0.03 + awakeningBoost * 0.025) *
        alpha *
        Math.max(0.25, openFactor);
      const bloom = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, bloomR);
      bloom.addColorStop(0, `rgba(255, 255, 255, ${bloomStrength})`);
      bloom.addColorStop(0.5, `rgba(255, 255, 255, ${bloomStrength * 0.24})`);
      bloom.addColorStop(1, 'rgba(3, 3, 3, 0)');
      ctx.fillStyle = bloom;
      ctx.fillRect(-bloomR, -bloomR, bloomR * 2, bloomR * 2);

      ctx.font = `400 ${glyphSize.toFixed(1)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Closed eyelid — restrained glowing white-grey binary seam
      if (openFactor < 0.14) {
        const lidSamples = Math.max(5, Math.round((rx * 2) / (glyphSize * 0.9)));
        ctx.fillStyle = `rgba(205, 205, 205, ${(0.24 + depth * 0.24) * alpha})`;
        for (let i = 0; i <= lidSamples; i++) {
          const u = -1 + (2 * i) / lidSamples;
          const px = u * rx;
          const py = (1 - u * u) * ry * 0.1;
          ctx.fillText(bits[i % bits.length] ? '1' : '0', px, py);
        }
        ctx.restore();
        return;
      }

      // 1. Clipped almond eye interior
      ctx.save();
      ctx.beginPath();
      const contourSteps = 24;
      for (let i = 0; i <= contourSteps; i++) {
        const u = -1 + (2 * i) / contourSteps;
        const px = u * rx;
        const py = upperLidY(u, currentRy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = contourSteps; i >= 0; i--) {
        const u = -1 + (2 * i) / contourSteps;
        const px = u * rx;
        const py = lowerLidY(u, currentRy);
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.clip();

      ctx.fillStyle = '#030303';
      ctx.fill();

      const ix = gazeX * rx * 0.34;
      const iy = gazeY * ry * 0.28;
      const irisR = Math.max(3.5, ry * 0.78);
      const pupilR = irisR * (0.37 - awareness * 0.05);

      // Subtle monochrome sclera lattice
      if (rx >= 18) {
        const step = Math.max(6.2, glyphSize * 0.94);
        const scleraAlpha = (0.09 + depth * 0.08 + awareness * 0.06) * alpha;
        ctx.fillStyle = `rgba(175, 175, 175, ${scleraAlpha})`;

        let sIdx = 0;
        for (let sx = -rx + step * 0.6; sx <= rx - step * 0.6; sx += step) {
          const u = sx / rx;
          const top = upperLidY(u, currentRy) + glyphSize * 0.45;
          const bottom = lowerLidY(u, currentRy) - glyphSize * 0.45;
          for (let sy = top; sy <= bottom; sy += step) {
            if (Math.hypot(sx - ix, sy - iy) > irisR * 1.06) {
              ctx.fillText(bits[(37 + sIdx) % bits.length] ? '1' : '0', sx, sy);
            }
            sIdx++;
          }
        }
      }

      // Tight, subtle white iris glow
      const irisGlow = ctx.createRadialGradient(ix, iy, pupilR * 0.85, ix, iy, irisR * 1.15);
      irisGlow.addColorStop(0, `rgba(255, 255, 255, ${(0.04 + depth * 0.045 + awareness * 0.04) * alpha})`);
      irisGlow.addColorStop(1, 'rgba(3, 3, 3, 0)');
      ctx.fillStyle = irisGlow;
      ctx.fillRect(ix - irisR * 1.15, iy - irisR * 1.15, irisR * 2.3, irisR * 2.3);

      // Binary Iris — crisp luminous monochrome concentric rings
      const irisFont = Math.max(4.8, glyphSize * 0.85);
      ctx.font = `500 ${irisFont.toFixed(1)}px "JetBrains Mono", monospace`;

      const outerCount = Math.max(8, Math.round((2 * Math.PI * irisR) / (irisFont * 0.78)));
      const outerAlpha = Math.min(0.98, (0.42 + depth * 0.38 + awareness * 0.2) * alpha);
      ctx.fillStyle = `rgba(232, 232, 232, ${outerAlpha})`;
      for (let i = 0; i < outerCount; i++) {
        const angle = (i / outerCount) * Math.PI * 2;
        ctx.fillText(
          bits[(74 + i) % bits.length] ? '1' : '0',
          ix + Math.cos(angle) * irisR * 0.94,
          iy + Math.sin(angle) * irisR * 0.94,
        );
      }

      if (irisR >= 7.5) {
        const midR = irisR * 0.63;
        const midCount = Math.max(6, Math.round((2 * Math.PI * midR) / (irisFont * 0.86)));
        ctx.fillStyle = `rgba(196, 196, 196, ${(0.3 + depth * 0.28 + awareness * 0.2) * alpha})`;
        for (let i = 0; i < midCount; i++) {
          const angle = (i / midCount) * Math.PI * 2 + 0.28;
          ctx.fillText(
            bits[(112 + i) % bits.length] ? '1' : '0',
            ix + Math.cos(angle) * midR,
            iy + Math.sin(angle) * midR,
          );
        }
      }

      // Pure matte black pupil void
      ctx.beginPath();
      ctx.arc(ix, iy, pupilR, 0, Math.PI * 2);
      ctx.fillStyle = '#030303';
      ctx.fill();

      // Inner pupil collar on prominent foreground eyes
      if (irisR >= 11) {
        const collarR = pupilR + Math.max(1.8, irisFont * 0.36);
        ctx.fillStyle = `rgba(242, 242, 242, ${(0.32 + depth * 0.24 + awareness * 0.18) * alpha})`;
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2 + 0.5;
          ctx.fillText(
            bits[(154 + i) % bits.length] ? '1' : '0',
            ix + Math.cos(angle) * collarR,
            iy + Math.sin(angle) * collarR,
          );
        }
      }

      // Crisp specular catchlight glyph
      if (irisR >= 6) {
        ctx.font = `500 ${Math.max(5.5, irisFont * 0.96).toFixed(1)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.62 + depth * 0.34 + awareness * 0.14) * alpha})`;
        ctx.fillText('1', ix - irisR * 0.24, iy - irisR * 0.24);
      } else {
        ctx.fillStyle = `rgba(225, 225, 225, ${(0.48 + awareness * 0.3) * alpha})`;
        ctx.fillText(bits[0] ? '1' : '0', ix, iy);
      }

      ctx.restore();

      // 2. Eyelid Binary Contour Streams with crisp slight luminescence
      ctx.font = `400 ${glyphSize.toFixed(1)}px "JetBrains Mono", monospace`;
      const lidCount = Math.max(7, Math.round((rx * 2.15) / (glyphSize * 0.78)));

      const upperAlpha = Math.min(0.98, (0.38 + depth * 0.44 + awareness * 0.18) * alpha);
      if (depth > 0.42) {
        ctx.shadowColor = `rgba(255, 255, 255, ${(0.22 + depth * 0.16 + awareness * 0.14) * alpha})`;
        ctx.shadowBlur = 3 + depth * 2.5;
      }
      ctx.fillStyle = `rgba(242, 242, 242, ${upperAlpha})`;
      for (let i = 0; i <= lidCount; i++) {
        const u = -1 + (2 * i) / lidCount;
        const px = u * rx;
        const py = upperLidY(u, currentRy);
        ctx.fillText(bits[i % bits.length] ? '1' : '0', px, py);

        if (depth > 0.78 && i > 1 && i < lidCount - 1 && i % 2 === 0) {
          ctx.fillStyle = `rgba(145, 145, 145, ${upperAlpha * 0.32})`;
          ctx.fillText(bits[(140 + i) % bits.length] ? '0' : '1', px, py - glyphSize * 0.72);
          ctx.fillStyle = `rgba(242, 242, 242, ${upperAlpha})`;
        }
      }

      ctx.shadowBlur = 0;
      ctx.shadowColor = 'transparent';

      const lowerAlpha = Math.min(0.78, (0.22 + depth * 0.28 + awareness * 0.14) * alpha);
      ctx.fillStyle = `rgba(178, 178, 178, ${lowerAlpha})`;
      const lowerCount = Math.max(5, Math.round(lidCount * 0.85));
      for (let i = 1; i < lowerCount; i++) {
        const u = -1 + (2 * i) / lowerCount;
        const px = u * rx;
        const py = lowerLidY(u, currentRy);
        ctx.fillText(bits[(48 + i) % bits.length] ? '1' : '0', px, py);
      }

      ctx.restore();
    };

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsedMs = now - startTime;
      const elapsedSec = elapsedMs / 1000;

      // Choreographed Simultaneous Awakening Phases (skipped instantly if awakenedRef.current is true)
      const inAwakening = shouldAnimateOpening && !awakenedRef.current;

      // Phase 2 (0.20s -> 0.85s): Ambient binary characters gradually materialize
      const bitsReveal = inAwakening
        ? easeOutCubic((elapsedSec - 0.2) / 0.65)
        : 1;

      // Phase 3 (0.68s -> 1.28s): ALL binary eyes appear and OPEN SIMULTANEOUSLY
      const eyeFadeReveal = inAwakening
        ? easeOutCubic((elapsedSec - 0.62) / 0.45)
        : 1;
      const simultaneousOpen = inAwakening
        ? 0.03 + 0.97 * easeOutCubic((elapsedSec - 0.72) / 0.56)
        : 1;

      // Phase 5 (1.15s -> 1.90s): Eyes briefly orient toward the visitor (screen center)
      const orientWindow = inAwakening && elapsedSec >= 1.1 && elapsedSec <= 2.05;
      const awakeningGlowPulse =
        inAwakening && elapsedSec >= 0.7 && elapsedSec <= 1.65
          ? Math.sin(((elapsedSec - 0.7) / 0.95) * Math.PI)
          : 0;

      const timeSinceInput = now - pointer.lastInputAt;
      const pointerEngaged = !inAwakening && pointer.active && timeSinceInput < 9000;

      if (!pointerEngaged && !reducedMotion) {
        pointer.x = width * (0.5 + Math.sin(elapsedSec * 0.22) * 0.26);
        pointer.y = height * (0.5 + Math.cos(elapsedSec * 0.17) * 0.2);
      }

      const smooth = Math.min(1, dt * 5.0);
      pointer.smoothX += (pointer.x - pointer.smoothX) * smooth;
      pointer.smoothY += (pointer.y - pointer.smoothY) * smooth;

      const parallaxX =
        ((pointer.smoothX / Math.max(1, width)) - 0.5) *
        (reducedMotion || inAwakening ? 0 : -1);
      const parallaxY =
        ((pointer.smoothY / Math.max(1, height)) - 0.5) *
        (reducedMotion || inAwakening ? 0 : -1);

      // Pure matte black void (#030303)
      ctx.fillStyle = '#030303';
      ctx.fillRect(0, 0, width, height);

      // Ambient drifting binary characters with subtle white luminescence
      if (bitsReveal > 0.01) {
        ctx.font = '300 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const bit of ambientBits) {
          if (!reducedMotion) {
            bit.nx = (bit.nx + bit.vx * (dt * 1000) + 1) % 1;
            bit.ny = (bit.ny + bit.vy * (dt * 1000) + 1) % 1;
            if (Math.random() < 0.004) {
              bit.char = bit.char === '1' ? '0' : '1';
            }
          }
          const bx = bit.nx * width + parallaxX * (6 + bit.depth * 14);
          const by = bit.ny * height + parallaxY * (4 + bit.depth * 10);
          const twinkle = 0.45 + 0.55 * Math.sin(elapsedSec * bit.flickerSpeed + bit.phase);
          ctx.fillStyle = `rgba(225, 225, 225, ${bit.alpha * twinkle * bitsReveal})`;
          ctx.fillText(bit.char, bx, by);
        }
      }

      if (eyeFadeReveal <= 0.01) return;

      // Render all individual single binary eyes
      for (const eye of eyes) {
        const motionFactor = (0.35 + eye.distFromCenter * 0.65) * (0.3 + eye.depth * 0.7);
        const cx = eye.nx * width + parallaxX * 22 * motionFactor;
        const cy = eye.ny * height + parallaxY * 14 * motionFactor;

        // Proximity awareness
        const dx = pointer.smoothX - cx;
        const dy = pointer.smoothY - cy;
        const dist = Math.hypot(dx, dy);
        const awarenessRadius = Math.max(170, Math.min(width, height) * (0.24 + eye.depth * 0.16));
        const rawAwareness = pointerEngaged ? Math.max(0, 1 - dist / awarenessRadius) : 0;
        const targetAwareness = rawAwareness * rawAwareness;
        eye.awareness += (targetAwareness - eye.awareness) * Math.min(1, dt * 4.5);

        // Gaze orientation: during awakening, all eyes briefly focus toward the center/visitor
        if (orientWindow) {
          const toCenterX = width * 0.5 - cx;
          const toCenterY = height * 0.5 - cy;
          const ang = Math.atan2(toCenterY, toCenterX);
          eye.targetGazeX = Math.cos(ang) * 0.68;
          eye.targetGazeY = Math.sin(ang) * 0.54;
        } else if (pointerEngaged && !reducedMotion) {
          const angle = Math.atan2(dy, dx);
          const trackIntensity = 0.26 + eye.depth * 0.48 + eye.distFromCenter * 0.24;
          const pull = Math.min(1, dist / (140 + (1 - eye.depth) * 240));
          eye.targetGazeX = Math.cos(angle) * pull * trackIntensity;
          eye.targetGazeY = Math.sin(angle) * pull * trackIntensity * 0.85;
        } else if (!reducedMotion && !inAwakening) {
          if (elapsedMs >= eye.nextSaccadeAt) {
            eye.saccadeX = (Math.random() - 0.5) * 0.46;
            eye.saccadeY = (Math.random() - 0.5) * 0.28;
            eye.nextSaccadeAt = elapsedMs + 2200 + Math.random() * 5400;
          }
          eye.targetGazeX = eye.saccadeX * (0.4 + eye.depth * 0.5);
          eye.targetGazeY = eye.saccadeY * (0.4 + eye.depth * 0.5);
        } else {
          eye.targetGazeX = 0;
          eye.targetGazeY = 0;
        }

        const gazeSmooth = Math.min(1, dt * (orientWindow ? 5.5 : 2.5 + eye.depth * 4.2));
        eye.gazeX += (eye.targetGazeX - eye.gazeX) * gazeSmooth;
        eye.gazeY += (eye.targetGazeY - eye.gazeY) * gazeSmooth;

        // Openness: synchronized during awakening, independent blinking afterward
        let openFactor = 1;
        if (inAwakening) {
          eye.openness = simultaneousOpen;
          openFactor = simultaneousOpen;
        } else if (!reducedMotion) {
          if (eye.blinkState === 'open' && elapsedMs >= eye.nextBlinkAt) {
            eye.blinkState = 'closing';
            eye.doubleBlinkQueued = Math.random() < 0.16;
          } else if (eye.blinkState === 'closing') {
            eye.openness -= dt * 9.2;
            if (eye.openness <= 0.04) {
              eye.openness = 0.04;
              eye.blinkState = 'closed';
              eye.closedUntil = now + 45 + Math.random() * 80;
            }
          } else if (eye.blinkState === 'closed') {
            if (now >= eye.closedUntil) {
              eye.blinkState = 'opening';
            }
          } else if (eye.blinkState === 'opening') {
            eye.openness += dt * 5.8;
            if (eye.openness >= 1) {
              eye.openness = 1;
              eye.blinkState = 'open';
              if (eye.doubleBlinkQueued) {
                eye.doubleBlinkQueued = false;
                eye.nextBlinkAt = elapsedMs + 150 + Math.random() * 140;
              } else {
                eye.nextBlinkAt = elapsedMs + 2600 + Math.random() * 7200;
              }
            }
          }
          openFactor = eye.openness;
        }

        // Subtle probabilistic binary flicker
        if (!reducedMotion) {
          const flipChance = inAwakening ? 0.16 : 0.06 + eye.awareness * 0.42;
          if (Math.random() < flipChance) {
            const idx = Math.floor(Math.random() * eye.bits.length);
            eye.bits[idx] = eye.bits[idx] ? 0 : 1;
          }
        }

        const breath = 0.5 + 0.5 * Math.sin(elapsedSec * eye.breathSpeed + eye.breathPhase);
        const baseVis =
          eye.depth < 0.35
            ? 0.2 + breath * 0.24
            : eye.depth < 0.72
              ? 0.46 + breath * 0.22
              : 0.72 + breath * 0.18;

        const finalAlpha = Math.min(
          0.98,
          eyeFadeReveal * (baseVis + eye.awareness * 0.32 + awakeningGlowPulse * 0.14),
        );

        drawSingleBinaryEye(eye, cx, cy, finalAlpha, openFactor, awakeningGlowPulse);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [mode, playAwakening, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
