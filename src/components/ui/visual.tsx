import Image, { type StaticImageData } from "next/image";
import { Label } from "@/components/ui/label";

type VisualProps = {
  // Alternative text of the image, or what the empty place says.
  label: string;
  image?: StaticImageData;
  // Placement only.
  className?: string;
};

// Wide screenshot of a project, or its place while it is still to come.
export function Visual({ label, image, className = "" }: VisualProps) {
  if (image) {
    return (
      <Image
        className={`h-auto w-full ${className}`}
        src={image}
        alt={label}
        sizes="92vw"
      />
    );
  }

  return (
    <div
      className={`grid aspect-video place-items-center bg-surface text-muted ${className}`}
      role="img"
      aria-label={label}
    >
      <Label>{label}</Label>
    </div>
  );
}
