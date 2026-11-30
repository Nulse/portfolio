import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type TextLinkProps = { href: string; className?: string; children: ReactNode };

// Underlined link. The address decides the rest: another site opens a new tab,
// announced to screen readers; a path goes through the router and keeps the
// language; an anchor or an email is a plain link.
export function TextLink({
  href,
  className = "link",
  children,
}: TextLinkProps) {
  const t = useTranslations("Home.links");

  if (href.startsWith("http")) {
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

  if (href.startsWith("/")) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}

// Links that close a block of text.
export function LinkGroup({ children }: { children: ReactNode }) {
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-3 font-medium">{children}</p>
  );
}
