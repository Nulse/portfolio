"use client";

import { useRef } from "react";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useSlidingMarker } from "@/hooks/use-sliding-marker";

type NavItem = { id: string; label: string };

type SiteHeaderProps = {
  name: string;
  items: NavItem[];
  label: string;
  // Path of the home page, empty on the home page itself.
  base: string;
};

// Sections without a link: reaching them hides the marker.
const UNLINKED_SECTIONS = ["top", "others"];

// Fixed, transparent header. CSS blends it in difference with the page, so
// letters passing underneath stay readable as a negative.
export function SiteHeader({ name, items, label, base }: SiteHeaderProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [current, select] = useScrollSpy([
    ...items.map((item) => item.id),
    ...UNLINKED_SECTIONS,
  ]);
  useSlidingMarker({ listRef, markerRef, current, axis: "x" });

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <a className="site-name" href={`${base}#top`}>
          {name}
        </a>
        <nav className="site-nav label" aria-label={label}>
          <ul ref={listRef}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`${base}#${item.id}`}
                  aria-current={current === item.id ? "true" : undefined}
                  onClick={() => select(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <span ref={markerRef} className="nav-marker" aria-hidden="true" />
        </nav>
      </div>
    </header>
  );
}
