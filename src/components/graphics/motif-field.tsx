"use client";

import { useEffect, useRef } from "react";
import { createNoise3D, type NoiseFunction3D } from "simplex-noise";

// Generative line motif drawn on a canvas: one colour (the element's CSS
// `color`), animated slowly, frozen under prefers-reduced-motion and paused
// off screen. The active motif comes from html[data-motif] while the
// direction is being explored.

export const MOTIFS = ["topo", "flow", "rings"] as const;
export type Motif = (typeof MOTIFS)[number];

type MotifFieldProps = { className?: string; seed?: number };

type DrawContext = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  noise: NoiseFunction3D;
  random: () => number;
  // Centre of the motif, as fractions of the canvas (CSS --motif-x/-y).
  focusX: number;
  focusY: number;
};

const FRAME_INTERVAL = 1000 / 30;
const SPEED: Record<Motif, number> = { topo: 0.07, flow: 0.06, rings: 0.1 };

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isMotif(value: string | undefined): value is Motif {
  return MOTIFS.some((motif) => motif === value);
}

function readMotif(): Motif {
  const value = document.documentElement.dataset.motif;
  return isMotif(value) ? value : "topo";
}

function readStyle(canvas: HTMLCanvasElement) {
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

/* ---------- Topographic map: marching squares over a noise hill ---------- */

const TOPO_CELL = 7;
const TOPO_LEVELS = 34;

function topoField(
  noise: NoiseFunction3D,
  x: number,
  y: number,
  time: number,
  size: number,
  focus: [number, number],
) {
  const nx = x / size;
  const ny = y / size;
  const hill = 1.1 - Math.hypot(nx - focus[0], ny - focus[1]) * 2.2;
  const detail =
    noise(nx * 1.6, ny * 1.6, time) * 0.55 +
    noise(nx * 3.4, ny * 3.4, time * 1.3 + 7) * 0.22 +
    noise(nx * 7, ny * 7, time * 1.7 + 13) * 0.07;
  return hill + detail;
}

function drawTopo({
  ctx,
  width,
  height,
  time,
  noise,
  focusX,
  focusY,
}: DrawContext) {
  const columns = Math.ceil(width / TOPO_CELL) + 1;
  const rows = Math.ceil(height / TOPO_CELL) + 1;
  const size = Math.max(width, height);
  const focus: [number, number] = [
    (focusX * width) / size,
    (focusY * height) / size,
  ];
  const values = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      values[row * columns + column] = topoField(
        noise,
        column * TOPO_CELL,
        row * TOPO_CELL,
        time,
        size,
        focus,
      );
    }
  }

  const thin = new Path2D();
  const thick = new Path2D();
  const at = (column: number, row: number) => values[row * columns + column];

  for (let level = 0; level < TOPO_LEVELS; level++) {
    const threshold = -0.9 + (level / TOPO_LEVELS) * 2.4;
    const path = level % 5 === 0 ? thick : thin;
    for (let row = 0; row < rows - 1; row++) {
      for (let column = 0; column < columns - 1; column++) {
        const a = at(column, row);
        const b = at(column + 1, row);
        const c = at(column + 1, row + 1);
        const d = at(column, row + 1);
        const crossings: [number, number][] = [];
        const x = column * TOPO_CELL;
        const y = row * TOPO_CELL;
        if (a < threshold !== b < threshold)
          crossings.push([x + ((threshold - a) / (b - a)) * TOPO_CELL, y]);
        if (b < threshold !== c < threshold)
          crossings.push([
            x + TOPO_CELL,
            y + ((threshold - b) / (c - b)) * TOPO_CELL,
          ]);
        if (c < threshold !== d < threshold)
          crossings.push([
            x + TOPO_CELL - ((threshold - c) / (d - c)) * TOPO_CELL,
            y + TOPO_CELL,
          ]);
        if (d < threshold !== a < threshold)
          crossings.push([
            x,
            y + TOPO_CELL - ((threshold - d) / (a - d)) * TOPO_CELL,
          ]);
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

/* ---------- Flow field: streamlines following a noise angle grid ---------- */

const FLOW_CELL = 12;
const FLOW_SPACING = 11;
const FLOW_STEPS = 46;
const FLOW_STEP_LENGTH = 3.2;

function drawFlow({ ctx, width, height, time, noise, random }: DrawContext) {
  const columns = Math.ceil(width / FLOW_CELL) + 2;
  const rows = Math.ceil(height / FLOW_CELL) + 2;
  const size = Math.max(width, height);
  const angles = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const nx = (column * FLOW_CELL) / size;
      const ny = (row * FLOW_CELL) / size;
      angles[row * columns + column] =
        (noise(nx * 1.3, ny * 1.3, time) +
          noise(nx * 3, ny * 3, time + 5) * 0.3) *
        Math.PI *
        1.4;
    }
  }

  const angleAt = (x: number, y: number) => {
    const column = Math.min(
      columns - 1,
      Math.max(0, Math.round(x / FLOW_CELL)),
    );
    const row = Math.min(rows - 1, Math.max(0, Math.round(y / FLOW_CELL)));
    return angles[row * columns + column];
  };

  const path = new Path2D();
  for (let y = 0; y < height; y += FLOW_SPACING) {
    for (let x = 0; x < width; x += FLOW_SPACING) {
      let px = x + random() * FLOW_SPACING;
      let py = y + random() * FLOW_SPACING;
      path.moveTo(px, py);
      for (let step = 0; step < FLOW_STEPS; step++) {
        const angle = angleAt(px, py);
        px += Math.cos(angle) * FLOW_STEP_LENGTH;
        py += Math.sin(angle) * FLOW_STEP_LENGTH;
        if (px < 0 || py < 0 || px > width || py > height) break;
        path.lineTo(px, py);
      }
    }
  }
  ctx.lineWidth = 0.8;
  ctx.stroke(path);
}

/* ---------- Growth rings: concentric lines deformed by noise ---------- */

const RING_COUNT = 46;
const RING_POINTS = 220;

function drawRings({
  ctx,
  width,
  height,
  time,
  noise,
  focusX,
  focusY,
}: DrawContext) {
  const centerX = width * focusX;
  const centerY = height * focusY;
  const maxRadius = Math.hypot(width, height) * 0.6;
  const thin = new Path2D();
  const thick = new Path2D();

  for (let ring = 0; ring < RING_COUNT; ring++) {
    const progress = (ring + 1) / RING_COUNT;
    const radius = progress ** 1.15 * maxRadius;
    const path = ring % 6 === 0 ? thick : thin;
    for (let step = 0; step <= RING_POINTS; step++) {
      const angle = (step / RING_POINTS) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const wobble =
        noise(cos * 1.2, sin * 1.2, time + progress * 1.4) * 0.16 +
        noise(cos * 3.5, sin * 3.5, time * 1.4 + progress * 3) * 0.04;
      const r = radius * (1 + wobble);
      const x = centerX + cos * r;
      const y = centerY + sin * r;
      if (step === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
    }
  }

  ctx.lineWidth = 1;
  ctx.stroke(thin);
  ctx.lineWidth = 2;
  ctx.stroke(thick);
}

const DRAW: Record<Motif, (context: DrawContext) => void> = {
  topo: drawTopo,
  flow: drawFlow,
  rings: drawRings,
};

export function MotifField({ className, seed = 7 }: MotifFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const noise = createNoise3D(mulberry32(seed));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let motif = readMotif();
    let style = readStyle(canvas);
    let width = 0;
    let height = 0;
    let visible = false;
    let frame = 0;
    let lastDraw = 0;
    const startedAt = performance.now();

    const draw = (now: number) => {
      const seconds = reducedMotion.matches ? 0 : (now - startedAt) / 1000;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = style.color;
      ctx.lineCap = "round";
      DRAW[motif]({
        ctx,
        width,
        height,
        time: seconds * SPEED[motif],
        noise,
        random: mulberry32(seed),
        focusX: style.focusX,
        focusY: style.focusY,
      });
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

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(canvas);

    // Direction or motif switched from the development panel.
    const attributeObserver = new MutationObserver(() => {
      motif = readMotif();
      style = readStyle(canvas);
      draw(performance.now());
    });
    attributeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motif", "data-variant"],
    });

    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      attributeObserver.disconnect();
      reducedMotion.removeEventListener("change", start);
    };
  }, [seed]);

  // Decorative: a canvas without fallback content is skipped by screen readers.
  return <canvas ref={canvasRef} className={className} />;
}
