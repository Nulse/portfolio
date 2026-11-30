type ActionLinkProps = {
  href: string;
  children: string;
  direction?: "down" | "right";
};

// Main call to action. The arrow is drawn twice, so that one can leave the circle
// while the other comes in.
export function ActionLink({
  href,
  children,
  direction = "right",
}: ActionLinkProps) {
  return (
    <a className="action" href={href} data-direction={direction}>
      <span className="action-mark" aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
      <span className="action-label">{children}</span>
    </a>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M1 8h13M9 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
