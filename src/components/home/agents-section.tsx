import { useTranslations } from "next-intl";
import { Project } from "@/components/home/project";
import { Callout } from "@/components/ui/callout";
import { Heading } from "@/components/ui/heading";
import { Lede } from "@/components/ui/lede";
import { Section } from "@/components/ui/section";
import { LinkGroup, TextLink } from "@/components/ui/text-link";
import { Visual } from "@/components/ui/visual";

export function AgentsSection() {
  const t = useTranslations("Home");

  return (
    <Section
      id="agents"
      titleId="agents-title"
      tone={2}
      className="grid gap-fluid-xl py-section"
    >
      <div className="page-grid gap-y-8">
        <Heading
          as="h2"
          size="section"
          id="agents-title"
          className="col-span-full lg:col-span-7"
        >
          {t("agents.title")}
        </Heading>
        <div className="reveal col-span-full grid gap-6 self-end lg:-col-start-6">
          <Lede size="md" className="whitespace-pre-line">
            {t("agents.body")}
          </Lede>
          <LinkGroup>
            <TextLink href="/agents">{t("agents.linkLabel")}</TextLink>
            <TextLink href="/design-system">
              {t("agents.designSystemLabel")}
            </TextLink>
          </LinkGroup>
        </div>
      </div>
      {/* Ties the project to the section: made the way the title says. */}
      <div className="grid gap-fluid-md">
        <Lede size="md" className="step-claim reveal max-w-[30ch] text-balance">
          {t("ludotheque.claim")}
        </Lede>
        <Project
          title={t("ludotheque.project")}
          meta={t("ludotheque.meta")}
          visual={<Visual label={t("steps.placeholder")} />}
        >
          <div className="grid gap-4">
            {t("ludotheque.body")
              .split("\n\n")
              .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
          </div>
          <Callout>{t("ludotheque.result")}</Callout>
        </Project>
      </div>
    </Section>
  );
}
