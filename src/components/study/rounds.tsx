import type { StaticImageData } from "next/image";
import { type Figure, Figures } from "@/components/study/figures";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";

export type Round = {
  label: string;
  title: string;
  body: string;
  figures?: Figure[];
};

type RoundsProps = {
  rounds: Round[];
  images: Record<string, StaticImageData>;
};

// Steps of a story, in order, each with its screenshots.
export function Rounds({ rounds, images }: RoundsProps) {
  return (
    <ol className="grid gap-fluid-md">
      {rounds.map(({ label, title, body, figures }) => (
        <li key={title} className="page-grid items-start gap-y-2">
          <Label
            as="p"
            tone="muted"
            className="trim-caps col-span-full lg:col-span-3"
          >
            {label}
          </Label>
          <div className="col-span-full grid gap-4 lg:col-start-4 lg:col-end-10">
            <Heading as="h3" size="item" className="trim-caps">
              {title}
            </Heading>
            <p>{body}</p>
          </div>
          {figures && <Figures figures={figures} images={images} />}
        </li>
      ))}
    </ol>
  );
}
