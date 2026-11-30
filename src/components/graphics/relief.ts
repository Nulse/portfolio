import { elevation, type Field, type Layer } from "./field";

const CELL = 7;
const LEVELS = 32;
const THICK_EVERY = 6;
const LOWEST = -0.9;
const RANGE = 2.4;

// Contour lines, by marching squares.
export function relief(field: Field): Layer[] {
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
        const path = level % THICK_EVERY === 0 ? thick : thin;
        crossCell(path, column * CELL, row * CELL, [a, b, c, d], threshold);
      }
    }
  }
  return [
    { path: thin, weight: 1, opacity: 0.22 },
    { path: thick, weight: 1.75, opacity: 0.58 },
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
