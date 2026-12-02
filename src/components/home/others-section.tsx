import { useTranslations } from "next-intl";
import {
  type OtherProject,
  OtherProjects,
} from "@/components/home/other-projects";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

// Each project with the steps it covers.
const PROJECTS = [
  { key: "villa", steps: ["design", "build"] },
  { key: "lusset", steps: ["design", "build"] },
  { key: "centreSud", steps: ["build"] },
] as const;

export function OthersSection() {
  const t = useTranslations("Home");
  const projects: OtherProject[] = PROJECTS.map(({ key, steps }) => ({
    id: key,
    label: steps.map((step) => t(`steps.${step}.label`)).join(" · "),
    project: t(`others.${key}.project`),
    meta: t(`others.${key}.meta`),
    body: t(`others.${key}.body`),
  }));

  return (
    <Section
      id="others"
      titleId="others-title"
      tone={2}
      className="grid gap-fluid-md py-section"
    >
      <Heading as="h2" size="section" id="others-title">
        {t("others.title")}
      </Heading>
      <OtherProjects projects={projects} placeholder={t("steps.placeholder")} />
    </Section>
  );
}
