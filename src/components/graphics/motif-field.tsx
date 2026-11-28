"use client";

import { useEffect, useRef } from "react";
import { createNoise3D, type NoiseFunction3D } from "simplex-noise";

// Topographic lines drawn on a canvas: one colour (the element's CSS
// `color`), slow drift, a light push in the direction the pointer moves.
// Frozen under prefers-reduced-motion, paused off screen. The centre of the
// relief comes from the CSS custom properties --motif-x and --motif-y.

type MotifFieldProps = { className?: string; seed?: number };

type Impulse = { x: number; y: number; vx: number; vy: number; born: number };

type FieldStyle = { color: string; focusX: number; focusY: number };

const FRAME_INTERVAL = 1000 / 30;
const DRIFT_SPEED = 0.03;
const CELL = 7;
const LEVELS = 34;

// Pointer push: how far, how wide and how long a movement bends the lines.
const PUSH_STRENGTH = 0.35;
const PUSH_MAX = 28;
const PUSH_RADIUS = 110;
const PUSH_LIFETIME = 1400;
const MAX_IMPULSES = 16;

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function readStyle(canvas: HTMLCanvasElement): FieldStyle {
  const computed = getComputedStyle(canvas);
  const fraction = (name: string) => {
    const value = Number.parseFloat(computed.getPropertyValue(name));
    return Number.isFinite(value) ? value : 0.5;
  };
  return {
    color: computed.color,
    focusX: fraction("--motif-x"),
    focusY: fraction("--motif-y"),
  };
}

function elevation(
  noise: NoiseFunction3D,
  nx: number,
  ny: number,
  time: number,
  focus: [number, number],
) {
  const hill = 1.1 - Math.hypot(nx - focus[0], ny - focus[1]) * 2.2;
  return (
    hill +
    noise(nx * 1.6, ny * 1.6, time) * 0.55 +
    noise(nx * 3.4, ny * 3.4, time * 1.3 + 7) * 0.22 +
    noise(nx * 7, ny * 7, time * 1.7 + 13) * 0.07
  );
}

// Sum of the recent pointer movements around a point, fading with
// distance and age.
function displacement(
  x: number,
  y: number,
  impulses: Impulse[],
  now: number,
): [number, number] {
  let dx = 0;
  let dy = 0;
  for (const impulse of impulses) {
    const age = (now - impulse.born) / PUSH_LIFETIME;
    if (age >= 1) continue;
    const distance2 = (x - impulse.x) ** 2 + (y - impulse.y) ** 2;
    const falloff =
      Math.exp(-distance2 / (2 * PUSH_RADIUS ** 2)) * (1 - age) ** 2;
    dx += impulse.vx * falloff;
    dy += impulse.vy * falloff;
  }
  const length = Math.hypot(dx, dy);
  if (length > PUSH_MAX) {
    dx = (dx / length) * PUSH_MAX;
    dy = (dy / length) * PUSH_MAX;
  }
  return [dx, dy];
}

type DrawInput = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  now: number;
  noise: NoiseFunction3D;
  style: FieldStyle;
  impulses: Impulse[];
};

function drawTopo({
  ctx,
  width,
  height,
  time,
  now,
  noise,
  style,
  impulses,
}: DrawInput) {
  const columns = Math.ceil(width / CELL) + 1;
  const rows = Math.ceil(height / CELL) + 1;
  const size = Math.max(width, height);
  const focus: [number, number] = [
    (style.focusX * width) / size,
    (style.focusY * height) / size,
  ];
  const pushing = impulses.length > 0;

  const values = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      let x = column * CELL;
      let y = row * CELL;
      if (pushing) {
        // Sampling behind the movement drags the lines along with it.
        const [dx, dy] = displacement(x, y, impulses, now);
        x -= dx;
        y -= dy;
      }
      values[row * columns + column] = elevation(
        noise,
        x / size,
        y / size,
        time,
        focus,
      );
    }
  }

  const thin = new Path2D();
  const thick = new Path2D();
  const at = (column: number, row: number) => values[row * columns + column];

  for (let level = 0; level < LEVELS; level++) {
    const threshold = -0.9 + (level / LEVELS) * 2.4;
    const path = level % 5 === 0 ? thick : thin;
    for (let row = 0; row < rows - 1; row++) {
      for (let column = 0; column < columns - 1; column++) {
        const a = at(column, row);
        const b = at(column + 1, row);
        const c = at(column + 1, row + 1);
        const d = at(column, row + 1);
        const x = column * CELL;
        const y = row * CELL;
        const crossings: [number, number][] = [];
        if (a < threshold !== b < threshold)
          crossings.push([x + ((threshold - a) / (b - a)) * CELL, y]);
        if (b < threshold !== c < threshold)
          crossings.push([x + CELL, y + ((threshold - b) / (c - b)) * CELL]);
        if (c < threshold !== d < threshold)
          crossings.push([
            x + CELL - ((threshold - c) / (d - c)) * CELL,
            y + CELL,
          ]);
        if (d < threshold !== a < threshold)
          crossings.push([x, y + CELL - ((threshold - d) / (a - d)) * CELL]);
        for (let index = 0; index + 1 < crossings.length; index += 2) {
          path.moveTo(crossings[index][0], crossings[index][1]);
          path.lineTo(crossings[index + 1][0], crossings[index + 1][1]);
        }
      }
    }
  }

  ctx.lineWidth = 1;
  ctx.stroke(thin);
  ctx.lineWidth = 2;
  ctx.stroke(thick);
}

export function MotifField({ className, seed = 7 }: MotifFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const noise = createNoise3D(mulberry32(seed));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startedAt = performance.now();
    let style = readStyle(canvas);
    let impulses: Impulse[] = [];
    let lastPointer: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;
    let visible = false;
    let frame = 0;
    let lastDraw = 0;

    const draw = (now: number) => {
      const time = reducedMotion.matches
        ? 0
        : ((now - startedAt) / 1000) * DRIFT_SPEED;
      impulses = impulses.filter(
        (impulse) => now - impulse.born < PUSH_LIFETIME,
      );
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = style.color;
      ctx.lineCap = "round";
      drawTopo({ ctx, width, height, time, now, noise, style, impulses });
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - lastDraw < FRAME_INTERVAL) return;
      lastDraw = now;
      draw(now);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (reducedMotion.matches) draw(startedAt);
      else frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      draw(performance.now());
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!visible || reducedMotion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x > 0 && y > 0 && x < rect.width && y < rect.height;
      if (lastPointer && inside) {
        impulses.push({
          x,
          y,
          vx: (x - lastPointer.x) * PUSH_STRENGTH,
          vy: (y - lastPointer.y) * PUSH_STRENGTH,
          born: performance.now(),
        });
        if (impulses.length > MAX_IMPULSES) impulses.shift();
      }
      lastPointer = inside ? { x, y } : null;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(canvas);

    // Palette or layout switched from the development panel.
    const attributeObserver = new MutationObserver(() => {
      style = readStyle(canvas);
    });
    attributeObserver.observe(document.documentElement, { attributes: true });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      attributeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      reducedMotion.removeEventListener("change", start);
    };
  }, [seed]);

  // Decorative: a canvas without fallback content is skipped by screen readers.
  return <canvas ref={canvasRef} className={className} />;
}
