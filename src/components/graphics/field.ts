import type { NoiseFunction3D } from "simplex-noise";

// What a motif is drawn from, and the relief under the contour lines: a hill
// around the summit, three layers of noise, the ground rising under the pointer.

export type Pointer = {
  // Eased position, in pixels, and presence from 0 (away) to 1 (over).
  x: number;
  y: number;
  presence: number;
};

export type Field = {
  width: number;
  height: number;
  time: number;
  noise: NoiseFunction3D;
  focus: [number, number];
  pointer: Pointer;
};

// What to stroke, by line weight and opacity.
export type Layer = { path: Path2D; weight: number; opacity: number };

const RISE_HEIGHT = 0.34;
const RISE_RADIUS = 170;

// Influence of the pointer around it, from 0 to 1.
export function pointerReach({ pointer }: Field, x: number, y: number) {
  if (pointer.presence < 0.001) return 0;
  const distance2 = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
  return pointer.presence * Math.exp(-distance2 / (2 * RISE_RADIUS ** 2));
}

// Height of the relief at a point of the canvas, about -1 to 1.6.
export function elevation(field: Field, x: number, y: number) {
  const { width, height, time, noise, focus } = field;
  const size = Math.max(width, height);
  const nx = x / size;
  const ny = y / size;
  const hill =
    1.1 -
    Math.hypot(
      nx - (focus[0] * width) / size,
      ny - (focus[1] * height) / size,
    ) *
      2.2;
  return (
    pointerReach(field, x, y) * RISE_HEIGHT +
    hill +
    noise(nx * 1.6, ny * 1.6, time) * 0.55 +
    noise(nx * 3.4, ny * 3.4, time * 1.3 + 7) * 0.22 +
    noise(nx * 7, ny * 7, time * 1.7 + 13) * 0.07
  );
}
