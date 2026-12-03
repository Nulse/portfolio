"use client";

import { type ReactNode, useEffect, useRef } from "react";

type SheetProps = {
  id: string;
  label: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

// A modal dialog over the whole screen: the page behind is inert, focus stays inside, Escape and a
// tap outside close it.
export function Sheet({ id, label, open, onClose, children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog.
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      className="mnav-sheet"
      onClose={onClose}
      onClick={(event) => {
        // The backdrop belongs to the dialog itself, not to its content.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mnav-sheet-body">{children}</div>
    </dialog>
  );
}
