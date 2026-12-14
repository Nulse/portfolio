"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { GalleryView } from "@/components/media/gallery-view";
import { Picture } from "@/components/media/picture";
import { PointerPreview } from "@/components/media/pointer-preview";
import type { GalleryItem, Media, MediaLabels } from "@/components/media/types";
import { VideoSources } from "@/components/media/video-sources";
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
  // The first one also follows the pointer.
  images?: GalleryItem[];
};

type OtherProjectsProps = {
  projects: OtherProject[];
  placeholder: string;
  labels: MediaLabels;
};

// Table of the projects that get no page of their own. Hovering a row shows
// its first image beside the pointer; opening it shows the text and the images.
export function OtherProjects({
  projects,
  placeholder,
  labels,
}: OtherProjectsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<OtherProject | null>(null);
  const [opened, setOpened] = useState<string | null>(null);

  const previewed = hovered && hovered.id !== opened ? hovered : null;
  const cover = hovered?.images?.[0];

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
                  {project.images ? (
                    // Opens over the page, like the pictures of the projects.
                    // More than one: the first across, the others in pairs.
                    <div className="col-span-full self-start lg:col-start-9 lg:-col-end-1">
                      <GalleryView
                        layout={project.images.length > 1 ? "bento" : "single"}
                        items={project.images.map((image, index) => ({
                          ...image,
                          span: index === 0 ? "full" : "half",
                        }))}
                        labels={labels}
                      />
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
        {cover?.media.video ? (
          <PreviewLoop media={cover.media} />
        ) : cover ? (
          <Picture
            className="size-full object-cover"
            src={cover.media}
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

// A loop beside the pointer, silent and without controls: it leaves with the
// pointer. Its first image when motion is reduced.
function PreviewLoop({ media }: { media: Media }) {
  const [still, setStill] = useState(true);

  useEffect(() => {
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <>
      <Picture
        className="size-full object-cover"
        src={media}
        alt=""
        sizes="24rem"
      />
      {!still && (
        <video
          className="absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <VideoSources media={media} />
        </video>
      )}
    </>
  );
}
