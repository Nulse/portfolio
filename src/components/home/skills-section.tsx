import { useTranslations } from "next-intl";
import { Heading } from "@/components/ui/heading";
import { DetailList } from "@/components/ui/rows";
import { Section } from "@/components/ui/section";

const SKILLS = [
  "design",
  "interface",
  "frameworks",
  "agents",
  "quality",
] as const;

export function SkillsSection() {
  const t = useTranslations("Home.skills");

  return (
    <Section
      id="skills"
      titleId="skills-title"
      tone={1}
      className="grid gap-fluid-md pt-section"
    >
      <Heading as="h2" size="title" id="skills-title" className="reveal">
        {t("title")}
      </Heading>
      <DetailList
        rows={SKILLS.map((key) => ({
          label: t(`${key}.label`),
          lead: t(`${key}.lead`),
          detail: t(`${key}.detail`),
        }))}
      />
    </Section>
  );
}
