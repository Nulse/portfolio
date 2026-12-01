import type { Media } from "@/components/media/types";
import { Gallery } from "@/components/ui/gallery";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";

type Figure = { image: string; alt: string; caption?: string };

export type Round = {
  label: string;
  title: string;
  body: string;
  figures?: Figure[];
};

type RoundsProps = {
  rounds: Round[];
  images: Record<string, Media>;
};

// Steps of a story, in order, each with its screenshots.
export function Rounds({ rounds, images }: RoundsProps) {
  return (
    <ol className="grid gap-fluid-lg">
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
          {figures && (
            <div className="col-span-full mt-fluid-sm lg:col-start-4">
              <Gallery
                items={figures.map(({ image, ...figure }) => ({
                  ...figure,
                  media: images[image],
                }))}
              />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
