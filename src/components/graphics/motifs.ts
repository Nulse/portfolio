import { elevation, type Field } from "./field";

// Ways of drawing the relief. Each returns what to stroke (or fill), by weight.

export const MOTIFS = ["relief", "gravure", "points", "courants"] as const;
type Motif = (typeof MOTIFS)[number];

type Layer = { path: Path2D; weight: number; fill?: boolean };

const CELL = 7;
const LEVELS = 34;
const LOWEST = -0.9;
const RANGE = 2.4;

// Contour lines, by marching squares.
function relief(field: Field): Layer[] {
  const columns = Math.ceil(field.width / CELL) + 1;
  const rows = Math.ceil(field.height / CELL) + 1;
  const values = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      values[row * columns + column] = elevation(
        field,
        column * CELL,
        row * CELL,
      );
    }
  }

  const thin = new Path2D();
  const thick = new Path2D();
  const levelOf = (value: number) => ((value - LOWEST) / RANGE) * LEVELS;

  for (let row = 0; row < rows - 1; row++) {
    for (let column = 0; column < columns - 1; column++) {
      const index = row * columns + column;
      const a = values[index];
      const b = values[index + 1];
      const c = values[index + columns + 1];
      const d = values[index + columns];
      // Only the levels that cross this cell.
      const first = Math.max(0, Math.ceil(levelOf(Math.min(a, b, c, d))));
      const last = Math.min(
        LEVELS - 1,
        Math.floor(levelOf(Math.max(a, b, c, d))),
      );
      for (let level = first; level <= last; level++) {
        const threshold = LOWEST + (level / LEVELS) * RANGE;
        const path = level % 5 === 0 ? thick : thin;
        crossCell(path, column * CELL, row * CELL, [a, b, c, d], threshold);
      }
    }
  }
  return [
    { path: thin, weight: 1 },
    { path: thick, weight: 2 },
  ];
}

function crossCell(
  path: Path2D,
  x: number,
  y: number,
  [a, b, c, d]: [number, number, number, number],
  threshold: number,
) {
  const points: [number, number][] = [];
  const share = (from: number, to: number) =>
    ((threshold - from) / (to - from)) * CELL;
  if (a < threshold !== b < threshold) points.push([x + share(a, b), y]);
  if (b < threshold !== c < threshold) points.push([x + CELL, y + share(b, c)]);
  if (c < threshold !== d < threshold)
    points.push([x + CELL - share(c, d), y + CELL]);
  if (d < threshold !== a < threshold) points.push([x, y + CELL - share(d, a)]);
  for (let index = 0; index + 1 < points.length; index += 2) {
    path.moveTo(...points[index]);
    path.lineTo(...points[index + 1]);
  }
}

// Parallel lines lifted by the relief, as in an engraving.
function gravure(field: Field): Layer[] {
  const GAP = 11;
  const STEP = 8;
  const LIFT = 64;
  const path = new Path2D();
  for (let y = 0; y < field.height + LIFT; y += GAP) {
    for (let x = 0; x <= field.width; x += STEP) {
      const lifted = y - elevation(field, x, y) * LIFT;
      if (x === 0) path.moveTo(x, lifted);
      else path.lineTo(x, lifted);
    }
  }
  return [{ path, weight: 1 }];
}

// Points that grow with the height.
function points(field: Field): Layer[] {
  const GAP = 13;
  const path = new Path2D();
  for (let y = GAP / 2; y < field.height; y += GAP) {
    for (let x = GAP / 2; x < field.width; x += GAP) {
      const height = elevation(field, x, y);
      // Bands, so that the shape of the relief stays readable.
      const radius = Math.max(0, 1.1 + Math.sin(height * 9) * 1.1);
      if (radius < 0.25) continue;
      path.moveTo(x + radius, y);
      path.arc(x, y, radius, 0, Math.PI * 2);
    }
  }
  return [{ path, weight: 1, fill: true }];
}

// Short strands along the slope, like a current.
function courants(field: Field): Layer[] {
  const GAP = 30;
  const STEP = 7;
  const LENGTH = 11;
  const path = new Path2D();
  for (let row = 0; row * GAP < field.height; row++) {
    for (let column = 0; column * GAP < field.width; column++) {
      let x = column * GAP + (row % 2) * (GAP / 2);
      let y = row * GAP;
      path.moveTo(x, y);
      for (let step = 0; step < LENGTH; step++) {
        const angle = elevation(field, x, y) * Math.PI;
        x += Math.cos(angle) * STEP;
        y += Math.sin(angle) * STEP;
        path.lineTo(x, y);
      }
    }
  }
  return [{ path, weight: 1 }];
}

const DRAWERS: Record<Motif, (field: Field) => Layer[]> = {
  relief,
  gravure,
  points,
  courants,
};

type Style = { color: string; glow: string };

const GLOW_RADIUS = 190;

export function drawMotif(
  ctx: CanvasRenderingContext2D,
  motif: Motif,
  field: Field,
  style: Style,
) {
  const layers = DRAWERS[motif](field);
  paint(ctx, layers, style.color);

  // The lines do not move: those near the pointer take the accent.
  const { pointer } = field;
  if (field.effect !== "lumiere" || pointer.presence < 0.01) return;
  const glow = ctx.createRadialGradient(
    pointer.x,
    pointer.y,
    0,
    pointer.x,
    pointer.y,
    GLOW_RADIUS,
  );
  glow.addColorStop(0, style.glow);
  glow.addColorStop(1, "transparent");
  ctx.globalAlpha = pointer.presence;
  paint(ctx, layers, glow);
  ctx.globalAlpha = 1;
}

function paint(
  ctx: CanvasRenderingContext2D,
  layers: Layer[],
  color: string | CanvasGradient,
) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (const { path, weight, fill } of layers) {
    ctx.lineWidth = weight;
    if (fill) ctx.fill(path);
    else ctx.stroke(path);
  }
}
