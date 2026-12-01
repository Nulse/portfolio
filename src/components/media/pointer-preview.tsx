"use client";

import { type ReactNode, type RefObject, useRef } from "react";
import { usePointerFollow } from "@/hooks/use-pointer-follow";

type PointerPreviewProps = {
  areaRef: RefObject<HTMLElement | null>;
  isVisible: boolean;
  children: ReactNode;
};

// Picture beside the pointer, over the area. Decorative: it has to add nothing
// the area does not say.
export function PointerPreview({
  areaRef,
  isVisible,
  children,
}: PointerPreviewProps) {
  const followerRef = useRef<HTMLDivElement>(null);
  usePointerFollow({ areaRef, followerRef });

  return (
    <div
      ref={followerRef}
      className="pointer-preview pointer-events-none fixed top-0 left-0 z-40 -mt-24 ml-8 grid aspect-16/10 grid-rows-1 w-[min(24rem,30vw)] bg-page"
      data-visible={isVisible}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
