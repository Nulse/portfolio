import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import anchors from "@/assets/archie/anchors.webp";
import event from "@/assets/archie/event.webp";
import focus from "@/assets/archie/focus.webp";
import gardenParvis from "@/assets/archie/garden-parvis.webp";
import motionVideo from "@/assets/archie/motion.mp4";
import motion from "@/assets/archie/motion.webp";
import screens from "@/assets/archie/screens.webp";
import { SiteChrome } from "@/components/layout/site-chrome";
import type { Media } from "@/components/media/types";
import { type Round, Rounds } from "@/components/study/rounds";
import { StudySection } from "@/components/study/study-section";
import { Quote } from "@/components/ui/callout";
import { Gallery } from "@/components/ui/gallery";
import { Heading } from "@/components/ui/heading";
import { Lede } from "@/components/ui/lede";
import { DetailList, TextRow } from "@/components/ui/rows";
import { LinkGroup, TextLink } from "@/components/ui/text-link";
import {
  ARCHIE_ARTICLE_URL,
  ARCHIE_STATEMENT_URL,
  ARCHIE_URL,
} from "@/lib/site";

type Row = { label: string; lead: string; detail: string };

const IMAGES: Record<string, Media> = {
  anchors,
  event,
  focus,
  "garden-parvis": gardenParvis,
  motion: { ...motion, video: motionVideo },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Study.archie");
  const home = await getTranslations("Home");
  return {
    title: `${t("title")} · ${home("hero.name")}`,
    description: t("description"),
  };
}

export default function ArchiePage() {
  const t = useTranslations("Study.archie");
  const study = useTranslations("Study");
  const steps = useTranslations("Home.steps");

  return (
    <SiteChrome path="/archie" back={{ to: "projects", hash: "verify" }}>
      <article
        className="shell grid gap-fluid-xl pt-page pb-section"
        data-section-tone="1"
      >
        <header className="grid gap-fluid-md">
          <Heading as="h1" size="section">
            {t("title")}
          </Heading>
          <Lede>{t("lede")}</Lede>
          <Gallery items={[{ media: screens, alt: t("heroAlt") }]} />
        </header>

        <StudySection id="roles" title={t("roles.title")}>
          <DetailList rows={t.raw("roles.items") as Row[]} />
        </StudySection>

        <StudySection id="choices" title={t("choices.title")}>
          <Rounds rounds={t.raw("choices.items") as Round[]} images={IMAGES} />
        </StudySection>

        <StudySection id="audit" title={t("audit.title")}>
          <TextRow>{t("audit.body")}</TextRow>
          <DetailList rows={t.raw("audit.items") as Row[]} />
        </StudySection>

        <StudySection id="rest" title={t("rest.title")}>
          <TextRow>{t("rest.body")}</TextRow>
          <div className="page-grid">
            <div className="col-span-full lg:col-start-4 lg:col-end-11">
              <Quote source={t("quoteSource")}>{t("quote")}</Quote>
            </div>
          </div>
        </StudySection>

        <LinkGroup>
          <TextLink href="/">{study("back")}</TextLink>
          <TextLink href={ARCHIE_URL}>{t("siteLabel")}</TextLink>
          <TextLink href={ARCHIE_STATEMENT_URL}>
            {steps("verify.linkLabel")}
          </TextLink>
          <TextLink href={ARCHIE_ARTICLE_URL}>{t("articleLabel")}</TextLink>
        </LinkGroup>
      </article>
    </SiteChrome>
  );
}
