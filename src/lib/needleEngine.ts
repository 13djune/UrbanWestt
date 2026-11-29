export type NeedleRenderContext =
  | CanvasRenderingContext2D
  | OffscreenCanvasRenderingContext2D;

export type NeedleCanvasTarget = HTMLCanvasElement | OffscreenCanvas;

interface StitchMark {
  x: number;
  y: number;
  angle: number;
  life: number;
}

const NODE_COUNT = 13;
const SEGMENT_LENGTH = 7.2;
const BASE_ITERATIONS = 4;
const NEEDLE_LENGTH = 34;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Pure zero-allocation Verlet thread + organic needle physics & dirty-rect renderer.
 * Runs identically inside a Web Worker (OffscreenCanvas) or main-thread fallback.
 */
export class NeedleEngine {
  private canvas: NeedleCanvasTarget;
  private ctx: NeedleRenderContext;

  private width = 0;
  private height = 0;
  private dpr = 1;

  private hasDirtyRect = false;
  private dirtyMinX = 0;
  private dirtyMinY = 0;
  private dirtyMaxX = 0;
  private dirtyMaxY = 0;

  private readonly nx = new Float32Array(NODE_COUNT);
  private readonly ny = new Float32Array(NODE_COUNT);
  private readonly ox = new Float32Array(NODE_COUNT);
  private readonly oy = new Float32Array(NODE_COUNT);

  private visible = false;
  private initialized = false;
  private reducedMotion = false;

  private targetX = 0;
  private targetY = 0;
  private tipTrackX = 0;
  private tipTrackY = 0;
  private prevTrackX = 0;
  private prevTrackY = 0;
  private smoothVx = 0;
  private smoothVy = 0;

  private isInteractive = false;
  private isPressed = false;
  private isLightSurface = false;

  private hoverBlend = 0;
  private clickBlend = 0;
  private threadPluck = 0;
  private currentAngle = -0.82;
  private angularVelocity = 0;
  private currentPlunge = 0;

  private idleFrames = 0;
  private lastTimestamp = 0;
  private readonly stitchMarks: StitchMark[] = [];

