"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { Picture } from "@/components/media/picture";
import type { Media, MediaLabels } from "@/components/media/types";
import { VideoSources } from "@/components/media/video-sources";

type LoopVideoProps = {
  media: Media;
  alt: string;
  labels: MediaLabels;
  className: string;
  sizes: string;
  // Opens the loop over the whole screen.
  onOpen?: () => void;
  // The video, which the loop grows from and comes back to.
  videoRef?: (video: HTMLVideoElement | null) => void;
};

// Short silent loop. Nothing is downloaded before it comes into view, it stops
// out of view, and it waits for the button when motion is reduced.
export function LoopVideo({
  media,
  alt,
  labels,
  className,
  sizes,
  onOpen,
  videoRef: shareVideo,
}: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStopped(true);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (stopped) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        // Refused by the browser (low power mode): the poster stays.
        video.play().catch(() => setStopped(true));
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [stopped]);

  return (
    <>
      {/* Stands in for the poster, which browsers load without waiting. */}
      <Picture className={className} src={media} alt="" sizes={sizes} />
      <video
        ref={(video) => {
          videoRef.current = video;
          shareVideo?.(video);
        }}
        className="absolute inset-0 size-full object-cover"
        preload="none"
        muted
        loop
        playsInline
        aria-label={alt}
      >
        <VideoSources media={media} />
      </video>
      {onOpen && (
        <button
          type="button"
          className="gallery-tile absolute inset-0"
          aria-label={`${labels.open}${alt}`}
          onClick={onOpen}
        />
      )}
      <button
        type="button"
        className="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-full bg-cream text-ink"
        aria-label={stopped ? labels.play : labels.pause}
        onClick={() => setStopped(!stopped)}
      >
        {stopped ? <PlayIcon /> : <PauseIcon />}
      </button>
    </>
  );
}
