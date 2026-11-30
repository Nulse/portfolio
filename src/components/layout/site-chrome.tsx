import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { SectionTones } from "@/components/layout/section-tones";
import { SiteHeader } from "@/components/layout/site-header";
import { getPathname } from "@/i18n/navigation";

type SiteChromeProps = { children: ReactNode; isHome?: boolean };

// Skip link, header and main of every page. The links go to the sections of
// the home page.
export function SiteChrome({ children, isHome = false }: SiteChromeProps) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const base = isHome ? "" : getPathname({ href: "/", locale });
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
      <SiteHeader
        name={t("hero.name")}
        items={items}
        label={t("nav.label")}
        base={base}
      />
      <main id="content">
        <SectionTones />
        {children}
      </main>
    </>
  );
}
