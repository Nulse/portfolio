"use client";

import { useEffect } from "react";

// Sets html[data-tone] from the [data-section-tone] section crossing the middle of
// the viewport; CSS fades the page background between the palette tones.
export function SectionTones() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = document.querySelectorAll<HTMLElement>(
      "[data-section-tone]",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            root.dataset.tone = entry.target.dataset.sectionTone;
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
