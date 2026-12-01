import { cx } from "class-variance-authority";
import Image, { type StaticImageData } from "next/image";
import { Label } from "@/components/ui/label";

export type Figure = { image: string; alt: string; caption?: string };

type FiguresProps = {
  figures: Figure[];
  images: Record<string, StaticImageData>;
};

// One wide screenshot, a pair, or a panel followed by its before and after.
export function Figures({ figures, images }: FiguresProps) {
  const count = figures.length;

  return (
    <div
      className={cx(
        "col-span-full mt-fluid-sm grid gap-x-gutter gap-y-9 lg:col-start-4",
        count === 2 && "lg:grid-cols-2",
        count > 2 && "grid-cols-2 lg:grid-cols-3",
      )}
    >
      {figures.map(({ image, alt, caption }) => (
        <figure
          key={image}
          className="grid content-start gap-4 max-lg:first:col-span-full"
        >
          <Image
            className="h-auto w-full"
            src={images[image]}
            alt={alt}
            sizes={`(min-width: 56rem) ${Math.round(70 / count)}vw, 92vw`}
          />
          {caption && (
            <Label as="figcaption" tone="muted">
              {caption}
            </Label>
          )}
        </figure>
      ))}
    </div>
  );
}
