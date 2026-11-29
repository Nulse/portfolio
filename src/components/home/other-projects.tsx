"use client";

import { useEffect, useRef, useState } from "react";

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
      <ul ref={listRef} className="others-list">
        {projects.map((project) => {
          const isOpen = opened === project.id;
          return (
            <li key={project.id} data-open={isOpen}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`other-${project.id}`}
                  onClick={() => setOpened(isOpen ? null : project.id)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(project);
                  }}
                  onPointerLeave={() => setHovered(null)}
                >
                  <span className="label others-label">{project.label}</span>
                  <span className="others-project">{project.project}</span>
                  <span className="label others-meta">{project.meta}</span>
                </button>
              </h3>
              <div
                id={`other-${project.id}`}
                className="others-panel"
                inert={!isOpen}
              >
                <div className="others-panel-inner">
                  <p>{project.body}</p>
                  <div
                    className="project-visual"
                    role="img"
                    aria-label={placeholder}
                  >
                    <span className="label">{placeholder}</span>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div
        ref={previewRef}
        className="others-preview"
        data-visible={previewed !== null}
        aria-hidden="true"
      >
        <span className="label">{hovered?.project}</span>
        <span className="label">{placeholder}</span>
      </div>
    </>
  );
}
