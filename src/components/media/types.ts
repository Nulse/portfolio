import type { StaticImageData } from "next/image";

// A screenshot, or the poster of a loop when `video` is set: an H.264 file,
// with an AV1 one beside it when `av1` is set.
export type Media = StaticImageData & { video?: string; av1?: string };

export type GalleryItem = {
  media: Media;
  alt: string;
  caption?: string;
  // Place in the bento: four columns of six, or two, cropped to fit; the whole
  // row or half of it, at the picture's own proportions.
  span?: "wide" | "narrow" | "full" | "half";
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
