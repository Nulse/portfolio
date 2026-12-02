import { ArrowIcon } from "@/components/icons";

type ActionLinkProps = {
  href: string;
  children: string;
  direction?: "down" | "right" | "left";
  className?: string;
};

// Main call to action.
export function ActionLink({
  href,
  children,
  direction,
  className = "",
}: ActionLinkProps) {
  return (
    <a
      className={`action-link inline-flex items-center gap-3.5 ${className}`}
      href={href}
    >
      <ActionMark direction={direction} />
      <span className="font-display text-lg tracking-display">{children}</span>
    </a>
  );
}

type ActionMarkProps = Pick<ActionLinkProps, "direction">;

// Arrow of a link of class `action-link`. It is drawn twice, so that one can
// leave the circle while the other comes in (styles/components/action-link.css).
export function ActionMark({ direction = "right" }: ActionMarkProps) {
  const rotation = { down: "rotate-90", right: "", left: "rotate-180" }[
    direction
  ];

  return (
    <span className={`action-mark ${rotation}`} aria-hidden="true">
      <ArrowIcon />
      <ArrowIcon />
    </span>
  );
}
