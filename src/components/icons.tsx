import type { SVGProps } from "react";

type IconProps = { size?: number };

const LINE: SVGProps<SVGPathElement> = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
};

export function CloseIcon({ size = 20 }: IconProps) {
  return (
    <Icon size={size}>
      <path d="M2 2l12 12M14 2L2 14" {...LINE} />
    </Icon>
  );
}

// The arrows point right, the link that needs another direction turns them.
export function ArrowIcon({ size = 16 }: IconProps) {
  return (
    <Icon size={size}>
      <path d="M1 8h13M9 3l5 5-5 5" {...LINE} />
    </Icon>
  );
}

// Towards another site.
export function ExternalIcon({ size = 16 }: IconProps) {
  return (
    <Icon size={size}>
      {/* Drawn smaller than the others: a thicker line keeps the same weight. */}
      <path d="M4 12L12 4M5.5 4H12v6.5" {...LINE} strokeWidth={1.4} />
    </Icon>
  );
}

export function ChevronIcon({ size = 20 }: IconProps) {
  return (
    <Icon size={size}>
      <path d="M5.5 2l6 6-6 6" {...LINE} />
    </Icon>
  );
}

export function PlayIcon({ size = 12 }: IconProps) {
  return (
    <Icon size={size}>
      <path d="M4 2l10 6-10 6z" fill="currentColor" />
    </Icon>
  );
}

export function PauseIcon({ size = 12 }: IconProps) {
  return (
    <Icon size={size}>
      <path d="M3 2h3v12H3zM10 2h3v12h-3z" fill="currentColor" />
    </Icon>
  );
}

function Icon({ size, children }: Required<IconProps> & SVGProps<SVGElement>) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
      {children}
    </svg>
  );
}
