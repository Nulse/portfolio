import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { ExternalIcon } from "@/components/icons";
import { Tooltip } from "@/components/ui/tooltip";
import { Link } from "@/i18n/navigation";
import type { ExternalLink } from "@/lib/site";

type TextLinkProps = {
  href: string | ExternalLink;
  className?: string;
  children: ReactNode;
};

// Underlined link. The address decides the rest: another site opens a new tab,
// marked by an arrow and announced to screen readers, and says so when it is in another language; a path
// goes through the router and keeps the language; an anchor or an email is a
// plain link.
export function TextLink({
  href,
  className = "link",
  children,
}: TextLinkProps) {
  const t = useTranslations("Home.links");
  const locale = useLocale();

  if (typeof href !== "string") {
    const isForeign = href.language !== undefined && href.language !== locale;
    return (
      <a
        className={className}
        href={href.url}
        hrefLang={href.language}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        {/* Sized by the text around it, its middle at half the cap height. */}
        <span className="ml-[0.25em] inline-block size-[0.9em] align-[calc(0.5cap-0.45em)] text-muted *:size-full">
          <ExternalIcon />
        </span>
        <span className="sr-only"> {t("newTab")} </span>
        {isForeign && <Tooltip>{t("otherLanguage")}</Tooltip>}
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
