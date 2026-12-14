import type { Locale } from "next-intl";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { STEPS } from "@/components/home/steps-section";
import { LanguageBanner } from "@/components/layout/language-banner";
import { MenuLinks } from "@/components/layout/mobile-nav/menu-links";
import { MobileNav } from "@/components/layout/mobile-nav/mobile-nav";
import { Reveals } from "@/components/layout/reveals";
import { SectionTones } from "@/components/layout/section-tones";
import { SiteHeader } from "@/components/layout/site-header";
import { getPathname } from "@/i18n/navigation";
import type { Back } from "@/lib/pages";

type SiteChromeProps = {
  // Path of the page without its language, as in "/ai-agents".
  path: string;
  // Without it, the page is the home page and the links go to its sections.
  back?: Back;
  children: ReactNode;
};

// Skip link, language banner, header and main of every page.
export function SiteChrome({ path, back, children }: SiteChromeProps) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const other: Locale = locale === "fr" ? "en" : "fr";
  const otherHref = getPathname({ href: path, locale: other });
  const home = getPathname({ href: "/", locale });
  const items = back
    ? [{ id: "contact", label: t("nav.contact") }]
    : [
        { id: "agents", label: t("nav.agents") },
        { id: "projects", label: t("nav.projects") },
        { id: "skills", label: t("nav.skills") },
        { id: "contact", label: t("nav.contact") },
      ];

  const language = {
    href: otherHref,
    locale: other,
    code: t("language.code"),
    name: t("language.name"),
  };
  const base = back ? home : "";
  const backLink = back && {
    href: `${home}${back.hash ? `#${back.hash}` : ""}`,
    label: t(`nav.back.${back.to}`),
  };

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
        back={backLink}
        language={language}
      />
      <MobileNav
        name={t("hero.name")}
        sections={items}
        steps={
          back
            ? undefined
            : STEPS.map((id) => ({ id, label: t(`steps.${id}.label`) }))
        }
        unlinked={[
          { id: "top", label: "" },
          { id: "others", label: t("others.title") },
        ]}
        stepsLabel={t("steps.navLabel")}
        base={base}
        back={backLink}
        language={language}
        labels={{
          menu: t("nav.menu"),
          close: t("nav.close"),
          contents: t("nav.contents"),
        }}
        links={<MenuLinks />}
      />
      {/* Focusable by the skip link only: Safari moves the focus, and VoiceOver
          with it, to an element that can take it. */}
      <main id="content" tabIndex={-1} className="outline-none">
        <SectionTones />
        <Reveals />
        {children}
      </main>
    </>
  );
}