  constructor(
    canvas: NeedleCanvasTarget,
    ctx: NeedleRenderContext,
    width: number,
    height: number,
    dpr: number,
    reducedMotion: boolean
  ) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.reducedMotion = reducedMotion;
    this.resize(width, height, dpr);
  }

  resize(width: number, height: number, dpr: number) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.min(Math.max(1, dpr), 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.hasDirtyRect = false;
  }

  setReducedMotion(value: boolean) {
    this.reducedMotion = value;
  }

  setContext(interactive: boolean, lightSurface: boolean) {
    if (interactive && !this.isInteractive) {
      this.threadPluck = Math.max(this.threadPluck, 0.85);
    }
    this.isInteractive = interactive;
    this.isLightSurface = lightSurface;
    this.idleFrames = 0;
  }

  move(x: number, y: number, interactive: boolean, lightSurface: boolean) {
    this.targetX = x;
    this.targetY = y;
    this.visible = true;

    if (!this.initialized) {
      this.tipTrackX = x;
      this.tipTrackY = y;
      this.prevTrackX = x;
      this.prevTrackY = y;
      this.initNodesAt(
        x + Math.cos(this.currentAngle) * NEEDLE_LENGTH,
        y + Math.sin(this.currentAngle) * NEEDLE_LENGTH
      );
    }

    this.setContext(interactive, lightSurface);
  }

  down(x: number, y: number, interactive: boolean, lightSurface: boolean) {
    this.targetX = x;
    this.targetY = y;
    this.visible = true;
    this.isPressed = true;
    this.clickBlend = 1;
    this.threadPluck = 1.4;
    this.angularVelocity += 0.16;

    if (!this.initialized) {
      this.tipTrackX = x;
      this.tipTrackY = y;
      this.prevTrackX = x;
      this.prevTrackY = y;
      this.initNodesAt(
        x + Math.cos(this.currentAngle) * NEEDLE_LENGTH,
        y + Math.sin(this.currentAngle) * NEEDLE_LENGTH
      );
    }

    this.setContext(interactive, lightSurface);

    this.stitchMarks.push({
      x,
      y,
      angle: this.currentAngle,
      life: 1,
    });
    if (this.stitchMarks.length > 5) {
      this.stitchMarks.shift();
    }

    const perpX = -Math.sin(this.currentAngle);
    const perpY = Math.cos(this.currentAngle);
    for (let i = 1; i <= 5 && i < NODE_COUNT; i++) {
      const impulse = Math.sin((i / 5) * Math.PI) * 2.0;
      this.ox[i] -= perpX * impulse;
      this.oy[i] -= perpY * impulse;
    }
  }

  up() {
    this.isPressed = false;
    this.idleFrames = 0;
  }

  leave() {
    this.visible = false;
    this.clearDirty();
  }

  enter() {
    if (this.initialized) {
      this.visible = true;
      this.idleFrames = 0;
    }
  }

  resetTimestamp(now: number) {
    this.lastTimestamp = now;
  }

  private initNodesAt(eyeX: number, eyeY: number) {
    for (let i = 0; i < NODE_COUNT; i++) {
      const px = eyeX + i * 1.4;
      const py = eyeY + i * SEGMENT_LENGTH;
      this.nx[i] = px;
      this.ny[i] = py;
      this.ox[i] = px;
      this.oy[i] = py;
    }
    this.initialized = true;
  }

  private clearDirty() {
    if (!this.hasDirtyRect) return;
    const pad = 22;
    const x = Math.max(0, Math.floor(this.dirtyMinX - pad));
    const y = Math.max(0, Math.floor(this.dirtyMinY - pad));
    const w = Math.min(this.width - x, Math.ceil(this.dirtyMaxX + pad) - x);
    const h = Math.min(this.height - y, Math.ceil(this.dirtyMaxY + pad) - y);
    if (w > 0 && h > 0) {
      this.ctx.clearRect(x, y, w, h);
    }
    this.hasDirtyRect = false;
  }

  /**
   * Advances one frame and renders to the dirty region.
   * Returns `true` if another frame should be scheduled, or `false` to auto-sleep.
   */
  step(now: number): boolean {
    if (!this.visible || !this.initialized) {
      return false;
    }

    if (this.lastTimestamp === 0) {
      this.lastTimestamp = now;
    }
    const dt = Math.min(Math.max((now - this.lastTimestamp) / 1000, 0.001), 0.034);
    const frameScale = Math.max(0.25, dt * 60);
    this.lastTimestamp = now;

    const reduced = this.reducedMotion;

    const stiffness = this.isPressed ? 78 : this.isInteractive ? 68 : 56;
    const posAlpha = reduced ? 1 : 1 - Math.exp(-stiffness * dt);

    this.prevTrackX = this.tipTrackX;
    this.prevTrackY = this.tipTrackY;
    this.tipTrackX = lerp(this.tipTrackX, this.targetX, posAlpha);
    this.tipTrackY = lerp(this.tipTrackY, this.targetY, posAlpha);

    const instVx = (this.tipTrackX - this.prevTrackX) / frameScale;
    const instVy = (this.tipTrackY - this.prevTrackY) / frameScale;
    const velAlpha = 1 - Math.exp(-18 * dt);
    this.smoothVx = lerp(this.smoothVx, instVx, velAlpha);
    this.smoothVy = lerp(this.smoothVy, instVy, velAlpha);
    const speed = Math.sqrt(
      this.smoothVx * this.smoothVx + this.smoothVy * this.smoothVy
    );

    const stateAlpha = 1 - Math.exp(-18 * dt);
    this.hoverBlend = lerp(this.hoverBlend, this.isInteractive ? 1 : 0, stateAlpha);
    this.clickBlend = lerp(
      this.clickBlend,
      this.isPressed ? 1 : 0,
      1 - Math.exp(-24 * dt)
    );
    this.threadPluck *= Math.pow(0.89, frameScale);

    const restAngle = -0.84;
    const hoverAngle = -0.18;
    let targetAngle = lerp(restAngle, hoverAngle, this.hoverBlend);

    if (!reduced && speed > 0.08) {
      const steerX = Math.max(-0.54, Math.min(0.54, this.smoothVx * 0.034));
      const steerY = Math.max(-0.28, Math.min(0.28, this.smoothVy * 0.018));
      const motionWeight = 1 - this.hoverBlend * 0.55;
      targetAngle += (steerX + steerY) * motionWeight;
    }

    targetAngle += this.clickBlend * 0.25;

    if (reduced) {
      this.currentAngle = targetAngle;
      this.angularVelocity = 0;
    } else {
      const springK = 0.18 * frameScale;
      const springDamp = Math.pow(0.75, frameScale);
      this.angularVelocity =
        (this.angularVelocity + (targetAngle - this.currentAngle) * springK) *
        springDamp;
      this.currentAngle += this.angularVelocity;
    }

    const targetPlunge = this.hoverBlend * 2.2 + this.clickBlend * 6.4;
    this.currentPlunge = reduced
      ? targetPlunge
      : lerp(this.currentPlunge, targetPlunge, 1 - Math.exp(-26 * dt));

    const cosA = Math.cos(this.currentAngle);
    const sinA = Math.sin(this.currentAngle);

    const tipX = this.tipTrackX - cosA * this.currentPlunge;
    const tipY = this.tipTrackY - sinA * this.currentPlunge;
    const eyeDist = NEEDLE_LENGTH - 5.2;
    const eyeX = tipX + cosA * eyeDist;
    const eyeY = tipY + sinA * eyeDist;

    // Verlet integration for crimson thread
    const tension = Math.min(1, this.hoverBlend * 0.85 + this.clickBlend * 0.65);
    const damping = lerp(0.915, 0.86, tension);
    const gravity = reduced ? 0.14 : lerp(0.42, 0.16, tension);
    const activeSegLen = SEGMENT_LENGTH * lerp(1, 0.9, tension);

    const { nx, ny, ox, oy } = this;
    nx[0] = eyeX;
    ny[0] = eyeY;
    ox[0] = eyeX;
    oy[0] = eyeY;

    const vibrationAmp = reduced
      ? 0
      : (this.hoverBlend * 0.34 + this.threadPluck * 1.05) *
        Math.min(1.35, 0.55 + speed * 0.08);
    const perpX = -sinA;
    const perpY = cosA;

    let threadMotionEnergy = 0;

    for (let i = 1; i < NODE_COUNT; i++) {
      const vx = (nx[i] - ox[i]) * damping;
      const vy = (ny[i] - oy[i]) * damping;
      ox[i] = nx[i];
      oy[i] = ny[i];

      const exitBias = i <= 2 ? (3 - i) * lerp(0.18, 0.36, tension) : 0;
      const envelope = Math.sin((i / (NODE_COUNT - 1)) * Math.PI);
      const harmonic =
        vibrationAmp > 0.015
          ? Math.sin(now * 0.038 - i * 0.82) * vibrationAmp * envelope
          : 0;

      nx[i] += vx + cosA * exitBias + perpX * harmonic;
      ny[i] += vy + gravity + sinA * exitBias + perpY * harmonic;
      threadMotionEnergy += Math.abs(vx) + Math.abs(vy);
    }

    const iterations = Math.round(lerp(BASE_ITERATIONS, BASE_ITERATIONS + 3, tension));
    for (let iter = 0; iter < iterations; iter++) {
      nx[0] = eyeX;
      ny[0] = eyeY;

      for (let i = 0; i < NODE_COUNT - 1; i++) {
        const dx = nx[i + 1] - nx[i];
        const dy = ny[i + 1] - ny[i];
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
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

    this.clearDirty();

    const ctx = this.ctx;
    const buttX = tipX + cosA * NEEDLE_LENGTH;
    const buttY = tipY + sinA * NEEDLE_LENGTH;
    let minX = Math.min(tipX, buttX, this.targetX);
    let minY = Math.min(tipY, buttY, this.targetY);
    let maxX = Math.max(tipX, buttX, this.targetX);
    let maxY = Math.max(tipY, buttY, this.targetY);

    for (let i = 0; i < NODE_COUNT; i++) {
      if (nx[i] < minX) minX = nx[i];
      if (ny[i] < minY) minY = ny[i];
      if (nx[i] > maxX) maxX = nx[i];
      if (ny[i] > maxY) maxY = ny[i];
    }

    // 1. Click cross-stitch marks
    for (let i = this.stitchMarks.length - 1; i >= 0; i--) {
      const mark = this.stitchMarks[i];
      mark.life -= (reduced ? 0.09 : 0.055) * frameScale;
      if (mark.life <= 0) {
        this.stitchMarks.splice(i, 1);
        continue;
      }
      const len = 5 + (1 - mark.life) * 3.8;
      if (mark.x - len < minX) minX = mark.x - len;
      if (mark.y - len < minY) minY = mark.y - len;
      if (mark.x + len > maxX) maxX = mark.x + len;
      if (mark.y + len > maxY) maxY = mark.y + len;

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

    // 2. Interactive stitch crosshair
    if (this.hoverBlend > 0.05 || this.clickBlend > 0.05) {
      const guideAlpha = Math.min(1, this.hoverBlend * 0.9 + this.clickBlend * 0.45);
      const gap = lerp(4, 2.2, this.hoverBlend) - this.clickBlend * 1.1;
      const tick = 5 + this.clickBlend * 2.6;
      ctx.save();
      ctx.translate(this.targetX, this.targetY);
      ctx.globalAlpha = guideAlpha;
      ctx.strokeStyle = '#E60000';
      ctx.lineWidth = lerp(1.2, 1.8, this.clickBlend);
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

    // 3. Crimson thread spline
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

    ctx.beginPath();
    ctx.moveTo(eyeX, eyeY);
    ctx.lineTo(nx[1], ny[1]);
    ctx.strokeStyle = '#E60000';
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // 4. Metallic needle
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(this.currentAngle);

    const scale = 1 + this.hoverBlend * 0.08 - this.clickBlend * 0.05;
    ctx.scale(scale, scale);

    const primaryBody = this.isLightSurface ? '#000000' : '#FFFFFF';
    const outlineContrast = this.isLightSurface ? '#FFFFFF' : '#000000';
    const sheenHighlight = this.isLightSurface ? '#525252' : '#A3A3A3';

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

    if (this.hoverBlend > 0.15 || this.clickBlend > 0.15) {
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

    this.dirtyMinX = minX;
    this.dirtyMinY = minY;
    this.dirtyMaxX = maxX;
    this.dirtyMaxY = maxY;
    this.hasDirtyRect = true;

    const dxTip = this.targetX - this.tipTrackX;
    const dyTip = this.targetY - this.tipTrackY;
    const pointerSettled =
      dxTip * dxTip + dyTip * dyTip < 0.01 &&
      Math.abs(this.angularVelocity) < 0.0008 &&
      threadMotionEnergy < 0.16 &&
      this.stitchMarks.length === 0 &&
      !this.isInteractive &&
      !this.isPressed &&
      this.threadPluck < 0.02;

    if (pointerSettled) {
      this.idleFrames += 1;
    } else {
      this.idleFrames = 0;
    }

    return this.idleFrames <= 18;
  }
}
