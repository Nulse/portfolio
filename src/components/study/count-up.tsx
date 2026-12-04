"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type CountUpProps = {
  value: number;
  // Place among the numbers that start together: each waits for the one before.
  order: number;
  // Comes in once the number has settled.
  note?: ReactNode;
  // What follows the number, and comes in with it.
  children: ReactNode;
};

// Number that comes in and counts from zero, once, when it comes into view.
// Only the number has to be seen: a long note would hold it back.
export function CountUp({ value, order, note, children }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsSeen(true);
        observer.disconnect();
      },
      { threshold: 1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      className="count"
      data-seen={isSeen}
      style={{ "--value": value, "--order": order } as CSSProperties}
    >
      <span ref={ref} className="count-body">
        <span className="count-number display text-5xl">
          <span>{value}</span>
        </span>
        {children}
      </span>
      {note && <span className="count-note">{note}</span>}
    </span>
  );
}
