type ContourLinesProps = {
  className?: string;
  rings?: number;
  seed?: number;
};

const SIZE = 1000;
const POINTS_PER_RING = 160;

// Small deterministic PRNG so the drawing is identical on every build.
function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Wave = {
  frequency: number;
  amplitude: number;
  phase: number;
  drift: number;
};

function createWaves(random: () => number): Wave[] {
  return [2, 3, 5, 7].map((frequency) => ({
    frequency,
    amplitude: (0.05 + random() * 0.05) / frequency,
    phase: random() * Math.PI * 2,
    drift: (random() - 0.5) * 0.25,
  }));
}

function ringPath(index: number, total: number, waves: Wave[]): string {
  const center = SIZE / 2;
  const radius = 18 + (index / total) * (SIZE * 0.46);
  // Rings drift slightly off-centre as they grow, like tree rings.
  const offsetX = Math.sin(index * 0.21) * index * 0.6;
  const offsetY = Math.cos(index * 0.17) * index * 0.4;

  const points: string[] = [];
  for (let step = 0; step <= POINTS_PER_RING; step++) {
    const angle = (step / POINTS_PER_RING) * Math.PI * 2;
    const deformation = waves.reduce(
      (sum, wave) =>
        sum +
        wave.amplitude *
          Math.sin(wave.frequency * angle + wave.phase + index * wave.drift),
      1,
    );
    const r = radius * deformation;
    const x = center + offsetX + Math.cos(angle) * r;
    const y = center + offsetY + Math.sin(angle) * r;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}Z`;
}

// Organic contour lines drawn in code: one colour (currentColor), vector,
// no generated bitmap.
export function ContourLines({
  className,
  rings = 34,
  seed = 11,
}: ContourLinesProps) {
  const waves = createWaves(mulberry32(seed));
  const paths = Array.from({ length: rings }, (_, index) =>
    ringPath(index, rings, waves),
  );

  return (
    <svg
      className={className}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, index) => (
        <path
          // biome-ignore lint/suspicious/noArrayIndexKey: static drawing, order never changes
          key={index}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={index % 5 === 0 ? 1.6 : 0.8}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
