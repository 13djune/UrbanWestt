import { useCallback, useEffect, useRef } from 'react';

export interface FrameControls {
  wake: () => void;
  stop: () => void;
}

/**
 * Zero-re-render requestAnimationFrame loop hook.
 * Runs imperative physics/interpolation callbacks completely outside React's render cycle,
 * automatically sleeping when the callback returns `false`.
 */
export function useFrame(callback: (now: number, dt: number) => boolean): FrameControls {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  const rafIdRef = useRef(0);
  const runningRef = useRef(false);
  const lastTimeRef = useRef(0);

  const stop = useCallback(() => {
    if (rafIdRef.current) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
    runningRef.current = false;
  }, []);

  const wake = useCallback(() => {
    if (runningRef.current) return;
    runningRef.current = true;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTimeRef.current) / 1000, 0.001), 0.034);
      lastTimeRef.current = now;

      const keepRunning = callbackRef.current(now, dt);
      if (keepRunning) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        runningRef.current = false;
        rafIdRef.current = 0;
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return { wake, stop };
}
