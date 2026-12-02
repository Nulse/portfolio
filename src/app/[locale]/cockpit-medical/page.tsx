import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import after from "@/assets/cockpit/after.webp";
import before from "@/assets/cockpit/before.webp";
import filters from "@/assets/cockpit/filters.webp";
import hero from "@/assets/cockpit/hero.webp";
import nav from "@/assets/cockpit/nav.webp";
import views from "@/assets/cockpit/views.webp";
import type { Media } from "@/components/media/types";
import { type Round, Rounds } from "@/components/study/rounds";
import type { Fact } from "@/components/study/study-header";
import { StudyPage } from "@/components/study/study-page";
import { StudySection } from "@/components/study/study-section";
import { Quote } from "@/components/ui/callout";
import { Gallery } from "@/components/ui/gallery";
import { DetailList, type DetailRow } from "@/components/ui/rows";
import { pageMetadata } from "@/lib/metadata";
import { PAGES } from "@/lib/pages";

// Names of people are blurred in every screen.
const IMAGES: Record<string, Media> = { after, before, filters, nav, views };

type Figure = { image: string; alt: string; caption: string };

export async function generateMetadata() {
  const t = await getTranslations("Study.cockpit");
  return pageMetadata(PAGES.cockpit, {
    title: t("title"),
    description: t("description"),
  });
}

export default function CockpitMedicalPage() {
  const t = useTranslations("Study.cockpit");
  const home = useTranslations("Home.steps.design");
  const figures = t.raw("start.figures") as Figure[];

  return (
    <StudyPage
      page="cockpit"
      header={{
        title: t("title"),
        lede: t("lede"),
        summary: t("summary"),
        date: t("date"),
        facts: t.raw("facts") as Fact[],
        visual: <Gallery items={[{ media: hero, alt: t("heroAlt") }]} />,
      }}
    >
      <StudySection id="start" title={t("start.title")} intro={t("start.body")}>
        <Gallery
          items={figures.map(({ image, ...figure }) => ({
            ...figure,
            media: IMAGES[image],
          }))}
        />
      </StudySection>

      <StudySection
        id="workshops"
        title={t("workshops.title")}
        intro={t("workshops.body")}
      />

      <StudySection id="choices" title={t("choices.title")}>
        <Rounds rounds={t.raw("choices.items") as Round[]} images={IMAGES} />
      </StudySection>

      <StudySection id="system" title={t("system.title")}>
        <DetailList rows={t.raw("system.items") as DetailRow[]} />
      </StudySection>

      <Quote size="lg" source={home("quoteSource")}>
        {home("quote")}
      </Quote>
    </StudyPage>
  );
}
