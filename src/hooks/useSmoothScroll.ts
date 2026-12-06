import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Lightweight, frame-rate-independent inertial smooth scrolling for a scroll container.
 * - Intercepts desktop mouse wheel events for buttery eased scrolling
 * - Leaves native touch / trackpad-pinch and prefers-reduced-motion completely intact
 * - Exposes smoothScrollTo(top) so navigation links glide on the same easing curve
 */
export function useSmoothScroll(containerRef: RefObject<HTMLDivElement | null>) {
  const reducedMotion = useReducedMotion();
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const lastFrameRef = useRef(0);

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    runningRef.current = false;
  }, []);

  const startLoop = useCallback(() => {
    const el = containerRef.current;
    if (!el || runningRef.current) return;

    runningRef.current = true;
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const container = containerRef.current;
      if (!container) {
        stopLoop();
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameRef.current) / 1000));
      lastFrameRef.current = now;

      const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
      targetRef.current = Math.max(0, Math.min(maxScroll, targetRef.current));

      // Snappy frame-rate-independent exponential ease-out
      const ease = 1 - Math.exp(-dt * 14);
      currentRef.current += (targetRef.current - currentRef.current) * ease;

      if (Math.abs(targetRef.current - currentRef.current) < 0.4) {
        currentRef.current = targetRef.current;
        container.scrollTop = currentRef.current;
        stopLoop();
        return;
      }

      container.scrollTop = currentRef.current;
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [containerRef, stopLoop]);

  const smoothScrollTo = useCallback(
    (top: number) => {
      const el = containerRef.current;
      if (!el) return;

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const clamped = Math.max(0, Math.min(maxScroll, top));

      if (reducedMotion) {
        stopLoop();
        el.scrollTop = clamped;
        currentRef.current = clamped;
        targetRef.current = clamped;
        return;
      }

      if (!runningRef.current) {
        currentRef.current = el.scrollTop;
      }
      targetRef.current = clamped;
      startLoop();
    },
    [containerRef, reducedMotion, startLoop, stopLoop],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    currentRef.current = el.scrollTop;
    targetRef.current = el.scrollTop;

    const onWheel = (e: WheelEvent) => {
      // Allow browser zoom (Ctrl + wheel) and horizontal scrolling untouched
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      e.preventDefault();

      // Normalize deltaMode (pixels vs lines vs pages)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= el.clientHeight * 0.85;

      if (!runningRef.current) {
        currentRef.current = el.scrollTop;
        targetRef.current = el.scrollTop;
      }

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      targetRef.current = Math.max(0, Math.min(maxScroll, targetRef.current + delta * 1.05));
      startLoop();
    };

    // Sync state whenever the user drags the scrollbar thumb or uses keyboard scrolling
    const onNativeScroll = () => {
      if (!runningRef.current) {
        currentRef.current = el.scrollTop;
        targetRef.current = el.scrollTop;
      }
    };

    const onPointerDown = () => {
      // Stop active wheel momentum immediately if the user grabs the scrollbar
      if (runningRef.current) {
        currentRef.current = el.scrollTop;
        targetRef.current = el.scrollTop;
        stopLoop();
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('scroll', onNativeScroll, { passive: true });
    el.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      stopLoop();
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', onNativeScroll);
      el.removeEventListener('pointerdown', onPointerDown);
    };
  }, [containerRef, reducedMotion, startLoop, stopLoop]);

  return { smoothScrollTo };
}
