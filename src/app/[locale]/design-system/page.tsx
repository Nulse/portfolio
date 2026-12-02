import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { useMessages, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Contrasts } from "@/components/design-system/contrasts";
import { MotionScale } from "@/components/design-system/motion-scale";
import { SpacingScale } from "@/components/design-system/spacing-scale";
import { Specimen } from "@/components/design-system/specimen";
import { Swatches } from "@/components/design-system/swatches";
import { TypeScale } from "@/components/design-system/type-scale";
import { ArchieBento } from "@/components/home/archie-bento";
import { StudyPage } from "@/components/study/study-page";
import { StudySection } from "@/components/study/study-section";
import { ActionLink } from "@/components/ui/action-link";
import { Callout, Quote } from "@/components/ui/callout";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import {
  DetailList,
  type DetailRow,
  TextList,
  TextRow,
} from "@/components/ui/rows";
import { LinkGroup, TextLink } from "@/components/ui/text-link";
import { Tooltip } from "@/components/ui/tooltip";
import { pageMetadata } from "@/lib/metadata";
import { PAGES } from "@/lib/pages";
import { LINKS } from "@/lib/site";
import { readTokens } from "@/lib/tokens";

// Read when the page is built.
const theme = readFileSync(join(process.cwd(), "src/styles/theme.css"), "utf8");
const colors = readTokens(theme, "color").filter(({ name }) => name !== "page");
const sizes = readTokens(theme, "text");
const spacings = readTokens(theme, "spacing");
const curves = readTokens(theme, "ease");
const durations = readTokens(theme, "duration");

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("DesignSystem");
  return pageMetadata(PAGES.designSystem, {
    title: t("title"),
    description: t("lede"),
  });
}

export default function DesignSystemPage() {
  const t = useTranslations("DesignSystem");
  const example = useTranslations("DesignSystem.examples");
  const { uses } = useMessages().DesignSystem.colors;

  return (
    <StudyPage
      page="designSystem"
      header={{ title: t("title"), lede: t("lede") }}
    >
      <StudySection
        id="colors"
        title={t("colors.title")}
        intro={t("colors.body")}
      >
        <Swatches colors={colors} uses={uses} />
        <Contrasts colors={colors} />
      </StudySection>

      <StudySection id="type" title={t("type.title")} intro={t("type.body")}>
        <TypeScale
          sizes={sizes}
          labels={{ titles: t("type.titles"), text: t("type.text") }}
          specimens={{
            title: t("type.specimenTitle"),
            text: t("type.specimenText"),
          }}
        />
      </StudySection>

      <StudySection
        id="spacing"
        title={t("spacing.title")}
        intro={t("spacing.body")}
      >
        <SpacingScale spacings={spacings} />
      </StudySection>

      <StudySection
        id="components"
        title={t("components.title")}
        intro={t("components.body")}
      >
        <ul className="grid gap-fluid-md">
          <Specimen
            name="Heading"
            rule={t("components.heading")}
            code={`<Heading as="h2" size="section">…</Heading>\n<Heading as="h2" size="title">…</Heading>\n<Heading as="h3" size="item">…</Heading>`}
          >
            <div className="grid gap-4">
              <Heading as="p" size="section">
                {example("section")}
              </Heading>
              <Heading as="p" size="title">
                {example("title")}
              </Heading>
              <Heading as="p" size="item">
                {example("item")}
              </Heading>
            </div>
          </Specimen>
          <Specimen
            name="Label"
            rule={t("components.label")}
            code={`<Label>…</Label>\n<Label tone="muted">…</Label>`}
          >
            <p className="flex flex-wrap gap-6">
              <Label>{example("label")}</Label>
              <Label tone="muted">{example("label")}</Label>
            </p>
          </Specimen>
          <Specimen
            name="Lede"
            rule={t("components.lede")}
            code={`<Lede>…</Lede>\n<Lede size="md">…</Lede>`}
          >
            <Lede>{example("lede")}</Lede>
          </Specimen>
          <Specimen
            name="TextLink, LinkGroup"
            rule={t("components.textLink")}
            code={`<TextLink href="/agents">…</TextLink>\n<TextLink href={LINKS.archie}>…</TextLink>`}
          >
            <LinkGroup>
              <TextLink href={PAGES.agents.path}>
                {example("internal")}
              </TextLink>
              <TextLink href={LINKS.archieStatement}>
                {example("external")}
              </TextLink>
            </LinkGroup>
          </Specimen>
          <Specimen
            name="Tooltip"
            rule={t("components.tooltip")}
            code={`<a href="…">\n  … <Tooltip>…</Tooltip>\n</a>`}
          >
            <a className="link" href="#components">
              {example("internal")} <Tooltip>{example("tooltip")}</Tooltip>
            </a>
          </Specimen>
          <Specimen
            name="ActionLink, ActionMark"
            rule={t("components.actionLink")}
            code={`<ActionLink href="…" direction="down">…</ActionLink>\n<ActionLink href="…" direction="left">…</ActionLink>`}
          >
            <p className="flex flex-wrap gap-x-14 gap-y-4">
              <ActionLink href="#components">{example("action")}</ActionLink>
              <ActionLink href="#components" direction="down">
                {example("action")}
              </ActionLink>
            </p>
          </Specimen>
          <Specimen
            name="Callout, Quote"
            rule={t("components.callout")}
            code={`<Callout>…</Callout>\n<Quote source="…">…</Quote>\n<Quote size="lg" source="…">…</Quote>`}
          >
            <Callout>{example("callout")}</Callout>
            <Quote source={example("source")}>{example("quote")}</Quote>
            {/* Room above for its decorative mark, which runs past its top. */}
            <div className="w-full pt-fluid-lg">
              <Quote size="lg" source={example("source")}>
                {example("quoteLong")}
              </Quote>
            </div>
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
                    label: example("label"),
                    lead: example("lead"),
                    detail: example("detail"),
                  },
                ]}
              />
            </div>
            <div className="w-full">
              <TextList>
                <TextRow label={example("label")}>{example("row")}</TextRow>
              </TextList>
            </div>
          </Specimen>
        </ul>
      </StudySection>

      <StudySection
        id="motion"
        title={t("motion.title")}
        intro={t("motion.body")}
      >
        <MotionScale
          curves={curves}
          durations={durations}
          labels={{
            curves: t("motion.curves"),
            durations: t("motion.durations"),
          }}
        />
        <DetailList rows={t.raw("motion.items") as DetailRow[]} />
      </StudySection>
    </StudyPage>
  );
}
