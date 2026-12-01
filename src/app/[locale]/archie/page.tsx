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
import { NextStudy } from "@/components/study/next-study";
import { type Round, Rounds } from "@/components/study/rounds";
import { type Fact, StudyHeader } from "@/components/study/study-header";
import { StudySection } from "@/components/study/study-section";
import { Quote } from "@/components/ui/callout";
import { Gallery } from "@/components/ui/gallery";
import { DetailList, TextRow } from "@/components/ui/rows";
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

  return (
    <SiteChrome path="/archie" back={{ to: "projects", hash: "verify" }}>
      <article
        className="shell grid gap-fluid-xl pt-page"
        data-section-tone="1"
      >
        <StudyHeader
          title={t("title")}
          lede={t("lede")}
          links={{
            label: study("links"),
            items: [
              { href: ARCHIE_URL, label: t("links.site") },
              { href: ARCHIE_STATEMENT_URL, label: t("links.statement") },
              { href: ARCHIE_ARTICLE_URL, label: t("links.article") },
            ],
          }}
          facts={t.raw("facts") as Fact[]}
          visual={<Gallery items={[{ media: screens, alt: t("heroAlt") }]} />}
        />

        <StudySection id="choices" title={t("choices.title")}>
          <Rounds rounds={t.raw("choices.items") as Round[]} images={IMAGES} />
        </StudySection>

        <StudySection id="audit" title={t("audit.title")}>
          <TextRow>{t("audit.body")}</TextRow>
          <DetailList rows={t.raw("audit.items") as Row[]} />
        </StudySection>

        <StudySection id="lasting" title={t("lasting.title")}>
          <DetailList rows={t.raw("lasting.items") as Row[]} />
        </StudySection>

        <div className="grid gap-fluid-sm">
          <Quote size="lg" source={t("quoteSource")}>
            {t("quote")}
          </Quote>
          <p className="max-w-[52ch] text-pretty">{t("quoteRest")}</p>
        </div>
      </article>
      <NextStudy to="agents" />
    </SiteChrome>
  );
}
