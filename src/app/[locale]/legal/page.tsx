import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Heading } from "@/components/ui/heading";
import { TextRow } from "@/components/ui/rows";
import { TextLink } from "@/components/ui/text-link";
import { pageMetadata } from "@/lib/metadata";
import { LEGAL } from "@/lib/pages";
import { EMAIL } from "@/lib/site";

export async function generateMetadata() {
  const t = await getTranslations("Legal");
  return pageMetadata(LEGAL, { title: t("title") });
}

export default function LegalPage() {
  const t = useTranslations("Legal");

  return (
    <SiteChrome path={LEGAL.path} back={LEGAL.back}>
      <div
        className="shell grid min-h-svh content-start gap-fluid-xl pt-page pb-section"
        data-section-tone="1"
      >
        <Heading as="h1" size="section">
          {t("title")}
        </Heading>
        <div className="grid gap-fluid-sm">
          <TextRow label={t("publisher.label")}>
            {t("publisher.text")}{" "}
            <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>
          </TextRow>
          <TextRow label={t("host.label")}>{t("host.text")}</TextRow>
          <TextRow label={t("audience.label")}>{t("audience.text")}</TextRow>
        </div>
      </div>
    </SiteChrome>
  );
}
