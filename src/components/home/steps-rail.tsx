"use client";

import { useRef } from "react";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useSlidingMarker } from "@/hooks/use-sliding-marker";

type RailItem = { id: string; label: string };

type StepsRailProps = { items: RailItem[]; label: string };

// Sticky list of the steps beside the content, with a marker that slides to
// the step in view.
export function StepsRail({ items, label }: StepsRailProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [current, select] = useScrollSpy(
    items.map((item) => item.id),
    items[0]?.id,
  );
  useSlidingMarker({ listRef, markerRef, current, axis: "y" });

  return (
    <nav className="steps-rail" aria-label={label}>
      <ol ref={listRef}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current === item.id ? "step" : undefined}
              onClick={() => select(item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
      <span ref={markerRef} className="rail-marker" aria-hidden="true" />
    </nav>
  );
}
