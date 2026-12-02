import type { CSSProperties } from "react";
import { PlayInView } from "@/components/media/play-in-view";

// A Power BI page reduced to its outline: navigation, header, and a grid of
// blocks. The charts rise in each block in turn, the last in the accent: the
// page is a grid, the charts are given.

const BLOCKS = [
  { x: 44, y: 42 },
  { x: 182, y: 42 },
  { x: 182, y: 110 },
  { x: 44, y: 110 },
];
const WIDTH = 128;
const HEIGHT = 58;
const BARS = [22, 36, 28, 44];
const ACCENT = 3;

export function BlockGrid({ label }: { label: string }) {
  return (
    <PlayInView>
      <svg
        viewBox="0 0 320 180"
        role="img"
        aria-label={label}
        className="block-grid block h-auto w-full text-muted/50"
      >
        <rect x="1" y="1" width="318" height="178" rx="8" className="outline" />
        <path d="M32 1v178M32 30h287" className="outline" />
        {BLOCKS.map(({ x, y }, block) => {
          const isAccent = block === ACCENT;
          const scale = block % 2 ? 0.8 : 1;
          return (
            <g key={`${x}-${y}`}>
              <rect
                x={x}
                y={y}
                width={WIDTH}
                height={HEIGHT}
                rx="4"
                className={isAccent ? "outline stroke-accent" : "outline"}
              />
              {BARS.map((bar, index) => (
                <rect
                  key={bar}
                  x={x + 22 + index * 24}
                  y={y + HEIGHT - 7 - bar * scale}
                  width="12"
                  height={bar * scale}
                  rx="1.5"
                  className={`bar ${isAccent ? "fill-accent" : "fill-muted/25"}`}
                  style={{ "--block": block, "--bar": index } as CSSProperties}
                />
              ))}
            </g>
          );
        })}
      </svg>
    </PlayInView>
  );
}
