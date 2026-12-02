"use client";

import Image from "next/image";
import {
  type KeyboardEvent,
  type PointerEvent,
  useLayoutEffect,
  useRef,
} from "react";
import { ChevronIcon, CloseIcon } from "@/components/icons";
import type { GalleryItem, MediaLabels } from "@/components/media/types";
import { Label } from "@/components/ui/label";

const SWIPE = 48;
const BUTTON =
  "grid size-11 cursor-pointer place-items-center text-muted transition-colors duration-(--duration-sm) ease-out hover:text-ink";
// The arrows take the accent: the shade that keeps 3:1 on the page.
const ARROW = `${BUTTON} hover:text-signal`;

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
  const { media, alt, caption } = item;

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
      <Image
        key={media.src}
        className="lightbox-picture"
        style={{
          // Known before it loads, never enlarged past its own size.
          width: `min(100%, ${media.width}px, (100dvh - 8rem) * ${media.width / media.height})`,
          aspectRatio: media.width / media.height,
          backgroundImage: preview && `url("${preview}")`,
        }}
        src={media}
        alt={alt}
        sizes="92vw"
        loading="eager"
        draggable={false}
      />
      <div className="lightbox-bar">
        <Label as="p" tone="muted" className="min-w-0 grow">
          {caption}
        </Label>
        {count > 1 && (
          <>
            <button
              type="button"
              className={`${ARROW} rotate-180`}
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
              className={ARROW}
              aria-label={labels.next}
              onClick={() => onMove(1)}
            >
              <ChevronIcon />
            </button>
          </>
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
