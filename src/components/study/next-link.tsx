"use client";

import { type ReactNode, useRef, useState } from "react";
import { Picture } from "@/components/media/picture";
import { PointerPreview } from "@/components/media/pointer-preview";
import type { Media } from "@/components/media/types";
import { Link } from "@/i18n/navigation";

type NextLinkProps = { href: string; image: Media; children: ReactNode };

// Large link with its image beside the pointer.
export function NextLink({ href, image, children }: NextLinkProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={areaRef}
      onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setIsHovered(false)}
    >
      <Link
        className="action-link grid gap-fluid-md border-t border-rule pt-fluid-sm"
        href={href}
      >
        {children}
      </Link>
      <PointerPreview areaRef={areaRef} isVisible={isHovered} size="sm">
        <Picture
          className="size-full object-cover"
          src={image}
          alt=""
          sizes="20.5rem"
        />
      </PointerPreview>
    </div>
  );
}
