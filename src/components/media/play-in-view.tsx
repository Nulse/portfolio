"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// Runs the CSS animations inside only while they are on screen.
export function PlayInView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsPlaying(entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-playing={isPlaying}>
      {children}
    </div>
  );
}
