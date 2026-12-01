"use client";

import { type ReactNode, useRef, useState } from "react";
import { Picture } from "@/components/media/picture";
import { PointerPreview } from "@/components/media/pointer-preview";
import type { Media } from "@/components/media/types";
import { Link } from "@/i18n/navigation";

type NextLinkProps = { href: string; image: Media; children: ReactNode };

// Large link with its image beside the pointer. The line above is drawn again on
// hover, like the one under the text links.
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
        className="action-link drawn-line grid gap-fluid-md pt-fluid-sm [--line-y:0%]"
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
