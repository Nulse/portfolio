import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Contrasts } from "@/components/design-system/contrasts";
import { SpacingScale } from "@/components/design-system/spacing-scale";
import { Specimen } from "@/components/design-system/specimen";
import { Swatches } from "@/components/design-system/swatches";
import { TypeScale } from "@/components/design-system/type-scale";
import { ArchieBento } from "@/components/home/archie-bento";
import { SiteChrome } from "@/components/layout/site-chrome";
import { NextStudy } from "@/components/study/next-study";
import { StudyHeader } from "@/components/study/study-header";
import { StudySection } from "@/components/study/study-section";
import { ActionLink } from "@/components/ui/action-link";
import { Callout, Quote } from "@/components/ui/callout";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { DetailList, TextList, TextRow } from "@/components/ui/rows";
import { LinkGroup, TextLink } from "@/components/ui/text-link";
import { readTokens } from "@/lib/tokens";

type Row = { label: string; lead: string; detail: string };

// Read when the page is built.
const theme = readFileSync(join(process.cwd(), "src/styles/theme.css"), "utf8");
const colors = readTokens(theme, "color").filter(({ name }) => name !== "page");
const sizes = readTokens(theme, "text");
const spacings = readTokens(theme, "spacing");

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("DesignSystem");
  return { title: t("metaTitle"), description: t("lede") };
}

export default function DesignSystemPage() {
  const t = useTranslations("DesignSystem");
  const sample = useTranslations("Home");
  const study = useTranslations("Study");

  return (
    <SiteChrome path="/design-system" back={{ to: "home", hash: "agents" }}>
      <article
        className="shell grid gap-fluid-xl pt-page"
        data-section-tone="1"
      >
        <StudyHeader title={t("title")} lede={t("lede")} />

        <StudySection id="colors" title={t("colors.title")}>
          <TextRow>{t("colors.body")}</TextRow>
          <Swatches colors={colors} />
          <Contrasts colors={colors} />
        </StudySection>

        <StudySection id="type" title={t("type.title")}>
          <TextRow>{t("type.body")}</TextRow>
          <TypeScale sizes={sizes} specimen={t("type.specimen")} />
        </StudySection>

        <StudySection id="spacing" title={t("spacing.title")}>
          <TextRow>{t("spacing.body")}</TextRow>
          <SpacingScale spacings={spacings} />
        </StudySection>

        <StudySection id="components" title={t("components.title")}>
          <TextRow>{t("components.body")}</TextRow>
          <ul className="grid gap-fluid-md">
            <Specimen
              name="Heading"
              rule={t("components.heading")}
              code={`<Heading as="h2" size="section">…</Heading>\n<Heading as="h2" size="title">…</Heading>\n<Heading as="h3" size="item">…</Heading>`}
            >
              <div className="grid gap-4">
                <Heading as="p" size="section">
                  section
                </Heading>
                <Heading as="p" size="title">
                  title
                </Heading>
                <Heading as="p" size="item">
                  item
                </Heading>
              </div>
            </Specimen>
            <Specimen
              name="Label"
              rule={t("components.label")}
              code={`<Label>…</Label>\n<Label tone="muted">…</Label>`}
            >
              <p className="flex flex-wrap gap-6">
                <Label>{sample("steps.verify.meta")}</Label>
                <Label tone="muted">{sample("steps.verify.meta")}</Label>
              </p>
            </Specimen>
            <Specimen
              name="Lede"
              rule={t("components.lede")}
              code={`<Lede>…</Lede>\n<Lede size="md">…</Lede>`}
            >
              <Lede>{sample("steps.intro")}</Lede>
            </Specimen>
            <Specimen
              name="TextLink, LinkGroup"
              rule={t("components.textLink")}
              code={`<TextLink href="/agents">…</TextLink>\n<TextLink href="https://…">…</TextLink>`}
            >
              <LinkGroup>
                <TextLink href="/agents">{sample("agents.linkLabel")}</TextLink>
                <TextLink href="https://archie.parisladefense.com/accessibilite">
                  {sample("steps.verify.linkLabel")}
                </TextLink>
              </LinkGroup>
            </Specimen>
            <Specimen
              name="ActionLink, ActionMark"
              rule={t("components.actionLink")}
              code={`<ActionLink href="#projects" direction="down">…</ActionLink>`}
            >
              <ActionLink href="#components" direction="down">
                {sample("hero.ctaProjects")}
              </ActionLink>
            </Specimen>
            <Specimen
              name="Callout, Quote"
              rule={t("components.callout")}
              code={`<Callout>…</Callout>\n<Quote source="…">…</Quote>\n<Quote size="lg" source="…">…</Quote>`}
            >
              <Callout>{sample("ludotheque.result")}</Callout>
              <Quote source={sample("steps.design.quoteSource")}>
                {sample("steps.design.quote")}
              </Quote>
              <Quote size="lg" source={study("archie.quoteSource")}>
                {study("archie.quote")}
              </Quote>
            </Specimen>
            <Specimen
              name="Gallery"
              rule={t("components.gallery")}
              code={`<Gallery items={[{ media, alt, caption }]} />\n<Gallery layout="bento" items={[{ media, alt, span: "narrow" }]} />`}
            >
              <div className="w-full">
                <ArchieBento />
              </div>
            </Specimen>
            <Specimen
              name="DetailList, TextList, TextRow"
              rule={t("components.detailList")}
              code={`<DetailList rows={[{ label, lead, detail }]} />\n<TextList>\n  <TextRow label="…">…</TextRow>\n</TextList>`}
            >
              <div className="w-full">
                <DetailList
                  rows={[
                    {
                      label: sample("skills.quality.label"),
                      lead: sample("skills.quality.lead"),
                      detail: sample("skills.quality.detail"),
                    },
                  ]}
                />
              </div>
              <div className="w-full">
                <TextList>
                  <TextRow label="2015">{sample("contact.lead")}</TextRow>
                </TextList>
              </div>
            </Specimen>
          </ul>
        </StudySection>

        <StudySection id="motion" title={t("motion.title")}>
          <DetailList rows={t.raw("motion.items") as Row[]} />
        </StudySection>
      </article>
      <NextStudy to="agents" />
    </SiteChrome>
  );
}
