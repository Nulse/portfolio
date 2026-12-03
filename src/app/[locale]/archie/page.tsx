import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import anchors from "@/assets/archie/anchors.webp";
import event from "@/assets/archie/event.webp";
import focus from "@/assets/archie/focus.webp";
import gardenParvis from "@/assets/archie/garden-parvis.webp";
import motionVideo from "@/assets/archie/motion.mp4";
import motion from "@/assets/archie/motion.webp";
import motionAv1 from "@/assets/archie/motion-av1.mp4";
import screens from "@/assets/archie/screens.webp";
import type { Media } from "@/components/media/types";
import { type Round, Rounds } from "@/components/study/rounds";
import { type Score, Scores } from "@/components/study/scores";
import type { Fact } from "@/components/study/study-header";
import { StudyPage } from "@/components/study/study-page";
import { StudySection } from "@/components/study/study-section";
import { Quote } from "@/components/ui/callout";
import { Gallery } from "@/components/ui/gallery";
import { DetailList, type DetailRow } from "@/components/ui/rows";
import { pageMetadata } from "@/lib/metadata";
import { PAGES } from "@/lib/pages";
import { LINKS } from "@/lib/site";

const IMAGES: Record<string, Media> = {
  anchors,
  event,
  focus,
  "garden-parvis": gardenParvis,
  motion: { ...motion, video: motionVideo, av1: motionAv1 },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Study.archie");
  return pageMetadata(PAGES.archie, {
    title: t("title"),
    description: t("description"),
  });
}

export default function ArchiePage() {
  const t = useTranslations("Study.archie");
  const study = useTranslations("Study");

  return (
    <StudyPage
      page="archie"
      header={{
        title: t("title"),
        lede: t("lede"),
        summary: t("summary"),
        date: t("date"),
        facts: t.raw("facts") as Fact[],
        links: {
          label: study("links"),
          items: [
            { href: LINKS.archie, label: t("links.site") },
            { href: LINKS.archieStatement, label: t("links.statement") },
            { href: LINKS.archieArticle, label: t("links.article") },
          ],
        },
        visual: <Gallery items={[{ media: screens, alt: t("heroAlt") }]} />,
      }}
    >
      <StudySection id="choices" title={t("choices.title")}>
        <Rounds rounds={t.raw("choices.items") as Round[]} images={IMAGES} />
      </StudySection>

      <StudySection
        id="scores"
        title={t("scores.title")}
        intro={t("scores.body")}
      >
        <Scores scores={t.raw("scores.items") as Score[]} />
      </StudySection>

      <StudySection id="audit" title={t("audit.title")} intro={t("audit.body")}>
        <DetailList rows={t.raw("audit.items") as DetailRow[]} />
      </StudySection>

      <StudySection id="lasting" title={t("lasting.title")}>
        <DetailList rows={t.raw("lasting.items") as DetailRow[]} />
      </StudySection>

      <Quote size="lg" source={t("quoteSource")}>
        {t("quote")}
      </Quote>
    </StudyPage>
  );
}
