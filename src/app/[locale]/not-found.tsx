import { useTranslations } from "next-intl";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Heading } from "@/components/ui/heading";
import { Lede } from "@/components/ui/lede";
import { LinkGroup, TextLink } from "@/components/ui/text-link";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <SiteChrome path="/" back={{ to: "home" }}>
      <div
        className="shell grid min-h-svh content-center gap-8 py-section"
        data-section-tone="1"
      >
        <Heading as="h1" size="section">
          {t("title")}
        </Heading>
        <Lede>{t("body")}</Lede>
        <LinkGroup>
          <TextLink href="/">{t("home")}</TextLink>
          <TextLink href="/agents">{t("agents")}</TextLink>
        </LinkGroup>
      </div>
    </SiteChrome>
  );
}
