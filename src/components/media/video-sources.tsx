import type { Media } from "@/components/media/types";

// AV1 first, about half the weight of H.264 for the same picture; a browser
// that cannot decode it takes the next file.
export function VideoSources({ media }: { media: Media }) {
  return (
    <>
      {media.av1 && (
        <source src={media.av1} type={'video/mp4; codecs="av01.0.05M.08"'} />
      )}
      <source src={media.video} type="video/mp4" />
    </>
  );
}
