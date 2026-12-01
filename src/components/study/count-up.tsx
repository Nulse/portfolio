"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

// Number that counts from zero, once, when it comes into view.
export function CountUp({ value }: { value: number }) {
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
      ref={ref}
      className="count"
      data-seen={isSeen}
      style={{ "--value": value } as CSSProperties}
    >
      <span>{value}</span>
    </span>
  );
}
