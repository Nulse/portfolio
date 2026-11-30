"use client";

import { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";
import type { Field, Layer, Pointer } from "./field";
import { relief } from "./relief";
import { WIREFRAME_NAMES, wireframe } from "./wireframes";

// Motif drawn on a canvas, with a slow drift and a light answer to the pointer.
// Frozen under prefers-reduced-motion, paused off screen. Its colour is the CSS
// `color` of the element, its summit the custom properties --motif-x and
// --motif-y.

type MotifFieldProps = { className?: string; seed?: number };

const IDLE_INTERVAL = 1000 / 30;
const DRIFT_SPEED = 0.03;

// Time for the eased pointer to cover two thirds of the way, in milliseconds.
const FOLLOW_TIME = 220;
const PRESENCE_TIME = 420;

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function readStyle(canvas: HTMLCanvasElement) {
  const computed = getComputedStyle(canvas);
  const fraction = (name: string) => {
    const value = Number.parseFloat(computed.getPropertyValue(name));
    return Number.isFinite(value) ? value : 0.5;
  };
  const focus: [number, number] = [
    fraction("--motif-x"),
    fraction("--motif-y"),
  ];
  return { color: computed.color, focus };
}

// On trial: chosen in the development panel.
function layersOf(field: Field): Layer[] {
  const { motif } = document.documentElement.dataset;
  const name = WIREFRAME_NAMES.find((candidate) => candidate === motif);
  return name ? wireframe(name, field) : relief(field);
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
    const pointer: Pointer = { x: 0, y: 0, presence: 0 };
    const target = { x: 0, y: 0, inside: false };
    let width = 0;
    let height = 0;
    let visible = false;
    let frame = 0;
    let lastDraw = startedAt;

    const draw = (now: number) => {
      const { color, focus } = readStyle(canvas);
      const time = reducedMotion.matches
        ? 0
        : ((now - startedAt) / 1000) * DRIFT_SPEED;
      const field = { width, height, time, noise, focus, pointer };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.strokeStyle = color;
      for (const { path, weight, opacity } of layersOf(field)) {
        ctx.lineWidth = weight;
        ctx.globalAlpha = opacity;
        ctx.stroke(path);
      }
      ctx.globalAlpha = 1;
    };

    // Damped towards the real pointer, at the same speed on every screen.
    const follow = (elapsed: number) => {
      const step = 1 - Math.exp(-elapsed / FOLLOW_TIME);
      pointer.x += (target.x - pointer.x) * step;
      pointer.y += (target.y - pointer.y) * step;
      pointer.presence +=
        ((target.inside ? 1 : 0) - pointer.presence) *
        (1 - Math.exp(-elapsed / PRESENCE_TIME));
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const elapsed = now - lastDraw;
      const idle = pointer.presence < 0.01 && !target.inside;
      if (idle && elapsed < IDLE_INTERVAL) return;
      lastDraw = now;
      follow(Math.min(elapsed, 100));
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
      // Enters where it is, instead of travelling from its last position.
      if (inside && pointer.presence < 0.01) {
        pointer.x = x;
        pointer.y = y;
      }
      target.inside = inside;
      if (inside) {
        target.x = x;
        target.y = y;
      }
    };

    const onPointerLeave = () => {
      target.inside = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      reducedMotion.removeEventListener("change", start);
    };
  }, [seed]);

  // Decorative: a canvas without fallback content is skipped by screen readers.
  return <canvas ref={canvasRef} className={className} />;
}
