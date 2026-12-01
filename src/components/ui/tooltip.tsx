"use client";

import { useEffect, useState } from "react";

// Last child of a link. Shown under it on hover and focus, closed by Escape;
// always part of the name of the link, so it replaces a hidden text.
export function Tooltip({ children }: { children: string }) {
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDismissed(true);
    };
    const reset = () => setIsDismissed(false);
    window.addEventListener("keydown", dismiss);
    window.addEventListener("focusin", reset);
    window.addEventListener("pointerover", reset);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("focusin", reset);
      window.removeEventListener("pointerover", reset);
    };
  }, []);

  return (
    <span className="tooltip" data-dismissed={isDismissed}>
      {children}
    </span>
  );
}
