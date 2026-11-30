type ActionLinkProps = {
  href: string;
  children: string;
  direction?: "down" | "right";
  className?: string;
};

// Main call to action. The arrow is drawn twice, so that one can leave the
// circle while the other comes in (styles/components/action-link.css).
export function ActionLink({
  href,
  children,
  direction = "right",
  className = "",
}: ActionLinkProps) {
  const rotation = direction === "down" ? "rotate-90" : "";

  return (
    <a
      className={`action-link inline-flex items-center gap-3.5 ${className}`}
      href={href}
    >
      <span className={`action-mark ${rotation}`} aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
      <span className="font-display text-lg tracking-display">{children}</span>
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
