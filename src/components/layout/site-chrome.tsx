import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LanguageBanner } from "@/components/layout/language-banner";
import { SectionTones } from "@/components/layout/section-tones";
import { SiteHeader } from "@/components/layout/site-header";
import { getPathname } from "@/i18n/navigation";

type SiteChromeProps = {
  // Path of the page without its language, as in "/agents".
  path: string;
  children: ReactNode;
};

// Skip link, language banner, header and main of every page. The links go to the
// sections of the home page.
export function SiteChrome({ path, children }: SiteChromeProps) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const other = locale === "fr" ? "en" : "fr";
  const otherHref = getPathname({ href: path, locale: other });
  const base = path === "/" ? "" : getPathname({ href: "/", locale });
  const items = [
    { id: "projects", label: t("nav.projects") },
    { id: "agents", label: t("nav.agents") },
    { id: "skills", label: t("nav.skills") },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <>
      <a
        className="absolute top-3 left-3 z-60 -translate-y-[200%] bg-ink px-3 py-2 text-cream focus-visible:translate-y-0"
        href="#content"
      >
        {t("skipLink")}
      </a>
      <LanguageBanner
        locale={locale}
        href={otherHref}
        text={t("language.text")}
        link={t("language.link")}
        close={t("language.close")}
      />
      <SiteHeader
        name={t("hero.name")}
        items={items}
        label={t("nav.label")}
        base={base}
        language={{
          href: otherHref,
          locale: other,
          code: t("language.code"),
          name: t("language.name"),
          current: locale,
        }}
      />
      <main id="content">
        <SectionTones />
        {children}
      </main>
    </>
  );
}
