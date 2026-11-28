"use client";

import { useEffect, useRef, useState } from "react";

type RailItem = { id: string; label: string };

type StepsRailProps = { items: RailItem[]; label: string };

// Sticky list of the steps beside the content: the step in view is
// highlighted and a thin line fills as the reader moves through them.
export function StepsRail({ items, label }: StepsRailProps) {
  const [current, setCurrent] = useState(items[0]?.id);
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    const first = sections[0];
    const last = sections.at(-1);
    if (!rail || !first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) observer.observe(section);

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const top = first.getBoundingClientRect().top;
      const bottom = last.getBoundingClientRect().bottom;
      const middle = window.innerHeight / 2;
      const progress = (middle - top) / (bottom - top);
      rail.style.setProperty(
        "--progress",
        String(Math.min(1, Math.max(0, progress))),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav ref={railRef} className="steps-rail" aria-label={label}>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current === item.id ? "step" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
