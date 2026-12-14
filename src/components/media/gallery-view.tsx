"use client";

import { cva } from "class-variance-authority";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Lightbox } from "@/components/media/lightbox";
import { LoopVideo } from "@/components/media/loop-video";
import { Picture } from "@/components/media/picture";
import type {
  GalleryItem,
  GalleryLayout,
  MediaLabels,
} from "@/components/media/types";
import { withMorph } from "@/components/media/with-morph";
import { Label } from "@/components/ui/label";

const grid = cva("grid", {
  variants: {
    layout: {
      single: "",
      pair: "gap-x-gutter gap-y-9 lg:grid-cols-2",
      panel: "grid-cols-2 gap-x-gutter gap-y-9 lg:grid-cols-3",
      bento: "grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4",
    },
  },
});

const tile = cva("relative", {
  variants: {
    layout: {
      single: "grid gap-4",
      pair: "grid content-start gap-4",
      panel: "grid content-start gap-4 max-lg:first:col-span-full",
      bento: "overflow-hidden",
    },
    span: { wide: "", narrow: "", full: "", half: "" },
  },
  compoundVariants: [
    {
      layout: "bento",
      span: "wide",
      className: "col-span-2 aspect-2/1 lg:col-span-4",
    },
    {
      layout: "bento",
      span: "narrow",
      className: "max-lg:aspect-square lg:col-span-2",
    },
    { layout: "bento", span: "full", className: "col-span-2 lg:col-span-6" },
    { layout: "bento", span: "half", className: "col-span-2 lg:col-span-3" },
  ],
  defaultVariants: { span: "wide" },
});

const SIZES: Record<GalleryLayout, string> = {
  single: "(min-width: 56rem) min(70vw, 64rem), 92vw",
  pair: "(min-width: 56rem) min(35vw, 32rem), 92vw",
  panel: "(min-width: 56rem) min(24vw, 22rem), 92vw",
  bento: "(min-width: 56rem) min(46vw, 42rem), 92vw",
};

// A bento tile across the whole row is as wide as a single picture.
const sizesOf = (layout: GalleryLayout, span: GalleryItem["span"]) =>
  layout === "bento" && span === "full" ? SIZES.single : SIZES[layout];

// These spans keep the picture whole: the tile takes its proportions.
const ownRatio = ({ width, height }: GalleryItem["media"]) => ({
  aspectRatio: `${width} / ${height}`,
});

type GalleryViewProps = {
  items: GalleryItem[];
  layout: GalleryLayout;
  labels: MediaLabels;
  // Tiles on the page, the first ones; enlarged, the picture goes through all
  // the items.
  shown?: number;
  // On the first tile, when some pictures are only seen enlarged.
  more?: string;
};

// Tiles, and the picture enlarged: it grows from its tile and goes back to it.
export function GalleryView({
  items,
  layout,
  labels,
  shown = items.length,
  more,
}: GalleryViewProps) {
  const [current, setCurrent] = useState<number | null>(null);
  // The picture or the video of each tile: what grows and comes back.
  const tiles = useRef<(HTMLElement | null)[]>([]);

  const open = (index: number) =>
    withMorph({
      from: tiles.current[index],
      update: () => flushSync(() => setCurrent(index)),
    });

  const close = () => {
    const target = current === null ? null : tiles.current[current];
    target?.scrollIntoView({ block: "nearest", behavior: "instant" });
    withMorph({
      to: target,
      update: () => {
        flushSync(() => setCurrent(null));
        // The button that opened it: the first of its tile, or of the first
        // tile when the picture has none on the page.
        (target ?? tiles.current[0])
          ?.closest("figure")
          ?.querySelector("button")
          ?.focus({ preventScroll: true });
      },
    });
  };

  const move = (step: number) => {
    if (current === null) return;
    const index = (current + step + items.length) % items.length;
    if (index === current) return;
    withMorph({
      direction: step > 0 ? "next" : "previous",
      update: () => flushSync(() => setCurrent(index)),
    });
  };

  const fill = layout === "bento" ? "size-full object-cover" : "h-auto w-full";

  return (
    <div className={grid({ layout })}>
      {items.slice(0, shown).map(({ media, alt, caption, span }, index) => (
        <figure
          key={media.src}
          className={tile({ layout, span })}
          style={
            span === "full" || span === "half" ? ownRatio(media) : undefined
          }
        >
          {media.video ? (
            <div className="skeleton size-full">
              <LoopVideo
                media={media}
                alt={alt}
                labels={labels}
                className={fill}
                sizes={sizesOf(layout, span)}
                onOpen={() => open(index)}
                videoRef={(video) => {
                  tiles.current[index] = video;
                }}
              />
            </div>
          ) : (
            <button
              type="button"
              className="gallery-tile skeleton"
              aria-label={`${labels.open}${alt}`}
              onClick={() => open(index)}
            >
              <Picture
                ref={(element) => {
                  tiles.current[index] = element;
                }}
                className={fill}
                src={media}
                alt=""
                sizes={sizesOf(layout, span)}
              />
            </button>
          )}
          {index === 0 && more && (
            <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-cream px-2.5 py-1 font-label text-label tracking-normal text-ink">
              {more}
            </span>
          )}
          {caption && (
            <Label as="figcaption" tone="muted">
              {caption}
            </Label>
          )}
        </figure>
      ))}
      {current !== null && (
        <Lightbox
          item={items[current]}
          // Already in the cache: shown while the large one loads.
          preview={previewOf(tiles.current[current])}
          position={current + 1}
          count={items.length}
          labels={labels}
          onClose={close}
          onMove={move}
        />
      )}
    </div>
  );
}

// The picture a tile shows, already loaded. A video brings its own poster.
const previewOf = (tile: HTMLElement | null | undefined) =>
  tile instanceof HTMLImageElement ? tile.currentSrc : undefined;
