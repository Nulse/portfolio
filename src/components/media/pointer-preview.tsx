"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { type ReactNode, type RefObject, useRef } from "react";
import { usePointerFollow } from "@/hooks/use-pointer-follow";

const preview = cva(
  "pointer-preview pointer-events-none fixed top-0 left-0 z-40 ml-8 grid aspect-16/10 grid-rows-1 bg-page",
  {
    variants: {
      size: {
        sm: "-mt-21 w-[min(20.5rem,26vw)]",
        md: "-mt-24 w-[min(24rem,30vw)]",
      },
    },
    defaultVariants: { size: "md" },
  },
);

type PointerPreviewProps = VariantProps<typeof preview> & {
  areaRef: RefObject<HTMLElement | null>;
  isVisible: boolean;
  children: ReactNode;
};

// Picture beside the pointer, over the area. Decorative: it has to add nothing
// the area does not say.
export function PointerPreview({
  areaRef,
  isVisible,
  size,
  children,
}: PointerPreviewProps) {
  const followerRef = useRef<HTMLDivElement>(null);
  usePointerFollow({ areaRef, followerRef });

  return (
    <div
      ref={followerRef}
      className={preview({ size })}
      data-visible={isVisible}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
