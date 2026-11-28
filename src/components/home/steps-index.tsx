"use client";

import { useEffect, useRef, useState } from "react";

export type StepRow = {
  id: string;
  label: string;
  project: string;
  meta: string;
};

type StepsIndexProps = { rows: StepRow[]; label: string; placeholder: string };

// Opening index of the four steps. Each row links to its step; on hover a
// preview of the project follows the pointer.
export function StepsIndex({ rows, label, placeholder }: StepsIndexProps) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<StepRow | null>(null);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const follow = () => {
      const ease = reducedMotion.matches ? 1 : 0.14;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      preview.style.translate = `${current.x}px ${current.y}px`;
      frame = requestAnimationFrame(follow);
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <nav className="steps-index" aria-label={label}>
      <ol>
        {rows.map((row) => (
          <li key={row.id}>
            <a
              href={`#${row.id}`}
              onPointerEnter={() => setActive(row)}
              onPointerLeave={() => setActive(null)}
            >
              <span className="label index-step">{row.label}</span>
              <span className="index-project">{row.project}</span>
              <span className="label index-meta">{row.meta}</span>
            </a>
          </li>
        ))}
      </ol>
      <div
        ref={previewRef}
        className="index-preview"
        data-visible={active !== null}
        aria-hidden="true"
      >
        <span className="label">{active?.project}</span>
        <span className="label">{placeholder}</span>
      </div>
    </nav>
  );
}
