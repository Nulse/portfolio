const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 1 };

export function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
      <path d="M2 2l12 12M14 2L2 14" {...LINE} />
    </svg>
  );
}

export function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
      <path
        d={direction === "left" ? "M10.5 2l-6 6 6 6" : "M5.5 2l6 6-6 6"}
        {...LINE}
      />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M4 2l10 6-10 6z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M3 2h3v12H3zM10 2h3v12h-3z" fill="currentColor" />
    </svg>
  );
}
