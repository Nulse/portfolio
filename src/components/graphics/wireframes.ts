import { type Field, type Layer, pointerReach } from "./field";

// Surfaces drawn as a net of lines, turning slowly. Each is computed from its
// equation. They lean towards the pointer and swell under it.

type Point = [number, number, number];
type Surface = (u: number, v: number, field: Field) => Point;
type Wireframe = {
  surface: Surface;
  // Number of lines along each direction, 0 for none.
  lines: [number, number];
  // Angle of view above the horizon, in radians.
  pitch: number;
  // Lean of the axis of rotation.
  roll: number;
  size: number;
};

const TURN = Math.PI * 2;
const STEPS = 72;
const ROTATION_SPEED = 3.2;
const LEAN = 0.35;
const SWELL = 0.22;
const CAMERA_DISTANCE = 4.2;

// From the back to the front.
const DEPTHS = [0.4, 0.7, 1];

// Sphere whose ground follows the noise.
const globe: Surface = (u, v, { noise, time }) => {
  const x = Math.sin(v * Math.PI) * Math.cos(u * TURN);
  const y = Math.cos(v * Math.PI);
  const z = Math.sin(v * Math.PI) * Math.sin(u * TURN);
  const radius = 1 + noise(x * 1.2 + time, y * 1.2, z * 1.2) * 0.16;
  return [x * radius, y * radius, z * radius];
};

const torus: Surface = (u, v) => {
  const ring = 0.6 + 0.4 * Math.cos(v * TURN);
  return [
    ring * Math.cos(u * TURN),
    0.4 * Math.sin(v * TURN),
    ring * Math.sin(u * TURN),
  ];
};

// Straight lines between two circles, the second one turned: they draw a waist.
const hourglass: Surface = (u, v, { time }) => {
  const twist = Math.PI * (0.72 + 0.1 * Math.sin(time * 4));
  const low = u * TURN;
  const high = low + twist;
  return [
    0.8 * (Math.cos(low) * (1 - v) + Math.cos(high) * v),
    1.9 * v - 0.95,
    0.8 * (Math.sin(low) * (1 - v) + Math.sin(high) * v),
  ];
};

// Band that makes one and a half turns on itself before it closes.
const ribbon: Surface = (u, v) => {
  const across = (v - 0.5) * 0.85;
  const angle = u * TURN * 1.5;
  const ring = 0.75 + across * Math.cos(angle);
  return [
    ring * Math.cos(u * TURN),
    across * Math.sin(angle),
    ring * Math.sin(u * TURN),
  ];
};

// Disc of ground seen from above, with one peak. The square net is rounded.
const summit: Surface = (u, v, { noise, time }) => {
  const [a, b] = [u * 2 - 1, v * 2 - 1];
  const x = a * Math.sqrt(1 - b ** 2 / 2);
  const z = b * Math.sqrt(1 - a ** 2 / 2);
  const distance2 = x ** 2 + z ** 2;
  const ground =
    noise(x * 1.5, z * 1.5, time) * 0.4 + noise(x * 3.4, z * 3.4, time) * 0.16;
  const height =
    0.75 * Math.exp(-distance2 * 4.5) + ground * Math.max(0, 1 - distance2);
  return [x, height - 0.2, z];
};

const WIREFRAMES = {
  globe: { surface: globe, lines: [28, 18], pitch: 0.45, roll: 0.3, size: 1 },
  tore: { surface: torus, lines: [44, 22], pitch: 0.7, roll: 0.3, size: 1.1 },
  sablier: {
    surface: hourglass,
    lines: [60, 9],
    pitch: 0.3,
    roll: 0.35,
    size: 0.9,
  },
  ruban: { surface: ribbon, lines: [90, 9], pitch: 0.75, roll: 0.25, size: 1 },
  sommet: { surface: summit, lines: [46, 46], pitch: 0.5, roll: 0, size: 1.2 },
} satisfies Record<string, Wireframe>;

export type WireframeName = keyof typeof WIREFRAMES;
export const WIREFRAME_NAMES = Object.keys(WIREFRAMES) as WireframeName[];

export function wireframe(name: WireframeName, field: Field): Layer[] {
  const { surface, lines, pitch, roll, size }: Wireframe = WIREFRAMES[name];
  const project = projection(field, pitch, roll, size);
  const paths = DEPTHS.map(() => new Path2D());

  const trace = (at: (step: number) => Point) => {
    let previous = project(at(0));
    for (let step = 1; step <= STEPS; step++) {
      const next = project(at(step / STEPS));
      const path = paths[depthIndex((previous.depth + next.depth) / 2)];
      path.moveTo(previous.x, previous.y);
      path.lineTo(next.x, next.y);
      previous = next;
    }
  };

  const [along, across] = lines;
  for (let line = 0; line < along; line++) {
    trace((v) => surface(line / along, v, field));
  }
  for (let line = 0; line <= across; line++) {
    trace((u) => surface(u, line / across, field));
  }

  return paths.map((path, index) => ({
    path,
    weight: 1,
    opacity: DEPTHS[index],
  }));
}

function depthIndex(depth: number) {
  const share = (depth + 1) / 2;
  return Math.min(
    DEPTHS.length - 1,
    Math.max(0, Math.floor(share * DEPTHS.length)),
  );
}

// Turns the surface, tilts it, and places it on the canvas with a little
// perspective. Depth goes from about -1 (back) to 1 (front).
function projection(field: Field, pitch: number, roll: number, size: number) {
  const { width, height, time, focus, pointer } = field;
  const radius = Math.min(width, height) * 0.38 * size;
  const [centerX, centerY] = [focus[0] * width, focus[1] * height];
  const lean = LEAN * pointer.presence;
  const yaw = time * ROTATION_SPEED + (lean * (pointer.x - centerX)) / width;
  const tilt = pitch + (lean * (pointer.y - centerY)) / height;
  const [cosYaw, sinYaw] = [Math.cos(yaw), Math.sin(yaw)];
  const [cosTilt, sinTilt] = [Math.cos(tilt), Math.sin(tilt)];
  const [cosRoll, sinRoll] = [Math.cos(roll), Math.sin(roll)];

  return ([x, y, z]: Point) => {
    const turnedX = x * cosYaw - z * sinYaw;
    const turnedZ = x * sinYaw + z * cosYaw;
    const tiltedY = y * cosTilt - turnedZ * sinTilt;
    const depth = y * sinTilt + turnedZ * cosTilt;
    const scale = (radius * CAMERA_DISTANCE) / (CAMERA_DISTANCE - depth);
    const screenX = centerX + (turnedX * cosRoll - tiltedY * sinRoll) * scale;
    const screenY = centerY - (turnedX * sinRoll + tiltedY * cosRoll) * scale;
    const swell = SWELL * pointerReach(field, screenX, screenY);
    return {
      x: screenX + (screenX - pointer.x) * swell,
      y: screenY + (screenY - pointer.y) * swell,
      depth,
    };
  };
}
