import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PendingStudy } from "@/components/study/pending-study";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Home");
  return {
    title: `${t("steps.design.project")} · ${t("hero.name")}`,
    robots: { index: false },
  };
}

export default function CockpitMedicalPage() {
  return <PendingStudy step="design" path="/cockpit-medical" />;
}
