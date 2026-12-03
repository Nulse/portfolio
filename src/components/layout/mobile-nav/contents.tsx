import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/icons";

export type NavEntry = { id: string; label: string };

type ContentsProps = {
  sections: NavEntry[];
  // The steps of the projects, listed under them. Home page only.
  steps: NavEntry[];
  section: string | null;
  step: string | null;
  // Path of the home page, empty on the home page itself.
  base: string;
  back?: { href: string; label: string };
  go: (id: string) => void;
  // Called once a link is chosen, before the page scrolls.
  onGo: () => void;
};

const number = (index: number) => String(index + 1).padStart(2, "0");

// The sections, numbered, with the steps of the projects under theirs.
export function Contents({
  sections,
  steps,
  section,
  step,
  base,
  back,
  go,
  onGo,
}: ContentsProps) {
  const follow = (id: string) => () => {
    go(id);
    onGo();
  };
  const numbered = sections.length > 1;

  return (
    <div className="grid gap-8">
      {back && (
        <a className="back-link" href={back.href} onClick={onGo}>
          <ArrowIcon size={14} />
          {back.label}
        </a>
      )}
      <ol className="mnav-contents">
        {sections.map((entry, index) => (
          <li key={entry.id} style={{ "--index": index } as CSSProperties}>
            <a
              className="mnav-contents-section"
              href={`${base}#${entry.id}`}
              aria-current={section === entry.id ? "true" : undefined}
              onClick={follow(entry.id)}
            >
              {numbered && (
                <span className="mnav-number" aria-hidden="true">
                  {number(index)}
                </span>
              )}
              {entry.label}
            </a>
            {entry.id === "projects" && steps.length > 0 && (
              <ol className="mnav-contents-steps">
                {steps.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`${base}#${child.id}`}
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
    </div>
  );
}
