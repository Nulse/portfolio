import type { NoiseFunction3D } from "simplex-noise";

// Relief under the lines: a hill around the summit, and three layers of noise.
// The pointer acts on it here, so every way of drawing it follows.

export const POINTER_EFFECTS = [
  "poussee",
  "releve",
  "derive",
  "lumiere",
  "aucun",
] as const;
type PointerEffect = (typeof POINTER_EFFECTS)[number];

export type Pointer = {
  // Eased position, in pixels, and presence from 0 (away) to 1 (over).
  x: number;
  y: number;
  presence: number;
};

export type Impulse = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  born: number;
};

export type Field = {
  width: number;
  height: number;
  time: number;
  now: number;
  noise: NoiseFunction3D;
  focus: [number, number];
  effect: PointerEffect;
  pointer: Pointer;
  impulses: Impulse[];
};

const PUSH_MAX = 28;
const PUSH_RADIUS = 110;
export const PUSH_LIFETIME = 1400;

const RISE_HEIGHT = 0.34;
const RISE_RADIUS = 170;
const DRIFT_SHARE = 0.07;

// Height of the relief at a point of the canvas, about -1 to 1.6.
export function elevation(field: Field, px: number, py: number) {
  const { width, height, time, noise, focus, effect, pointer } = field;
  const size = Math.max(width, height);
  let x = px;
  let y = py;
  let rise = 0;

  if (effect === "poussee" && field.impulses.length > 0) {
    // Sampling behind the movement drags the lines along with it.
    const [dx, dy] = displacement(x, y, field);
    x -= dx;
    y -= dy;
  }
  if (effect === "derive") {
    x -= (pointer.x - width / 2) * DRIFT_SHARE * pointer.presence;
    y -= (pointer.y - height / 2) * DRIFT_SHARE * pointer.presence;
  }
  if (effect === "releve" && pointer.presence > 0.001) {
    const distance2 = (px - pointer.x) ** 2 + (py - pointer.y) ** 2;
    rise =
      RISE_HEIGHT *
      pointer.presence *
      Math.exp(-distance2 / (2 * RISE_RADIUS ** 2));
  }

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
    rise +
    hill +
    noise(nx * 1.6, ny * 1.6, time) * 0.55 +
    noise(nx * 3.4, ny * 3.4, time * 1.3 + 7) * 0.22 +
    noise(nx * 7, ny * 7, time * 1.7 + 13) * 0.07
  );
}

// Sum of the recent pointer movements around a point, fading with distance and
// age.
function displacement(
  x: number,
  y: number,
  { impulses, now }: Field,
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
