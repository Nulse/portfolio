import type { RefObject } from "react";

type MarkerProps = { ref: RefObject<HTMLSpanElement | null>; axis: "x" | "y" };

// Line under (x) or beside (y) the current link of a list. Goes with
// useSlidingMarker.
export function Marker({ ref, axis }: MarkerProps) {
  return (
    <span ref={ref} className="marker" data-axis={axis} aria-hidden="true" />
  );
}
