"use client";

import { useEffect } from "react";

const SELECTOR = ".reveal, .drawn-rule, .words";
// Most of what comes in together is a row of three or four.
const MAX_ORDER = 5;
// A little before the bottom of the screen, so the movement is seen.
const LINE = 0.84;

// Marks each block of the page the first time it reaches the line, or passes
// it at once (a jump to an anchor, a restored scroll position), for the styles
// of .reveal, .drawn-rule and .words. Blocks that come in together follow each
// other. An intersection observer would miss a block jumped over: it only
// reports a change between in and out of view.
export function Reveals() {
  useEffect(() => {
    // The styles stop showing everything after a delay: this script runs.
    document.documentElement.dataset.reveals = "";
    let pending = [...document.querySelectorAll<HTMLElement>(SELECTOR)];
    let frame = 0;

    const check = () => {
      frame = 0;
      // At the bottom of the page, what stays under the line can rise no
      // further: everything on screen comes in.
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const line = window.innerHeight * (atBottom ? 1 : LINE);
      const reached = pending
        .map((element) => ({ element, rect: element.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top < line);
      if (reached.length === 0) return;
      // Only what is on screen follows in turn; what was jumped over is
      // shown at once.
      let order = 0;
      for (const { element, rect } of reached) {
        const step = rect.bottom < 0 ? 0 : Math.min(order++, MAX_ORDER);
        element.style.setProperty(
          "--reveal-delay",
          `calc(var(--stagger) * ${step})`,
        );
        element.dataset.revealed = "";
      }
      const shown = new Set(reached.map(({ element }) => element));
      pending = pending.filter((element) => !shown.has(element));
      if (pending.length === 0) stop();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
    return stop;
  }, []);

  return null;
}
