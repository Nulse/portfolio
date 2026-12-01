import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { StudyPage } from "@/components/study/study-page";
import { TextRow } from "@/components/ui/rows";
import { Visual } from "@/components/ui/visual";
import { pageMetadata } from "@/lib/metadata";
import { PAGES } from "@/lib/pages";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Home.steps.design");
  return pageMetadata(PAGES.cockpit, { title: t("project") });
}

// Not written yet: the summary of the home page, and a plain notice.
export default function CockpitMedicalPage() {
  const t = useTranslations("Home.steps");
  const study = useTranslations("Study");

  return (
    <StudyPage
      page="cockpit"
      header={{
        title: t("design.project"),
        summary: t("design.meta"),
        lede: study("pending"),
        visual: <Visual label={t("placeholder")} />,
      }}
    >
      <TextRow>{t("design.body")}</TextRow>
    </StudyPage>
  );
}
