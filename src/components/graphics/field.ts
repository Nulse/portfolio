import type { NoiseFunction3D } from "simplex-noise";
import { settings } from "./settings";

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

export type Layer = {
  path: Path2D;
  color: string;
  weight: number;
  opacity: number;
};

// Influence of the pointer around it, from 0 to 1.
function pointerReach({ pointer }: Field, x: number, y: number) {
  if (pointer.presence < 0.001) return 0;
  const distance2 = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
  return (
    pointer.presence * Math.exp(-distance2 / (2 * settings.riseRadius ** 2))
  );
}

// Height of the relief at a point of the canvas, about -1 to 1.6.
export function elevation(field: Field, x: number, y: number) {
  const { width, height, time, noise, focus } = field;
  const size = Math.max(width, height);
  const nx = x / size;
  const ny = y / size;
  const sx = nx * settings.scale;
  const sy = ny * settings.scale;
  const hill =
    settings.hillHeight -
    Math.hypot(
      nx - (focus[0] * width) / size,
      ny - (focus[1] * height) / size,
    ) *
      settings.hillSlope;
  return (
    pointerReach(field, x, y) * settings.riseHeight +
    hill +
    noise(sx * 1.6, sy * 1.6, time) * settings.largeWaves +
    noise(sx * 3.4, sy * 3.4, time * 1.3 + 7) * settings.mediumWaves +
    noise(sx * 7, sy * 7, time * 1.7 + 13) * settings.smallWaves
  );
}
