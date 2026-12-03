import Image from "next/image";
import photo from "@/assets/portrait.jpg";
import { MotifField } from "@/components/graphics/motif-field";

type PortraitProps = { alt: string; className?: string };

// Photo, with the topography behind it running out of the frame.
export function Portrait({ alt, className = "" }: PortraitProps) {
  return (
    <figure className={`relative ${className}`}>
      <MotifField className="motif motif-portrait" />
      <Image
        className="skeleton block aspect-4/5 h-auto w-full animate-unveil object-cover object-[55%_30%] [animation-delay:var(--stagger)]"
        src={photo}
        alt={alt}
        sizes="(min-width: 56rem) min(40vw, 35rem), 90vw"
        loading="eager"
        fetchPriority="high"
      />
    </figure>
  );
}
