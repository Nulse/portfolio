import { useEffect, useState } from "react";

type ScrollState = { past: boolean; up: boolean };

// Pixels to travel before the direction counts: a finger resting on the
// screen moves the page a little.
const JITTER = 8;

// Whether the page has scrolled past `threshold`, and in which direction it
// last moved. Read once per frame at most.
export function useScrollState(threshold: number) {
  const [state, setState] = useState<ScrollState>({ past: false, up: false });

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      const moved = Math.abs(delta) >= JITTER;
      if (moved) last = y;
      setState((previous) => {
        const past = y > threshold;
        const up = moved ? delta < 0 : previous.up;
        return previous.past === past && previous.up === up
          ? previous
          : { past, up };
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return state;
}
