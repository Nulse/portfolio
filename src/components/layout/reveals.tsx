"use client";

import { useEffect } from "react";

const SELECTOR = ".reveal, .drawn-rule, .words";
// Most of what comes in together is a row of three or four.
const MAX_ORDER = 5;

// Marks each block of the page the first time it comes into view, for the
// styles of .reveal, .drawn-rule and .words. Blocks that come in together follow
// each other.
export function Reveals() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting);
        entering.forEach(({ target }, order) => {
          if (!(target instanceof HTMLElement)) return;
          const step = Math.min(order, MAX_ORDER);
          target.style.setProperty(
            "--reveal-delay",
            `calc(var(--stagger) * ${step})`,
          );
          target.dataset.revealed = "";
          observer.unobserve(target);
        });
      },
      // A little before the bottom of the screen, so the movement is seen.
      { rootMargin: "0px 0px -16% 0px" },
    );
    for (const element of document.querySelectorAll(SELECTOR)) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
