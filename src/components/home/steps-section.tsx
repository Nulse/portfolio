import { useTranslations } from "next-intl";
import cockpit from "@/assets/cockpit/hero.webp";
import { ArchieBento } from "@/components/home/archie-bento";
import { LigierBento } from "@/components/home/ligier-bento";
import { Note, Project } from "@/components/home/project";
import { Step } from "@/components/home/step";
import { StepsRail } from "@/components/home/steps-rail";
import { Quote } from "@/components/ui/callout";
import { Gallery } from "@/components/ui/gallery";
import { Heading } from "@/components/ui/heading";
import { Lede } from "@/components/ui/lede";
import { Section } from "@/components/ui/section";
import { LinkGroup, TextLink } from "@/components/ui/text-link";
import { Visual } from "@/components/ui/visual";
import { PAGES } from "@/lib/pages";
import { LINKS } from "@/lib/site";

export const STEPS = ["understand", "design", "build", "verify"] as const;

export function StepsSection() {
  const t = useTranslations("Home.steps");
  const placeholder = <Visual label={t("placeholder")} />;
  const items = STEPS.map((id) => ({ id, label: t(`${id}.label`) }));

  return (
    <Section
      id="projects"
      titleId="steps-title"
      tone={1}
      className="pt-section"
    >
      <header className="mb-fluid-lg grid gap-6">
        <Heading as="h2" size="section" id="steps-title">
          {t("title")}
        </Heading>
        <Lede className="reveal whitespace-pre-line">
          {t.rich("intro", { line: LargeBreak })}
        </Lede>
        <p className="reveal max-w-[52ch] text-pretty">
          {t.rich("context", { line: LargeBreak })}
        </p>
      </header>

      <div className="page-grid">
        <StepsRail items={items} label={t("navLabel")} className="col-span-3" />
        {/* Nine columns are left beside the rail. */}
        <div className="col-span-full lg:col-start-4 lg:[--columns:9]">
          <Step
            id="understand"
            number={1}
            label={t("understand.label")}
            claim={t("understand.claim")}
          >
            <Project
              title={t("understand.project")}
              meta={t("understand.meta")}
              visual={placeholder}
              notes={
                <Note label={t("creditLabel")}>{t("understand.credit")}</Note>
              }
            >
              <Paragraphs text={t("understand.body")} />
            </Project>
          </Step>

          <Step
            id="design"
            number={2}
            label={t("design.label")}
            claim={t("design.claim")}
          >
            <Project
              title={t("design.project")}
              meta={t("design.meta")}
              visual={
                <Gallery items={[{ media: cockpit, alt: t("design.alt") }]} />
              }
            >
              <Paragraphs text={t("design.body")} />
              <Quote source={t("design.quoteSource")}>
                {t("design.quote")}
              </Quote>
              <LinkGroup>
                <TextLink href={PAGES.cockpit.path}>
                  {t("caseStudyLabel")}
                </TextLink>
              </LinkGroup>
            </Project>
          </Step>

          <Step
            id="build"
            number={3}
            label={t("build.label")}
            claim={t.rich("build.claim", { line: LargeBreak })}
          >
            <Project
              title={t("build.project")}
              meta={t("build.meta")}
              visual={<LigierBento />}
              notes={<Note label={t("creditLabel")}>{t("build.credit")}</Note>}
            >
              <Paragraphs text={t("build.body")} />
              <LinkGroup>
                <TextLink href={LINKS.ligier}>{t("build.linkLabel")}</TextLink>
              </LinkGroup>
            </Project>
          </Step>

          <Step
            id="verify"
            number={4}
            label={t("verify.label")}
            claim={t("verify.claim")}
          >
            <Project
              title={t("verify.project")}
              meta={t("verify.meta")}
              visual={<ArchieBento />}
              notes={<Note label={t("creditLabel")}>{t("verify.credit")}</Note>}
            >
              <Paragraphs text={t("verify.body")} />
              <LinkGroup>
                <TextLink href="/archie">{t("caseStudyLabel")}</TextLink>
                <TextLink href={LINKS.archieStatement}>
                  {t("verify.linkLabel")}
                </TextLink>
              </LinkGroup>
            </Project>
          </Step>
        </div>
      </div>
    </Section>
  );
}

// A line break on large screens; on small ones, the text runs on.
function LargeBreak() {
  return <br className="max-lg:hidden" />;
}

// A text whose paragraphs are separated by an empty line.
function Paragraphs({ text }: { text: string }) {
  return (
    <div className="grid gap-4">
      {text.split("\n\n").map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
