import { type RefObject, useEffect } from "react";

type Options = {
  // Where the pointer is watched.
  areaRef: RefObject<HTMLElement | null>;
  // Fixed element that goes to the pointer.
  followerRef: RefObject<HTMLElement | null>;
};

const EASE = 0.14;
const SETTLED = 0.5;

// Moves a fixed element after the pointer, a little late. Frames run only until
// it has caught up.
export function usePointerFollow({ areaRef, followerRef }: Options) {
  useEffect(() => {
    const area = areaRef.current;
    const follower = followerRef.current;
    if (!area || !follower) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;

    const follow = () => {
      const ease = reducedMotion.matches ? 1 : EASE;
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
      follower.style.translate = `${position.x}px ${position.y}px`;
      const remaining = Math.hypot(
        target.x - position.x,
        target.y - position.y,
      );
      frame = remaining > SETTLED ? requestAnimationFrame(follow) : 0;
    };

    const onEnter = (event: PointerEvent) => {
      // Appear under the pointer instead of flying in from the last position.
      position.x = event.clientX;
      position.y = event.clientY;
      onMove(event);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!frame) frame = requestAnimationFrame(follow);
    };

    area.addEventListener("pointerenter", onEnter);
    area.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointerenter", onEnter);
      area.removeEventListener("pointermove", onMove);
    };
  }, [areaRef, followerRef]);
}
