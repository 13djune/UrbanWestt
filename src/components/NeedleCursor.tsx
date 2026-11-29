import { useEffect, useRef } from 'react';

interface StitchMark {
  x: number;
  y: number;
  angle: number;
  life: number;
}

const NODE_COUNT = 19;
const SEGMENT_LENGTH = 5.4;
const BASE_ITERATIONS = 6;
const NEEDLE_LENGTH = 34;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function NeedleCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    if (!finePointerQuery.matches) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return;

    document.documentElement.classList.add('uw-needle-cursor');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Zero-allocation typed arrays for high-FPS Verlet thread physics
    const nx = new Float32Array(NODE_COUNT);
    const ny = new Float32Array(NODE_COUNT);
    const ox = new Float32Array(NODE_COUNT);
    const oy = new Float32Array(NODE_COUNT);

    let visible = false;
    let initialized = false;
    let targetX = width * 0.5;
    let targetY = height * 0.5;
    let tipTrackX = targetX;
    let tipTrackY = targetY;
    let prevTrackX = targetX;
    let prevTrackY = targetY;
    let smoothVx = 0;
    let smoothVy = 0;

    let isInteractive = false;
    let isPressed = false;
    let isLightSurface = false;
    let lastTarget: EventTarget | null = null;

    let hoverBlend = 0;
    let clickBlend = 0;
    let threadPluck = 0;
    let currentAngle = -0.82;
    let angularVelocity = 0;
    let currentPlunge = 0;

    let rafId = 0;
    let running = false;
    let idleFrames = 0;
    let lastTimestamp = performance.now();

    const stitchMarks: StitchMark[] = [];

    const initNodesAt = (eyeX: number, eyeY: number) => {
      for (let i = 0; i < NODE_COUNT; i++) {
        const px = eyeX + i * 1.2;
        const py = eyeY + i * SEGMENT_LENGTH;
        nx[i] = px;
        ny[i] = py;
        ox[i] = px;
        oy[i] = py;
      }
      initialized = true;
    };

    const wakeLoop = () => {
      idleFrames = 0;
      if (!running) {
        running = true;
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Cached DOM inspection: only runs closest() when crossing into a new element
    const detectContext = (target: EventTarget | null, force = false) => {
      if (!force && target === lastTarget) return;
      lastTarget = target;

      if (!(target instanceof Element)) {
        isInteractive = false;
        isLightSurface = false;
        return;
      }

      const nextInteractive = Boolean(
        target.closest(
          'a, button, input, select, textarea, label, [role="button"], [data-interactive="true"]'
        )
      );

      if (nextInteractive && !isInteractive) {
        threadPluck = Math.max(threadPluck, 0.85);
      }

      isInteractive = nextInteractive;
      const surfaceEl = target.closest('[data-surface]');
      isLightSurface = surfaceEl?.getAttribute('data-surface') === 'light';
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      if (!initialized) {
        tipTrackX = targetX;
        tipTrackY = targetY;
        prevTrackX = targetX;
        prevTrackY = targetY;
        initNodesAt(
          targetX + Math.cos(currentAngle) * NEEDLE_LENGTH,
          targetY + Math.sin(currentAngle) * NEEDLE_LENGTH
        );
      }

      detectContext(e.target);
      wakeLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      isPressed = true;
      clickBlend = 1;
      threadPluck = 1.45;
      angularVelocity += 0.17;
      detectContext(e.target, true);

      stitchMarks.push({
        x: e.clientX,
        y: e.clientY,
        angle: currentAngle,
        life: 1,
      });
      if (stitchMarks.length > 6) {
        stitchMarks.shift();
      }

      const perpX = -Math.sin(currentAngle);
      const perpY = Math.cos(currentAngle);
      for (let i = 1; i <= 6 && i < NODE_COUNT; i++) {
        const impulse = Math.sin((i / 6) * Math.PI) * 2.1;
        ox[i] -= perpX * impulse;
        oy[i] -= perpY * impulse;
      }

      wakeLoop();
    };

    const handlePointerUp = () => {
      isPressed = false;
      wakeLoop();
    };

    const handleScroll = () => {
      if (!visible) return;
      // Re-check surface luminance underneath stationary pointer when scrolling between dark/light blocks
      const el = document.elementFromPoint(targetX, targetY);
      if (el) {
        detectContext(el, true);
        wakeLoop();
      }
    };

    const handleMouseLeave = () => {
      visible = false;
      ctx.clearRect(0, 0, width, height);
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const handleMouseEnter = () => {
      if (initialized) {
        visible = true;
        wakeLoop();
      }
    };

    const handleFinePointerChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        visible = false;
        running = false;
        window.cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, width, height);
        document.documentElement.classList.remove('uw-needle-cursor');
      } else {
        document.documentElement.classList.add('uw-needle-cursor');
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    finePointerQuery.addEventListener('change', handleFinePointerChange);

    const tick = (now: number) => {
      if (!visible || !initialized) {
        running = false;
        return;
      }

      const dt = Math.min((now - lastTimestamp) / 1000, 0.04);
      const frameScale = Math.max(0.25, dt * 60);
      lastTimestamp = now;

      const reduced = reducedMotionQuery.matches;

      // Crisp, high-accuracy tip lerp (zero sluggish drag when aiming at controls)
      // while organic fluidity comes from velocity-filtered needle pivot & Verlet thread
      const stiffness = isPressed ? 48 : isInteractive ? 40 : 30;
      const posAlpha = reduced ? 1 : 1 - Math.exp(-stiffness * dt);

      prevTrackX = tipTrackX;
      prevTrackY = tipTrackY;
      tipTrackX = lerp(tipTrackX, targetX, posAlpha);
      tipTrackY = lerp(tipTrackY, targetY, posAlpha);

      const instVx = (tipTrackX - prevTrackX) / frameScale;
      const instVy = (tipTrackY - prevTrackY) / frameScale;
      const velAlpha = 1 - Math.exp(-16 * dt);
      smoothVx = lerp(smoothVx, instVx, velAlpha);
      smoothVy = lerp(smoothVy, instVy, velAlpha);
      const speed = Math.hypot(smoothVx, smoothVy);

      const stateAlpha = 1 - Math.exp(-16 * dt);
      hoverBlend = lerp(hoverBlend, isInteractive ? 1 : 0, stateAlpha);
      clickBlend = lerp(clickBlend, isPressed ? 1 : 0, 1 - Math.exp(-22 * dt));
      threadPluck *= Math.pow(0.89, frameScale);

      // Ergonomic resting angle -> rotated stitch angle on hover -> press plunge
      const restAngle = -0.84;
      const hoverAngle = -0.18;
      let targetAngle = lerp(restAngle, hoverAngle, hoverBlend);

      if (!reduced && speed > 0.08) {
        const steerX = Math.max(-0.56, Math.min(0.56, smoothVx * 0.036));
        const steerY = Math.max(-0.3, Math.min(0.3, smoothVy * 0.02));
        const motionWeight = 1 - hoverBlend * 0.55;
        targetAngle += (steerX + steerY) * motionWeight;
      }

      targetAngle += clickBlend * 0.26;

      if (reduced) {
        currentAngle = targetAngle;
        angularVelocity = 0;
      } else {
        const springK = 0.16 * frameScale;
        const springDamp = Math.pow(0.75, frameScale);
        angularVelocity = (angularVelocity + (targetAngle - currentAngle) * springK) * springDamp;
        currentAngle += angularVelocity;
      }

      const targetPlunge = hoverBlend * 2.4 + clickBlend * 6.8;
      currentPlunge = reduced
        ? targetPlunge
        : lerp(currentPlunge, targetPlunge, 1 - Math.exp(-24 * dt));

      const cosA = Math.cos(currentAngle);
      const sinA = Math.sin(currentAngle);

      const tipX = tipTrackX - cosA * currentPlunge;
      const tipY = tipTrackY - sinA * currentPlunge;
      const eyeDist = NEEDLE_LENGTH - 5.2;
      const eyeX = tipX + cosA * eyeDist;
      const eyeY = tipY + sinA * eyeDist;

      // Verlet sewing thread update
      const tension = Math.min(1, hoverBlend * 0.85 + clickBlend * 0.65);
      const damping = lerp(0.92, 0.865, tension);
      const gravity = reduced ? 0.12 : lerp(0.35, 0.13, tension);
      const activeSegLen = SEGMENT_LENGTH * lerp(1, 0.9, tension);

      nx[0] = eyeX;
      ny[0] = eyeY;
      ox[0] = eyeX;
      oy[0] = eyeY;

      const vibrationAmp = reduced
        ? 0
        : (hoverBlend * 0.36 + threadPluck * 1.1) * Math.min(1.4, 0.55 + speed * 0.08);
      const perpX = -sinA;
      const perpY = cosA;

      let threadMotionEnergy = 0;

      for (let i = 1; i < NODE_COUNT; i++) {
        const vx = (nx[i] - ox[i]) * damping;
        const vy = (ny[i] - oy[i]) * damping;
        ox[i] = nx[i];
        oy[i] = ny[i];

        const exitBias = i <= 3 ? (4 - i) * lerp(0.14, 0.32, tension) : 0;
        const envelope = Math.sin((i / (NODE_COUNT - 1)) * Math.PI);
        const harmonic =
          vibrationAmp > 0.015
            ? Math.sin(now * 0.038 - i * 0.65) * vibrationAmp * envelope
            : 0;

        const dxStep = vx + cosA * exitBias + perpX * harmonic;
        const dyStep = vy + gravity + sinA * exitBias + perpY * harmonic;
        nx[i] += dxStep;
        ny[i] += dyStep;
        threadMotionEnergy += Math.abs(vx) + Math.abs(vy);
      }

      const iterations = Math.round(lerp(BASE_ITERATIONS, BASE_ITERATIONS + 5, tension));
      for (let iter = 0; iter < iterations; iter++) {
        nx[0] = eyeX;
        ny[0] = eyeY;

        for (let i = 0; i < NODE_COUNT - 1; i++) {
          const dx = nx[i + 1] - nx[i];
          const dy = ny[i + 1] - ny[i];
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = (dist - activeSegLen) / dist;

          if (i === 0) {
            nx[1] -= dx * diff;
            ny[1] -= dy * diff;
          } else {
            const hx = dx * diff * 0.5;
            const hy = dy * diff * 0.5;
            nx[i] += hx;
            ny[i] += hy;
            nx[i + 1] -= hx;
            ny[i + 1] -= hy;
          }
        }
      }

      // Draw frame
      ctx.clearRect(0, 0, width, height);

      // 1. Temporary red cross-stitch click marks
      for (let i = stitchMarks.length - 1; i >= 0; i--) {
        const mark = stitchMarks[i];
        mark.life -= (reduced ? 0.09 : 0.05) * frameScale;
        if (mark.life <= 0) {
          stitchMarks.splice(i, 1);
          continue;
        }
        const len = 5 + (1 - mark.life) * 3.8;
        ctx.save();
        ctx.translate(mark.x, mark.y);
        ctx.rotate(mark.angle);
        ctx.globalAlpha = Math.min(1, mark.life * 1.25);
        ctx.strokeStyle = '#E60000';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-len, -len * 0.55);
        ctx.lineTo(len, len * 0.55);
        ctx.moveTo(-len * 0.55, len);
        ctx.lineTo(len * 0.55, -len);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Precision stitch-entry crosshair on hover/click
      if (hoverBlend > 0.05 || clickBlend > 0.05) {
        const guideAlpha = Math.min(1, hoverBlend * 0.9 + clickBlend * 0.45);
        const gap = lerp(4, 2.2, hoverBlend) - clickBlend * 1.1;
        const tick = 5 + clickBlend * 2.6;
        ctx.save();
        ctx.translate(targetX, targetY);
        ctx.globalAlpha = guideAlpha;
        ctx.strokeStyle = '#E60000';
        ctx.lineWidth = lerp(1.2, 1.8, clickBlend);
        ctx.beginPath();
        ctx.moveTo(-gap - tick, 0);
        ctx.lineTo(-gap, 0);
        ctx.moveTo(gap, 0);
        ctx.lineTo(gap + tick, 0);
        ctx.moveTo(0, -gap - tick);
        ctx.lineTo(0, -gap);
        ctx.moveTo(0, gap);
        ctx.lineTo(0, gap + tick);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Smooth crimson thread spline (#E60000)
      ctx.beginPath();
      ctx.moveTo(nx[0], ny[0]);
      for (let i = 1; i < NODE_COUNT - 1; i++) {
        const midX = (nx[i] + nx[i + 1]) * 0.5;
        const midY = (ny[i] + ny[i + 1]) * 0.5;
        ctx.quadraticCurveTo(nx[i], ny[i], midX, midY);
      }
      ctx.lineTo(nx[NODE_COUNT - 1], ny[NODE_COUNT - 1]);
      ctx.strokeStyle = '#E60000';
      ctx.lineWidth = lerp(1.85, 1.45, tension);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Reinforced eye-exit stitch strand
      ctx.beginPath();
      ctx.moveTo(eyeX, eyeY);
      ctx.lineTo(nx[1], ny[1]);
      ctx.strokeStyle = '#E60000';
      ctx.lineWidth = 2.1;
      ctx.stroke();

      // 4. Minimalist metallic needle
      ctx.save();
      ctx.translate(tipX, tipY);
      ctx.rotate(currentAngle);

      const scale = 1 + hoverBlend * 0.08 - clickBlend * 0.05;
      ctx.scale(scale, scale);

      const primaryBody = isLightSurface ? '#000000' : '#FFFFFF';
      const outlineContrast = isLightSurface ? '#FFFFFF' : '#000000';
      const sheenHighlight = isLightSurface ? '#525252' : '#A3A3A3';

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(NEEDLE_LENGTH - 8.5, -1.65);
      ctx.lineTo(NEEDLE_LENGTH, -1.05);
      ctx.lineTo(NEEDLE_LENGTH, 1.05);
      ctx.lineTo(NEEDLE_LENGTH - 8.5, 1.65);
      ctx.closePath();
      ctx.strokeStyle = outlineContrast;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(NEEDLE_LENGTH - 8.5, -1.4);
      ctx.lineTo(NEEDLE_LENGTH, -0.82);
      ctx.lineTo(NEEDLE_LENGTH, 0.82);
      ctx.lineTo(NEEDLE_LENGTH - 8.5, 1.4);
      ctx.closePath();
      ctx.fillStyle = primaryBody;
      ctx.fill();

      if (hoverBlend > 0.15 || clickBlend > 0.15) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(7, -0.45);
        ctx.lineTo(7, 0.45);
        ctx.closePath();
        ctx.fillStyle = '#E60000';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.moveTo(7, 0);
      ctx.lineTo(NEEDLE_LENGTH - 9.5, 0);
      ctx.strokeStyle = sheenHighlight;
      ctx.lineWidth = 0.65;
      ctx.stroke();

      ctx.beginPath();
      ctx.rect(NEEDLE_LENGTH - 8, -0.58, 4.4, 1.16);
      ctx.fillStyle = outlineContrast;
      ctx.fill();

      ctx.beginPath();
      ctx.rect(NEEDLE_LENGTH - 6.6, -0.42, 2.2, 0.84);
      ctx.fillStyle = '#E60000';
      ctx.fill();

      ctx.restore();

      // Auto-sleep RAF when pointer & thread have completely settled to save CPU/battery
      const pointerSettled =
        Math.hypot(targetX - tipTrackX, targetY - tipTrackY) < 0.08 &&
        Math.abs(angularVelocity) < 0.0008 &&
        threadMotionEnergy < 0.18 &&
        stitchMarks.length === 0 &&
        !isInteractive &&
        !isPressed &&
        threadPluck < 0.02;

      if (pointerSettled) {
        idleFrames += 1;
      } else {
        idleFrames = 0;
      }

      if (idleFrames > 24) {
        running = false;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      finePointerQuery.removeEventListener('change', handleFinePointerChange);
      document.documentElement.classList.remove('uw-needle-cursor');
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] hidden [@media(pointer:fine)]:block"
    />
  );
}
