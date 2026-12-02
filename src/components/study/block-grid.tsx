// A Power BI page reduced to its frame: navigation, header, and a grid of
// blocks that each hold one of the charts Power BI offers. Drawn with the
// colours of the site.

const BLOCKS = [
  { x: 40, y: 38, bars: [22, 34, 28, 40] },
  { x: 180, y: 38, bars: [30, 18, 36, 24] },
  { x: 40, y: 108, bars: [16, 28, 38, 32] },
  { x: 180, y: 108, bars: [34, 40, 26, 20] },
];

export function BlockGrid({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
      role="img"
      aria-label={label}
      className="block h-auto w-full"
    >
      <rect
        x="0.5"
        y="0.5"
        width="319"
        height="179"
        rx="8"
        className="fill-surface stroke-rule"
      />
      <rect
        x="10"
        y="10"
        width="20"
        height="160"
        rx="4"
        className="fill-page"
      />
      <rect
        x="40"
        y="10"
        width="270"
        height="18"
        rx="4"
        className="fill-page"
      />
      {BLOCKS.map(({ x, y, bars }, block) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x}
            y={y}
            width="130"
            height="62"
            rx="5"
            className="fill-page"
          />
          {bars.map((height, index) => (
            <rect
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed bars, in order
              key={index}
              x={x + 16 + index * 26}
              y={y + 52 - height}
              width="14"
              height={height}
              rx="1.5"
              className={
                block === 0 && index === 3 ? "fill-accent" : "fill-muted/25"
              }
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
