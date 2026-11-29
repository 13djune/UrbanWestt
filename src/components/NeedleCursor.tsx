import { useEffect, useRef } from 'react';
import { NeedleEngine } from '../lib/needleEngine';

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, label, [role="button"], [data-interactive="true"]';

export function NeedleCursor() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    if (!finePointerQuery.matches) {
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Create a fresh GPU-composited canvas per mount so React StrictMode remounts
    // can safely call transferControlToOffscreen() without InvalidStateError.
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'block w-full h-full transform-gpu [contain:strict]';
    host.appendChild(canvas);

    document.documentElement.classList.add('uw-needle-cursor');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let worker: Worker | null = null;
    let fallbackEngine: NeedleEngine | null = null;
    let fallbackRafId = 0;
    let fallbackRunning = false;

    const wakeFallback = () => {
      if (!fallbackEngine || fallbackRunning) return;
      fallbackRunning = true;
      fallbackEngine.resetTimestamp(performance.now());
      const tick = (now: number) => {
        if (!fallbackEngine) {
          fallbackRunning = false;
          return;
        }
        if (fallbackEngine.step(now)) {
          fallbackRafId = window.requestAnimationFrame(tick);
        } else {
          fallbackRunning = false;
          fallbackRafId = 0;
        }
      };
      fallbackRafId = window.requestAnimationFrame(tick);
    };

    const stopFallback = () => {
      if (fallbackRafId) {
        window.cancelAnimationFrame(fallbackRafId);
        fallbackRafId = 0;
      }
      fallbackRunning = false;
    };

    // Prefer off-main-thread OffscreenCanvas Web Worker when supported
    let offscreenActive = false;
    if (
      typeof Worker !== 'undefined' &&
      typeof canvas.transferControlToOffscreen === 'function'
    ) {
      try {
        const offscreen = canvas.transferControlToOffscreen();
        worker = new Worker(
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
        offscreenActive = true;
      } catch {
        worker?.terminate();
        worker = null;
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
      fallbackEngine = new NeedleEngine(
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
      if (worker) {
        worker.postMessage({ type: 'resize', width, height, dpr });
      } else {
        fallbackEngine?.resize(width, height, dpr);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastX = e.clientX;
      lastY = e.clientY;
      visible = true;
      inspectTarget(e.target);

      if (worker) {
        worker.postMessage({
          type: 'move',
          x: lastX,
          y: lastY,
          interactive: isInteractive,
          light: isLightSurface,
        });
      } else if (fallbackEngine) {
        fallbackEngine.move(lastX, lastY, isInteractive, isLightSurface);
        wakeFallback();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastX = e.clientX;
      lastY = e.clientY;
      visible = true;
      inspectTarget(e.target, true);

      if (worker) {
        worker.postMessage({
          type: 'down',
          x: lastX,
          y: lastY,
          interactive: isInteractive,
          light: isLightSurface,
        });
      } else if (fallbackEngine) {
        fallbackEngine.down(lastX, lastY, isInteractive, isLightSurface);
        wakeFallback();
      }
    };

    const handlePointerUp = () => {
      if (worker) {
        worker.postMessage({ type: 'up' });
      } else if (fallbackEngine) {
        fallbackEngine.up();
        wakeFallback();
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
          if (worker) {
            worker.postMessage({
              type: 'context',
              interactive: isInteractive,
              light: isLightSurface,
            });
          } else if (fallbackEngine) {
            fallbackEngine.setContext(isInteractive, isLightSurface);
            wakeFallback();
          }
        }
      });
    };

    const handleMouseLeave = () => {
      visible = false;
      if (worker) {
        worker.postMessage({ type: 'leave' });
      } else {
        fallbackEngine?.leave();
        stopFallback();
      }
    };

    const handleMouseEnter = () => {
      visible = true;
      if (worker) {
        worker.postMessage({ type: 'enter' });
      } else if (fallbackEngine) {
        fallbackEngine.enter();
        wakeFallback();
      }
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      if (worker) {
        worker.postMessage({ type: 'reduced', value: e.matches });
      } else {
        fallbackEngine?.setReducedMotion(e.matches);
      }
    };

    const handleFinePointerChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        visible = false;
        if (worker) {
          worker.postMessage({ type: 'leave' });
        } else {
          fallbackEngine?.leave();
          stopFallback();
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
      stopFallback();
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
      worker?.terminate();
      canvas.remove();
      document.documentElement.classList.remove('uw-needle-cursor');
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] hidden [@media(pointer:fine)]:block transform-gpu [contain:strict]"
    />
  );
}
