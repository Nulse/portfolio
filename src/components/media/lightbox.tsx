"use client";

import Image from "next/image";
import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ChevronIcon,
  CloseIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/icons";
import { Picture } from "@/components/media/picture";
import type { GalleryItem, MediaLabels } from "@/components/media/types";
import { VideoSources } from "@/components/media/video-sources";
import { Label } from "@/components/ui/label";

const SWIPE = 48;
// On hover, the accent: the shade that keeps 3:1 on the page.
const BUTTON =
  "grid size-11 cursor-pointer place-items-center text-muted transition-colors duration-(--duration-sm) ease-out hover:text-signal";

type LightboxProps = {
  item: GalleryItem;
  preview?: string;
  position: number;
  count: number;
  labels: MediaLabels;
  onClose: () => void;
  onMove: (step: number) => void;
};

// Native modal: the browser keeps the focus inside and answers Escape.
export function Lightbox({
  item,
  preview,
  position,
  count,
  labels,
  onClose,
  onMove,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  // A loop waits for the button when motion is reduced. Opened only in the
  // browser, so the preference can be read at once.
  const [stopped, setStopped] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const { media, alt, caption } = item;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (stopped) video.pause();
    // Refused by the browser (low power mode): the poster stays.
    else video.play().catch(() => setStopped(true));
  }, [stopped]);

  // Known before it loads, never enlarged past its own size.
  const size = {
    width: `min(100%, ${media.width}px, (100dvh - 8rem) * ${media.width / media.height})`,
    aspectRatio: media.width / media.height,
  };

  useLayoutEffect(() => {
    // Focus on the whole: the arrow keys work, no button looks chosen.
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") onMove(-1);
    if (event.key === "ArrowRight") onMove(1);
  };

  // A click anywhere closes, a horizontal swipe changes the picture.
  const onPointerUp = (event: PointerEvent) => {
    const isButton = (event.target as HTMLElement).closest("button");
    const isZoomed = (visualViewport?.scale ?? 1) > 1;
    if (event.button !== 0 || !event.isPrimary || isButton || isZoomed) return;
    const distance = event.clientX - startX.current;
    if (Math.abs(distance) < SWIPE) onClose();
    else onMove(distance > 0 ? -1 : 1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      tabIndex={-1}
      aria-label={alt}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        startX.current = event.clientX;
      }}
      onPointerUp={onPointerUp}
    >
      {media.video ? (
        <video
          ref={videoRef}
          key={media.src}
          className="lightbox-picture"
          style={size}
          poster={media.src}
          autoPlay={!stopped}
          muted
          loop
          playsInline
          aria-label={alt}
        >
          <VideoSources media={media} />
        </video>
      ) : preview ? (
        // The tile's picture, already loaded, under the large one.
        <Image
          key={media.src}
          className="lightbox-picture"
          style={{ ...size, backgroundImage: `url("${preview}")` }}
          src={media}
          alt={alt}
          sizes="92vw"
          loading="eager"
          draggable={false}
        />
      ) : (
        // Never shown on the page: the ground of a loading tile until it
        // arrives.
        <div key={media.src} className="skeleton" style={size}>
          <Picture
            className="lightbox-picture size-full"
            src={media}
            alt={alt}
            sizes="92vw"
            loading="eager"
            draggable={false}
          />
        </div>
      )}
      <div className="lightbox-bar">
        <Label as="p" tone="muted" className="min-w-0 grow">
          {caption}
        </Label>
        {count > 1 && (
          <>
            <button
              type="button"
              className={`${BUTTON} rotate-180`}
              aria-label={labels.previous}
              onClick={() => onMove(-1)}
            >
              <ChevronIcon />
            </button>
            <Label as="p" tone="muted" className="tabular-nums">
              <span aria-live="polite">
                {position} / {count}
              </span>
            </Label>
            <button
              type="button"
              className={BUTTON}
              aria-label={labels.next}
              onClick={() => onMove(1)}
            >
              <ChevronIcon />
            </button>
          </>
        )}
        {media.video && (
          <button
            type="button"
            className={BUTTON}
            aria-label={stopped ? labels.play : labels.pause}
            onClick={() => setStopped(!stopped)}
          >
            {stopped ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
          </button>
        )}
        <button
          type="button"
          className={BUTTON}
          aria-label={labels.close}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>
    </dialog>
  );
}
