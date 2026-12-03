import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { STEPS } from "@/components/home/steps-section";
import { LanguageBanner } from "@/components/layout/language-banner";
import { LAB_LABELS } from "@/components/layout/mobile-nav/labels";
import { MobileNav } from "@/components/layout/mobile-nav/mobile-nav";
import { Reveals } from "@/components/layout/reveals";
import { SectionTones } from "@/components/layout/section-tones";
import { SiteHeader } from "@/components/layout/site-header";
import { getPathname } from "@/i18n/navigation";
import type { Back } from "@/lib/pages";

type SiteChromeProps = {
  // Path of the page without its language, as in "/agents".
  path: string;
  // Without it, the page is the home page and the links go to its sections.
  back?: Back;
  children: ReactNode;
};

// Skip link, language banner, header and main of every page.
export function SiteChrome({ path, back, children }: SiteChromeProps) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const other = locale === "fr" ? "en" : "fr";
  const otherHref = getPathname({ href: path, locale: other });
  const home = getPathname({ href: "/", locale });
  const items = back
    ? [{ id: "contact", label: t("nav.contact") }]
    : [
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
        base={back ? home : ""}
        back={
          back && {
            href: `${home}${back.hash ? `#${back.hash}` : ""}`,
            label: t(`nav.back.${back.to}`),
          }
        }
        language={{
          href: otherHref,
          locale: other,
          code: t("language.code"),
          name: t("language.name"),
        }}
      />
      {!back && (
        <MobileNav
          name={t("hero.name")}
          sections={items}
          steps={STEPS.map((id) => ({ id, label: t(`steps.${id}.label`) }))}
          unlinked={[
            { id: "top", label: t("hero.name") },
            { id: "others", label: t("others.title") },
          ]}
          stepsLabel={t("steps.navLabel")}
          language={{
            href: otherHref,
            locale: other,
            code: t("language.code"),
            name: t("language.name"),
          }}
          labels={LAB_LABELS[locale === "fr" ? "fr" : "en"]}
        />
      )}
      <main id="content">
        <SectionTones />
        <Reveals />
        {children}
      </main>
    </>
  );
}
