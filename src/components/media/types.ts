import type { StaticImageData } from "next/image";

// A screenshot, or the poster of a loop when `video` is set.
export type Media = StaticImageData & { video?: string };

export type GalleryItem = {
  media: Media;
  alt: string;
  caption?: string;
  // Place in the bento: four columns of six, or two.
  span?: "wide" | "narrow";
};

export type GalleryLayout = "single" | "pair" | "panel" | "bento";

export type MediaLabels = {
  open: string;
  close: string;
  previous: string;
  next: string;
  play: string;
  pause: string;
};
