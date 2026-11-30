import { type RefObject, useEffect } from "react";

type Options = {
  listRef: RefObject<HTMLElement | null>;
  markerRef: RefObject<HTMLElement | null>;
  current: string | null;
  axis: "x" | "y";
};

// Slides a one-pixel marker to the link of the current section. The link is
// measured once per change, then only `transform` is animated, so the movement
// never triggers a layout and a new target takes over from where it is.
export function useSlidingMarker({
  listRef,
  markerRef,
  current,
  axis,
}: Options) {
  useEffect(() => {
    const list = listRef.current;
    const marker = markerRef.current;
    if (!list || !marker) return;

    const place = () => {
      const link = list.querySelector<HTMLElement>(`a[href$="#${current}"]`);
      if (!link) {
        marker.dataset.visible = "false";
        return;
      }
      const wasHidden = marker.dataset.visible !== "true";
      marker.dataset.visible = "true";
      // Appears in place instead of sliding in from its last position.
      if (wasHidden) marker.style.transitionProperty = "opacity";
      marker.style.transform =
        axis === "y"
          ? `translateY(${link.offsetTop}px) scaleY(${link.offsetHeight})`
          : `translateX(${link.offsetLeft}px) scaleX(${textWidth(link)})`;
      if (wasHidden) {
        marker.getBoundingClientRect();
        marker.style.transitionProperty = "";
      }
    };
    place();

    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [listRef, markerRef, current, axis]);
}

// Width without the tracking added after the last letter.
function textWidth(link: HTMLElement) {
  const tracking = Number.parseFloat(getComputedStyle(link).letterSpacing);
  return link.offsetWidth - (Number.isFinite(tracking) ? tracking : 0);
}
