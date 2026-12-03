"use client";

import { type ReactNode, useRef, useState } from "react";
import { LoopVideo } from "@/components/media/loop-video";
import { Picture } from "@/components/media/picture";
import { PointerPreview } from "@/components/media/pointer-preview";
import type { Media, MediaLabels } from "@/components/media/types";
import { Label } from "@/components/ui/label";
import { Visual } from "@/components/ui/visual";

export type OtherProject = {
  id: string;
  label: string;
  project: string;
  meta: string;
  body: string;
  // A link to see the project, rendered on the server: texts are not sent to
  // the client.
  link?: ReactNode;
  image?: { media: Media; alt: string };
};

type OtherProjectsProps = {
  projects: OtherProject[];
  placeholder: string;
  labels: MediaLabels;
};

// Table of the projects that get no page of their own. Hovering a row shows
// its image beside the pointer; opening it shows the text and the image.
export function OtherProjects({
  projects,
  placeholder,
  labels,
}: OtherProjectsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<OtherProject | null>(null);
  const [opened, setOpened] = useState<string | null>(null);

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
                  className="page-grid w-full cursor-pointer items-baseline gap-y-2 py-5 text-start transition-opacity duration-(--duration-md) ease-out lg:py-8"
                  aria-expanded={isOpen}
                  aria-controls={`other-${project.id}`}
                  onClick={() => setOpened(isOpen ? null : project.id)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(project);
                  }}
                  onPointerLeave={() => setHovered(null)}
                >
                  {/* On small screens, the steps wait in the open row. */}
                  <Label tone="muted" className="lg:col-span-3 max-lg:hidden">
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
                  <div className="col-span-full grid content-start gap-3 text-sm lg:col-start-4 lg:col-end-8">
                    <Label tone="muted" className="lg:hidden">
                      {project.label}
                    </Label>
                    {project.body.split("\n\n").map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {project.link && (
                      <p className="font-medium">{project.link}</p>
                    )}
                  </div>
                  {project.image ? (
                    <div className="skeleton col-span-full aspect-video self-start lg:col-start-9 lg:-col-end-1">
                      {project.image.media.video ? (
                        <LoopVideo
                          media={project.image.media}
                          alt={project.image.alt}
                          labels={labels}
                          className="size-full object-cover"
                          sizes="(min-width: 56rem) 33vw, 100vw"
                        />
                      ) : (
                        <Picture
                          className="size-full object-cover"
                          src={project.image.media}
                          alt={project.image.alt}
                          sizes="(min-width: 56rem) 33vw, 100vw"
                        />
                      )}
                    </div>
                  ) : (
                    <Visual
                      label={placeholder}
                      className="col-span-full self-start lg:col-start-9 lg:-col-end-1"
                    />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <PointerPreview areaRef={listRef} isVisible={previewed !== null}>
        {hovered?.image ? (
          <Picture
            className="size-full object-cover"
            src={hovered.image.media}
            alt=""
            sizes="24rem"
          />
        ) : (
          <div className="grid content-between bg-linear-to-b from-surface to-surface p-4 text-muted">
            <Label>{hovered?.project}</Label>
            <Label>{placeholder}</Label>
          </div>
        )}
      </PointerPreview>
    </>
  );
}
