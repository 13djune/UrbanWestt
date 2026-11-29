import { useCallback, useEffect, useRef } from 'react';
import { useFrame } from '../hooks/useFrame';
import { NeedleEngine } from '../lib/needleEngine';

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, label, [role="button"], [data-interactive="true"]';

export function NeedleCursor() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const fallbackEngineRef = useRef<NeedleEngine | null>(null);
  const workerRef = useRef<Worker | null>(null);

  // Coalesced pointer packet queued at most once per animation frame
  const pendingMoveRef = useRef<{
    dirty: boolean;
    x: number;
    y: number;
    interactive: boolean;
    light: boolean;
  }>({
    dirty: false,
    x: 0,
    y: 0,
    interactive: false,
    light: false,
  });

  // Zero-re-render requestAnimationFrame loop via useFrame:
  // - Flushes coalesced pointer packets to the Web Worker (eliminating 1000Hz postMessage flooding)
  // - Or advances main-thread Verlet thread interpolation directly on NeedleEngine fallback
  const onFrame = useCallback((now: number) => {
    const pending = pendingMoveRef.current;
    const worker = workerRef.current;

    if (worker) {
      if (pending.dirty) {
        pending.dirty = false;
        worker.postMessage({
          type: 'move',
          x: pending.x,
          y: pending.y,
          interactive: pending.interactive,
          light: pending.light,
        });
      }
      // Worker runs its own internal rAF loop; main-thread hook sleeps immediately
      return false;
    }

    const engine = fallbackEngineRef.current;
    if (!engine) return false;

    if (pending.dirty) {
      pending.dirty = false;
      engine.move(pending.x, pending.y, pending.interactive, pending.light);
    }

    return engine.step(now);
  }, []);

  const { wake, stop } = useFrame(onFrame);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    if (!finePointerQuery.matches) {
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Create a fresh GPU-composited canvas per mount so StrictMode remounts
    // can safely call transferControlToOffscreen() without InvalidStateError.
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'block w-full h-full transform-gpu [contain:strict]';
    host.appendChild(canvas);

    document.documentElement.classList.add('uw-needle-cursor');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let offscreenActive = false;
    if (
      typeof Worker !== 'undefined' &&
      typeof canvas.transferControlToOffscreen === 'function'
    ) {
      try {
        const offscreen = canvas.transferControlToOffscreen();
        const worker = new Worker(
          new URL('../workers/needleCursor.worker.ts', import.meta.url),
          { type: 'module' }
        );
        worker.postMessage(
          {
            type: 'init',
            canvas: offscreen,
            width,
            height,
            dpr,
            reducedMotion: reducedMotionQuery.matches,
          },
          [offscreen]
        );
        workerRef.current = worker;
        offscreenActive = true;
      } catch {
        workerRef.current?.terminate();
        workerRef.current = null;
        offscreenActive = false;
      }
    }

    if (!offscreenActive) {
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) {
        canvas.remove();
        document.documentElement.classList.remove('uw-needle-cursor');
        return;
      }
      fallbackEngineRef.current = new NeedleEngine(
        canvas,
        ctx,
        width,
        height,
        dpr,
        reducedMotionQuery.matches
      );
    }

    let visible = false;
    let lastX = width * 0.5;
    let lastY = height * 0.5;
    let lastTarget: EventTarget | null = null;
    let isInteractive = false;
    let isLightSurface = false;
    let lastScrollCheck = 0;
    let scrollCheckRaf = 0;

    // Cached DOM inspection: only runs closest() when crossing into a new element
    const inspectTarget = (target: EventTarget | null, force = false) => {
      if (!force && target === lastTarget) return;
      lastTarget = target;

      if (!(target instanceof Element)) {
        isInteractive = false;
        isLightSurface = false;
        return;
      }

      isInteractive = Boolean(target.closest(INTERACTIVE_SELECTOR));
      const surfaceEl = target.closest('[data-surface]');
      isLightSurface = surfaceEl?.getAttribute('data-surface') === 'light';
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'resize', width, height, dpr });
      } else {
        fallbackEngineRef.current?.resize(width, height, dpr);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastX = e.clientX;
      lastY = e.clientY;
      visible = true;
      inspectTarget(e.target);

      const pending = pendingMoveRef.current;
      pending.x = lastX;
      pending.y = lastY;
      pending.interactive = isInteractive;
      pending.light = isLightSurface;
      pending.dirty = true;

      if (fallbackEngineRef.current) {
        fallbackEngineRef.current.resetTimestamp(performance.now());
      }
      wake();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastX = e.clientX;
      lastY = e.clientY;
      visible = true;
      inspectTarget(e.target, true);
      pendingMoveRef.current.dirty = false;

      if (workerRef.current) {
        workerRef.current.postMessage({
          type: 'down',
          x: lastX,
          y: lastY,
          interactive: isInteractive,
          light: isLightSurface,
        });
      } else if (fallbackEngineRef.current) {
        fallbackEngineRef.current.down(lastX, lastY, isInteractive, isLightSurface);
        fallbackEngineRef.current.resetTimestamp(performance.now());
        wake();
      }
    };

    const handlePointerUp = () => {
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'up' });
      } else if (fallbackEngineRef.current) {
        fallbackEngineRef.current.up();
        wake();
      }
    };

    // Throttled scroll surface check so elementFromPoint never blocks scroll frames
    const handleScroll = () => {
      if (!visible || scrollCheckRaf) return;
      const now = performance.now();
      if (now - lastScrollCheck < 140) return;

      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        lastScrollCheck = performance.now();
        if (!visible) return;
        const el = document.elementFromPoint(lastX, lastY);
        if (!el) return;

        const prevInteractive = isInteractive;
        const prevLight = isLightSurface;
        inspectTarget(el, true);

        if (prevInteractive !== isInteractive || prevLight !== isLightSurface) {
          if (workerRef.current) {
            workerRef.current.postMessage({
              type: 'context',
              interactive: isInteractive,
              light: isLightSurface,
            });
          } else if (fallbackEngineRef.current) {
            fallbackEngineRef.current.setContext(isInteractive, isLightSurface);
            wake();
          }
        }
      });
    };

    const handleMouseLeave = () => {
      visible = false;
      pendingMoveRef.current.dirty = false;
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'leave' });
      } else {
        fallbackEngineRef.current?.leave();
        stop();
      }
    };

    const handleMouseEnter = () => {
      visible = true;
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'enter' });
      } else if (fallbackEngineRef.current) {
        fallbackEngineRef.current.enter();
        fallbackEngineRef.current.resetTimestamp(performance.now());
        wake();
      }
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'reduced', value: e.matches });
      } else {
        fallbackEngineRef.current?.setReducedMotion(e.matches);
      }
    };

    const handleFinePointerChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        visible = false;
        pendingMoveRef.current.dirty = false;
        if (workerRef.current) {
          workerRef.current.postMessage({ type: 'leave' });
        } else {
          fallbackEngineRef.current?.leave();
          stop();
        }
        document.documentElement.classList.remove('uw-needle-cursor');
      } else {
        document.documentElement.classList.add('uw-needle-cursor');
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    finePointerQuery.addEventListener('change', handleFinePointerChange);

    return () => {
      stop();
      if (scrollCheckRaf) window.cancelAnimationFrame(scrollCheckRaf);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      finePointerQuery.removeEventListener('change', handleFinePointerChange);
      workerRef.current?.terminate();
      workerRef.current = null;
      fallbackEngineRef.current = null;
      canvas.remove();
      document.documentElement.classList.remove('uw-needle-cursor');
    };
  }, [wake, stop]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] hidden [@media(pointer:fine)]:block transform-gpu [contain:strict]"
    />
  );
}
