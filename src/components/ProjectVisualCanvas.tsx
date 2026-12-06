import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectVisualCanvasProps {
  type: 'newtab' | 'sashtya' | 'skilldna' | 'echoes' | 'spillatea';
  hovered: boolean;
  className?: string;
}

export function ProjectVisualCanvas({
  type,
  hovered,
  className = '',
}: ProjectVisualCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredRef = useRef(hovered);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = false;
    let rafId = 0;
    let phase = 0;
    let hoverSmooth = 0;
    const pointer = { nx: 0.5, ny: 0.5 };
    let cachedClock = new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    let lastClockCheck = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const startRaf = () => {
      if (!rafId && visible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) startRaf();
        else stopRaf();
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) stopRaf();
      else startRaf();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      pointer.ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    };
    canvas.addEventListener('pointermove', onMove, { passive: true });

    const drawGrid = (step: number) => {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = step; x < width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = step; y < height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    };

    const drawNewTab = (t: number, h: number) => {
      drawGrid(36);
      const cx = width * (0.5 + (pointer.nx - 0.5) * 0.04 * h);
      const cy = height * (0.5 + (pointer.ny - 0.5) * 0.04 * h);

      // Subtle white ambient radial glow
      const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * 0.42);
      halo.addColorStop(0, `rgba(255, 255, 255, ${0.06 + h * 0.05})`);
      halo.addColorStop(1, 'rgba(6, 6, 6, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Concentric minimalist browser rings + drifting binary dust
      const baseR = Math.min(width, height) * 0.26;
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * (0.62 + r * 0.28), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 + (r === 2 ? 0.06 : 0) + h * 0.05})`;
        ctx.stroke();
      }

      ctx.font = '300 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < 36; i++) {
        const ang = (i / 36) * Math.PI * 2 + t * 0.22;
        const rad = baseR * (0.85 + Math.sin(t * 0.9 + i * 0.7) * 0.14);
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        ctx.fillStyle = `rgba(235, 235, 235, ${0.14 + (i % 3 === 0 ? 0.24 : 0.08) + h * 0.18})`;
        ctx.fillText(i % 2 === 0 ? '1' : '0', px, py);
      }

      // Centered minimal monochrome clock glyph (cached once per second)
      const nowMs = performance.now();
      if (nowMs - lastClockCheck >= 1000) {
        lastClockCheck = nowMs;
        cachedClock = new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
      }
      ctx.font = '600 32px "Space Grotesk", sans-serif';
      ctx.fillStyle = `rgba(245, 245, 245, ${0.78 + h * 0.2})`;
      ctx.fillText(cachedClock, cx, cy - 4);

      ctx.font = '400 9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('START ENVIRONMENT // LIVE', cx, cy + 22);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('CUSTOM NEW TAB // PARTICLE FIELD', 18, 24);
    };

    const drawSashtya = (t: number, h: number) => {
      drawGrid(32);
      const midY = height * 0.54;

      ctx.beginPath();
      for (let x = 0; x <= width; x += 4) {
        const nx = x / width;
        const cycle = (nx * 2.2 - t * 0.16 + 10) % 1;
        let pulse = 0;
        if (cycle > 0.42 && cycle < 0.46) pulse = -0.25;
        else if (cycle >= 0.46 && cycle < 0.49) pulse = 1.0;
        else if (cycle >= 0.49 && cycle < 0.53) pulse = -0.45;
        else if (cycle >= 0.58 && cycle < 0.67) {
          pulse = Math.sin(((cycle - 0.58) / 0.09) * Math.PI) * 0.28;
        }
        const y = midY - pulse * (height * 0.24) + Math.sin(nx * 10 + t) * 2.5;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(245, 245, 245, ${0.48 + h * 0.38})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x <= width; x += 6) {
        const nx = x / width;
        const y = midY + 34 + Math.sin(nx * 6 - t * 0.9) * (8 + h * 5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(175, 175, 175, ${0.22 + h * 0.25})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      const scanX = ((t * 48) % (width + 60)) - 30;
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.14 + h * 0.18})`;
      ctx.beginPath();
      ctx.moveTo(scanX, 18);
      ctx.lineTo(scanX, height - 18);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '400 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('CLINICAL SIGNAL // VITAL FLOW', 18, 24);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('01001100 · CARE INTERFACE', 18, height - 16);
    };

    const drawSkillDNA = (t: number, h: number) => {
      drawGrid(36);
      const cx = width * 0.5;
      const amp = Math.min(width * 0.27, 94) * (1 + h * 0.12);
      const steps = 22;

      ctx.font = '400 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < steps; i++) {
        const frac = i / (steps - 1);
        const y = 34 + frac * (height - 68);
        const angle = frac * Math.PI * 3.1 + t * (0.75 + h * 0.45);
        const x1 = cx + Math.sin(angle) * amp;
        const x2 = cx - Math.sin(angle) * amp;
        const depth = Math.cos(angle);

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 + Math.abs(depth) * 0.12 + h * 0.08})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(245, 245, 245, ${0.28 + (depth * 0.5 + 0.5) * 0.65})`;
        ctx.fillText(i % 2 === 0 ? '1' : '0', x1, y);

        ctx.fillStyle = `rgba(175, 175, 175, ${0.22 + (-depth * 0.5 + 0.5) * (0.45 + h * 0.3)})`;
        ctx.fillText(i % 2 === 0 ? '0' : '1', x2, y);
      }

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '400 10px "JetBrains Mono", monospace';
      ctx.fillText('SKILL TOPOLOGY // PLANLEY MATRIX', 18, 24);
    };

    const drawEchoes = (t: number, h: number) => {
      const cx = width * (0.5 + (pointer.nx - 0.5) * 0.04 * h);
      const cy = height * (0.52 + (pointer.ny - 0.5) * 0.05 * h);

      ctx.fillStyle = 'rgba(235, 235, 235, 0.25)';
      for (let i = 0; i < 46; i++) {
        const sx = ((i * 197.3) % 1) * width;
        const sy = ((i * 311.7) % 1) * height;
        ctx.fillRect(sx, sy, 1, 1);
      }

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.stroke();

      const orbits = [
        { rx: 0.12, ry: 0.14, speed: 0.65, size: 2.2, label: '01' },
        { rx: 0.2, ry: 0.23, speed: 0.42, size: 2.8, label: '02' },
        { rx: 0.29, ry: 0.33, speed: 0.27, size: 3.4, label: '03' },
        { rx: 0.39, ry: 0.44, speed: 0.17, size: 4.1, label: '04' },
        { rx: 0.47, ry: 0.54, speed: 0.11, size: 3.0, label: '05' },
      ];

      // Subtle white star glow
      const starGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 28 + h * 10);
      starGlow.addColorStop(0, `rgba(255, 255, 255, ${0.26 + h * 0.16})`);
      starGlow.addColorStop(1, 'rgba(6, 6, 6, 0)');
      ctx.fillStyle = starGlow;
      ctx.fillRect(cx - 40, cy - 40, 80, 80);

      ctx.beginPath();
      ctx.arc(cx, cy, 4.5 + h * 1.2, 0, Math.PI * 2);
      ctx.fillStyle = '#F5F5F5';
      ctx.fill();

      const scaleX = Math.min(width * 0.92, height * 2.1);
      const scaleY = height * 0.84;

      ctx.textAlign = 'left';
      ctx.font = '400 9px "JetBrains Mono", monospace';
      for (let i = 0; i < orbits.length; i++) {
        const orb = orbits[i];
        const rx = scaleX * orb.rx;
        const ry = scaleY * orb.ry;

        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, -0.09, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.07 + h * 0.06})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        const ang = t * orb.speed + i * 1.4;
        const cosR = Math.cos(-0.09);
        const sinR = Math.sin(-0.09);
        const lx = Math.cos(ang) * rx;
        const ly = Math.sin(ang) * ry;
        const px = cx + lx * cosR - ly * sinR;
        const py = cy + lx * sinR + ly * cosR;

        ctx.beginPath();
        ctx.arc(px, py, orb.size, 0, Math.PI * 2);
        ctx.fillStyle = i === 2 ? '#FFFFFF' : '#BDBDBD';
        ctx.fill();

        if (h > 0.15) {
          ctx.fillStyle = `rgba(185, 185, 185, ${0.5 * h})`;
          ctx.fillText(`ORB-${orb.label}`, px + 8, py - 6);
        }
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '400 10px "JetBrains Mono", monospace';
      ctx.fillText('ORBITAL TELEMETRY // 3D SPATIAL STUDY', 18, 24);
    };

    const drawSpillATea = (t: number, h: number) => {
      drawGrid(28);
      const rows = 7;
      const topPad = 42;
      const rowGap = (height - 70) / rows;

      ctx.textAlign = 'left';
      ctx.font = '400 10px "JetBrains Mono", monospace';
      for (let r = 0; r < rows; r++) {
        const y = topPad + r * rowGap;
        const pulse = 0.5 + 0.5 * Math.sin(t * (1.2 + r * 0.25) + r * 1.7);
        const barW =
          (width - 110) *
          (0.28 + ((r * 37) % 55) / 100) *
          (0.85 + pulse * 0.15);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(`ANON#${String(104 + r * 19)}`, 18, y + 8);

        ctx.fillStyle =
          r === 2
            ? `rgba(245, 245, 245, ${0.22 + h * 0.25})`
            : `rgba(245, 245, 245, ${0.07 + pulse * 0.11 + h * 0.09})`;
        ctx.fillRect(88, y, Math.max(24, barW), 9);

        ctx.fillStyle = `rgba(155, 155, 155, ${0.26 + h * 0.35})`;
        const bitStr = (Math.floor(t * 2) + r) % 2 === 0 ? '0110' : '1001';
        ctx.fillText(bitStr, 96 + Math.max(24, barW), y + 8);
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('ANONYMOUS THREAD STREAM // REDACTED', 18, 22);
    };

    const tick = () => {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);

      const targetHover = hoveredRef.current ? 1 : 0;
      hoverSmooth += (targetHover - hoverSmooth) * 0.08;
      if (!reducedMotion) {
        phase += 0.016 * (1 + hoverSmooth * 0.65);
      }

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      if (type === 'newtab') drawNewTab(phase, hoverSmooth);
      else if (type === 'sashtya') drawSashtya(phase, hoverSmooth);
      else if (type === 'skilldna') drawSkillDNA(phase, hoverSmooth);
      else if (type === 'echoes') drawEchoes(phase, hoverSmooth);
      else drawSpillATea(phase, hoverSmooth);
    };

    startRaf();

    return () => {
      stopRaf();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointermove', onMove);
    };
  }, [type, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
