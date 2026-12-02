import { useLocale, useTranslations } from "next-intl";
import { MotifField } from "@/components/graphics/motif-field";
import { SiteChrome } from "@/components/layout/site-chrome";
import { ActionLink } from "@/components/ui/action-link";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { TextLink } from "@/components/ui/text-link";
import { getPathname } from "@/i18n/navigation";
import { PAGES } from "@/lib/pages";

export default function NotFound() {
  const t = useTranslations("NotFound");
  const locale = useLocale();

  return (
    <SiteChrome path="/" back={{ to: "home" }}>
      <div
        className="shell relative isolate grid min-h-svh content-center justify-items-start gap-8 py-section"
        data-section-tone="1"
      >
        <MotifField className="motif motif-side" seed={4} />
        <Label tone="muted">{t("label")}</Label>
        <Heading as="h1" size="section">
          {t("title")}
        </Heading>
        <Lede className="max-w-[32ch] text-balance whitespace-pre-line">
          {t("body")}
        </Lede>
        <p className="mt-fluid-xs flex flex-wrap items-center gap-x-14 gap-y-4 font-medium">
          <ActionLink
            href={getPathname({ href: "/", locale })}
            direction="left"
          >
            {t("home")}
          </ActionLink>
          <TextLink href={PAGES.agents.path}>{t("agents")}</TextLink>
        </p>
      </div>
    </SiteChrome>
  );
}
