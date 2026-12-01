const NAME = "gallery-picture";

type Morph = {
  // Element the picture grows from, or goes back to.
  from?: HTMLElement | null;
  to?: HTMLElement | null;
  update: () => void;
};

// Runs the update inside a view transition. The enlarged picture carries the
// name in CSS; a tile only borrows it for the time of the movement. Without
// support, or with reduced motion, the update is immediate.
export function withMorph({ from, to, update }: Morph) {
  const isReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isReduced || !document.startViewTransition) {
    update();
    return;
  }

  const root = document.documentElement;
  root.dataset.morph = from ? "open" : to ? "close" : "move";
  if (from) from.style.viewTransitionName = NAME;
  const transition = document.startViewTransition(() => {
    if (from) from.style.viewTransitionName = "";
    update();
    if (to) to.style.viewTransitionName = NAME;
  });
  transition.finished.finally(() => {
    if (to) to.style.viewTransitionName = "";
    delete root.dataset.morph;
  });
}
