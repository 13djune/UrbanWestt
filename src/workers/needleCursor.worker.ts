import { NeedleEngine } from '../lib/needleEngine';

type WorkerMessage =
  | {
      type: 'init';
      canvas: OffscreenCanvas;
      width: number;
      height: number;
      dpr: number;
      reducedMotion: boolean;
    }
  | { type: 'resize'; width: number; height: number; dpr: number }
  | { type: 'reduced'; value: boolean }
  | { type: 'move'; x: number; y: number; interactive: boolean; light: boolean }
  | { type: 'down'; x: number; y: number; interactive: boolean; light: boolean }
  | { type: 'context'; interactive: boolean; light: boolean }
  | { type: 'up' }
  | { type: 'leave' }
  | { type: 'enter' };

let engine: NeedleEngine | null = null;
let rafId = 0;
let running = false;

function scheduleTick() {
  if (running || !engine) return;
  running = true;
  engine.resetTimestamp(performance.now());
  rafId = self.requestAnimationFrame(loop);
}

function stopLoop() {
  if (rafId) {
    self.cancelAnimationFrame(rafId);
    rafId = 0;
  }
  running = false;
}

function loop(now: number) {
  if (!engine) {
    running = false;
    return;
  }
  const keepRunning = engine.step(now);
  if (keepRunning) {
    rafId = self.requestAnimationFrame(loop);
  } else {
    running = false;
    rafId = 0;
  }
}

self.onmessage = (event: MessageEvent<WorkerMessage>) => {
  const msg = event.data;

  switch (msg.type) {
    case 'init': {
      const ctx = msg.canvas.getContext('2d', { alpha: true });
      if (!ctx) return;
      engine = new NeedleEngine(
        msg.canvas,
        ctx,
        msg.width,
        msg.height,
        msg.dpr,
        msg.reducedMotion
      );
      break;
    }
    case 'resize':
      engine?.resize(msg.width, msg.height, msg.dpr);
      break;
    case 'reduced':
      engine?.setReducedMotion(msg.value);
      break;
    case 'move':
      if (!engine) return;
      engine.move(msg.x, msg.y, msg.interactive, msg.light);
      scheduleTick();
      break;
    case 'down':
      if (!engine) return;
      engine.down(msg.x, msg.y, msg.interactive, msg.light);
      scheduleTick();
      break;
    case 'context':
      if (!engine) return;
      engine.setContext(msg.interactive, msg.light);
      scheduleTick();
      break;
    case 'up':
      if (!engine) return;
      engine.up();
      scheduleTick();
      break;
    case 'leave':
      engine?.leave();
      stopLoop();
      break;
    case 'enter':
      if (!engine) return;
      engine.enter();
      scheduleTick();
      break;
  }
};
