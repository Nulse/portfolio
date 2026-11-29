"use client";

import { useEffect, useRef, useState } from "react";

type RailItem = { id: string; label: string };

type StepsRailProps = { items: RailItem[]; label: string };

// Sticky list of the steps beside the content. A single marker slides to the
// step in view: its link is measured once per change, then only `transform`
// is animated, so the movement never triggers a layout.
export function StepsRail({ items, label }: StepsRailProps) {
  const [current, setCurrent] = useState(items[0]?.id);
  const listRef = useRef<HTMLOListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  // While a click scrolls the page, the steps passed on the way are ignored.
  const scrollingToRef = useRef<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !scrollingToRef.current) {
            setCurrent(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) observer.observe(section);

    // Arrived, or the reader took over: the scroll position decides again.
    const release = () => {
      if (!scrollingToRef.current) return;
      scrollingToRef.current = null;
      for (const section of sections) {
        observer.unobserve(section);
        observer.observe(section);
      }
    };
    window.addEventListener("scrollend", release);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", release);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, [items]);

  useEffect(() => {
    const list = listRef.current;
    const marker = markerRef.current;
    if (!list || !marker) return;

    const place = () => {
      const link = list.querySelector<HTMLElement>(`a[href="#${current}"]`);
      if (!link) return;
      marker.style.transform = `translateY(${link.offsetTop}px) scaleY(${link.offsetHeight})`;
    };
    place();

    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [current]);

  const onSelect = (id: string) => {
    const section = document.getElementById(id);
    const distance = section?.getBoundingClientRect().top ?? 0;
    // No scroll to wait for when the step is already in place.
    scrollingToRef.current = Math.abs(distance) > 1 ? id : null;
    setCurrent(id);
  };

  return (
    <nav className="steps-rail" aria-label={label}>
      <ol ref={listRef}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current === item.id ? "step" : undefined}
              onClick={() => onSelect(item.id)}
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
