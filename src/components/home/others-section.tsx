import { useTranslations } from "next-intl";
import {
  type OtherProject,
  OtherProjects,
} from "@/components/home/other-projects";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { type ExternalLink, LINKS } from "@/lib/site";

// Each project with the steps it covers, and a page to see it when it is
// still online.
const PROJECTS: {
  key: "inandfi" | "villa" | "lusset" | "centreSud";
  steps: ("design" | "build")[];
  link?: { href: ExternalLink; label: "others.inandfi.link" };
}[] = [
  {
    key: "inandfi",
    steps: ["design", "build"],
    link: { href: LINKS.inandfi, label: "others.inandfi.link" },
  },
  { key: "villa", steps: ["design", "build"] },
  { key: "lusset", steps: ["design", "build"] },
  { key: "centreSud", steps: ["build"] },
];

export function OthersSection() {
  const t = useTranslations("Home");
  const projects: OtherProject[] = PROJECTS.map(({ key, steps, link }) => ({
    id: key,
    label: steps.map((step) => t(`steps.${step}.label`)).join(" · "),
    project: t(`others.${key}.project`),
    meta: t(`others.${key}.meta`),
    body: t(`others.${key}.body`),
    link: link && <TextLink href={link.href}>{t(link.label)}</TextLink>,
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
