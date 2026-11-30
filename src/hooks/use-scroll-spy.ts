import { useEffect, useRef, useState } from "react";

// Id of the section crossing the middle of the viewport, among `ids`.
// `select` sets it at once when a link is clicked: the sections passed on the
// way are ignored until the scroll ends or the reader takes over.
export function useScrollSpy(ids: string[], initial: string | null = null) {
  const [current, setCurrent] = useState(initial);
  const lockedRef = useRef(false);
  const key = ids.join(" ");

  useEffect(() => {
    const sections = key
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !lockedRef.current) {
            setCurrent(entry.target.id);
          }
        }
      },
      { rootMargin: "-48% 0px -50% 0px" },
    );
    for (const section of sections) observer.observe(section);

    const release = () => {
      if (!lockedRef.current) return;
      lockedRef.current = false;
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
  }, [key]);

  const select = (id: string) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top ?? 0;
    // No scroll to wait for when the section is already in place.
    lockedRef.current = Math.abs(top) > 1;
    setCurrent(id);
  };

  return [current, select] as const;
}
