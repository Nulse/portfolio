import Image from "next/image";
import { MotifField } from "@/components/graphics/motif-field";
import photo from "../../../public/portrait/original.jpg";

type PortraitProps = { alt: string };

export function Portrait({ alt }: PortraitProps) {
  return (
    <figure className="portrait">
      <MotifField className="portrait-motif" />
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
