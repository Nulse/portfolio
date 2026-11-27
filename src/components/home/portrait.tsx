import Image from "next/image";
import { ContourLines } from "@/components/graphics/contour-lines";
import cutout from "../../../public/portrait/cutout.png";
import photo from "../../../public/portrait/original.jpg";

type PortraitProps = { alt: string };

// Both treatments are rendered; the active one is chosen by
// html[data-portrait] while the direction is being explored.
export function Portrait({ alt }: PortraitProps) {
  return (
    <figure className="portrait">
      <ContourLines className="portrait-lines" />
      <Image
        className="portrait-cutout"
        src={cutout}
        alt={alt}
        sizes="(min-width: 64rem) 40vw, 90vw"
        priority
      />
      <Image
        className="portrait-photo"
        src={photo}
        alt={alt}
        sizes="(min-width: 64rem) 40vw, 90vw"
        priority
      />
    </figure>
  );
}
