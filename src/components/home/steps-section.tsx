import { useTranslations } from "next-intl";
import cockpit from "@/assets/cockpit/hero.webp";
import { ArchieBento } from "@/components/home/archie-bento";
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

const STEPS = ["understand", "design", "build", "verify"] as const;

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
        <Lede className="reveal">{t("intro")}</Lede>
      </header>

      <div className="page-grid">
        <StepsRail items={items} label={t("navLabel")} className="col-span-3" />
        {/* Nine columns are left beside the rail. */}
        <div className="col-span-full lg:col-start-4 lg:[--columns:9]">
          <Step id="understand" label={t("understand.label")}>
            <Project
              title={t("understand.project")}
              meta={t("understand.meta")}
              visual={placeholder}
              notes={
                <>
                  <Note label={t("alsoLabel")}>{t("understand.also")}</Note>
                  <Note label={t("creditLabel")}>{t("understand.credit")}</Note>
                </>
              }
            >
              <p>{t("understand.body")}</p>
            </Project>
          </Step>

          <Step id="design" label={t("design.label")}>
            <Project
              title={t("design.project")}
              meta={t("design.meta")}
              visual={
                <Gallery items={[{ media: cockpit, alt: t("design.alt") }]} />
              }
              notes={<Note label={t("alsoLabel")}>{t("design.also")}</Note>}
            >
              <p>{t("design.body")}</p>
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

          <Step id="build" label={t("build.label")}>
            <Project
              title={t("build.project")}
              meta={t("build.meta")}
              visual={placeholder}
              notes={<Note label={t("creditLabel")}>{t("build.credit")}</Note>}
            >
              <p>{t("build.body")}</p>
              <LinkGroup>
                <TextLink href={LINKS.ligier}>{t("build.linkLabel")}</TextLink>
              </LinkGroup>
            </Project>
            <Project
              title={t("build.villa.project")}
              meta={t("build.villa.meta")}
              visual={placeholder}
              notes={
                <Note label={t("alsoLabel")}>{t("build.villa.also")}</Note>
              }
            >
              <p>{t("build.villa.body")}</p>
            </Project>
          </Step>

          <Step id="verify" label={t("verify.label")}>
            <Project
              title={t("verify.project")}
              meta={t("verify.meta")}
              visual={<ArchieBento />}
              notes={
                <>
                  <Note label={t("alsoLabel")}>{t("verify.also")}</Note>
                  <Note label={t("creditLabel")}>{t("verify.credit")}</Note>
                </>
              }
            >
              <p>{t("verify.body")}</p>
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
