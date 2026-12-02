"use client";

import { useRef } from "react";
import { Marker } from "@/components/ui/marker";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useSlidingMarker } from "@/hooks/use-sliding-marker";

type RailItem = { id: string; label: string };

type StepsRailProps = { items: RailItem[]; label: string; className?: string };

// Sticky list of the steps beside the content, with a marker that slides to
// the step in view.
export function StepsRail({ items, label, className = "" }: StepsRailProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [current, select] = useScrollSpy(
    items.map((item) => item.id),
    items[0]?.id,
  );
  useSlidingMarker({ listRef, markerRef, current, axis: "y" });

  return (
    <nav
      className={`sticky top-fluid-lg mt-fluid-lg self-start border-l border-rule max-lg:hidden ${className}`}
      aria-label={label}
    >
      <ol ref={listRef} className="grid gap-1.5 pl-5">
        {items.map((item) => (
          <li key={item.id}>
            <a
              className="display block text-lg text-muted transition-colors duration-(--duration-sm) ease-out hover:text-ink aria-[current=step]:text-ink"
              href={`#${item.id}`}
              aria-current={current === item.id ? "step" : undefined}
              onClick={() => select(item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
      <Marker ref={markerRef} axis="y" />
    </nav>
  );
}
