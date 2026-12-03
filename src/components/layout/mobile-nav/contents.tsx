import type { CSSProperties } from "react";
import type { NavPosition } from "./types";

type ContentsProps = {
  position: NavPosition;
  size: "lg" | "md";
  // Called once a link is chosen, before the page scrolls.
  onGo: () => void;
};

const number = (index: number) => String(index + 1).padStart(2, "0");

// The sections, numbered, with the steps of the projects under theirs.
export function Contents({ position, size, onGo }: ContentsProps) {
  const { sections, steps, section, step, go } = position;

  const follow = (id: string) => () => {
    go(id);
    onGo();
  };

  return (
    <ol className="mnav-contents" data-size={size}>
      {sections.map((entry, index) => (
        <li key={entry.id} style={{ "--index": index } as CSSProperties}>
          <a
            className="mnav-contents-section"
            href={`#${entry.id}`}
            aria-current={section === entry.id ? "true" : undefined}
            onClick={follow(entry.id)}
          >
            <span className="mnav-number" aria-hidden="true">
              {number(index)}
            </span>
            {entry.label}
          </a>
          {entry.id === "projects" && (
            <ol className="mnav-contents-steps">
              {steps.map((child) => (
                <li key={child.id}>
                  <a
                    href={`#${child.id}`}
                    aria-current={
                      section === "projects" && step === child.id
                        ? "step"
                        : undefined
                    }
                    onClick={follow(child.id)}
                  >
                    {child.label}
                  </a>
                </li>
              ))}
            </ol>
          )}
        </li>
      ))}
    </ol>
  );
}

// The top of the page, where the opening screen is.
export const TOP = "#top";
