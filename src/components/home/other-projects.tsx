"use client";

import { useEffect, useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { Visual } from "@/components/ui/visual";

export type OtherProject = {
  id: string;
  label: string;
  project: string;
  meta: string;
  body: string;
};

type OtherProjectsProps = { projects: OtherProject[]; placeholder: string };

const FOLLOW_EASE = 0.14;
const SETTLED = 0.5;

// Table of the projects that get no page of their own. Hovering a row shows
// its image beside the pointer; opening it shows the text and the image.
export function OtherProjects({ projects, placeholder }: OtherProjectsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<OtherProject | null>(null);
  const [opened, setOpened] = useState<string | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;

    const follow = () => {
      const ease = reducedMotion.matches ? 1 : FOLLOW_EASE;
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
      preview.style.translate = `${position.x}px ${position.y}px`;
      const remaining = Math.hypot(
        target.x - position.x,
        target.y - position.y,
      );
      frame = remaining > SETTLED ? requestAnimationFrame(follow) : 0;
    };

    const onEnter = (event: PointerEvent) => {
      // Appear under the pointer instead of flying in from the last position.
      position.x = event.clientX;
      position.y = event.clientY;
      onMove(event);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!frame) frame = requestAnimationFrame(follow);
    };

    list.addEventListener("pointerenter", onEnter);
    list.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("pointerenter", onEnter);
      list.removeEventListener("pointermove", onMove);
    };
  }, []);

  const previewed = hovered && hovered.id !== opened ? hovered : null;

  return (
    <>
      <ul ref={listRef} className="disclosure-list">
        {projects.map((project) => {
          const isOpen = opened === project.id;
          return (
            <li
              key={project.id}
              className="border-t border-rule last:border-b"
              data-open={isOpen}
            >
              <h3>
                <button
                  type="button"
                  className="page-grid w-full cursor-pointer items-baseline gap-y-2 py-5 text-start transition-opacity duration-500 ease-soft lg:py-8"
                  aria-expanded={isOpen}
                  aria-controls={`other-${project.id}`}
                  onClick={() => setOpened(isOpen ? null : project.id)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(project);
                  }}
                  onPointerLeave={() => setHovered(null)}
                >
                  <Label tone="muted" className="col-span-full lg:col-span-3">
                    {project.label}
                  </Label>
                  <span className="disclosure-name display col-span-full text-3xl lg:col-span-5 lg:whitespace-nowrap">
                    {project.project}
                  </span>
                  <Label
                    tone="muted"
                    className="col-span-full lg:col-span-4 lg:text-end"
                  >
                    {project.meta}
                  </Label>
                </button>
              </h3>
              <div
                id={`other-${project.id}`}
                className="disclosure-panel"
                inert={!isOpen}
              >
                <div className="page-grid gap-y-fluid-sm overflow-hidden *:mb-fluid-sm">
                  <p className="col-span-full lg:col-start-4 lg:col-end-8">
                    {project.body}
                  </p>
                  <Visual
                    label={placeholder}
                    className="col-span-full self-start lg:col-start-9 lg:-col-end-1"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div
        ref={previewRef}
        className="disclosure-preview pointer-events-none fixed top-0 left-0 z-40 -mt-24 ml-8 grid aspect-16/10 w-[min(24rem,30vw)] content-between bg-page bg-linear-to-b from-surface to-surface p-4 text-muted"
        data-visible={previewed !== null}
        aria-hidden="true"
      >
        <Label>{hovered?.project}</Label>
        <Label>{placeholder}</Label>
      </div>
    </>
  );
}
