import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

// Link to another site: always a new tab, announced to screen readers.
export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  const t = useTranslations("Home.links");

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> {t("newTab")}</span>
    </a>
  );
}
