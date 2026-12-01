"use client";

import { cx } from "class-variance-authority";
import Image from "next/image";
import { type ComponentProps, useState } from "react";

type PictureProps = ComponentProps<typeof Image>;

// Image that comes in over the tinted ground of its parent (`skeleton`).
export function Picture({ className, ...image }: PictureProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...image}
      className={cx("picture", className)}
      data-loaded={loaded}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
    />
  );
}
