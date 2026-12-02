"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

const TICK = 2000;

// Switches its demos on and off every two seconds while they are on screen:
// each one then runs once at its own pace and holds, instead of looping.
export function MotionLoop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      setIsOn(true);
      timer = window.setInterval(() => setIsOn((on) => !on), TICK);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} data-on={isOn}>
      {children}
    </div>
  );
}
