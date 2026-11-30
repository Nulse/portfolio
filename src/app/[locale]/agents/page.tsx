import { cx } from "class-variance-authority";
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { type Locale, useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import directionsEn from "@/assets/study/directions-en.webp";
import directionsFr from "@/assets/study/directions-fr.webp";
import messageEn from "@/assets/study/message-en.webp";
import messageFr from "@/assets/study/message-fr.webp";
import reliefAfter from "@/assets/study/relief-after.webp";
import reliefBefore from "@/assets/study/relief-before.webp";
import reliefPanelEn from "@/assets/study/relief-panel-en.webp";
import reliefPanelFr from "@/assets/study/relief-panel-fr.webp";
import variantsEn from "@/assets/study/variants-en.webp";
import variantsFr from "@/assets/study/variants-fr.webp";
import { SiteChrome } from "@/components/layout/site-chrome";
import { StudySection } from "@/components/study/study-section";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { DetailList, TextList, TextRow } from "@/components/ui/rows";
import { LinkGroup, TextLink } from "@/components/ui/text-link";

type Row = { label: string; lead: string; detail: string };
type Figure = { image: string; alt: string; caption?: string };
type Round = {
  label: string;
  title: string;
  body: string;
  figures?: Figure[];
};
type Miss = { label: string; body: string };

const IMAGES: Record<string, Record<Locale, StaticImageData>> = {
  directions: { fr: directionsFr, en: directionsEn },
  variants: { fr: variantsFr, en: variantsEn },
  message: { fr: messageFr, en: messageEn },
  "relief-panel": { fr: reliefPanelFr, en: reliefPanelEn },
  "relief-before": { fr: reliefBefore, en: reliefBefore },
  "relief-after": { fr: reliefAfter, en: reliefAfter },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Study.agents");
  const home = await getTranslations("Home");
  return {
    title: `${t("title")} · ${home("hero.name")}`,
    description: t("description"),
  };
}

export default function AgentsPage() {
  const t = useTranslations("Study");
  const rounds = t.raw("agents.rounds.items") as Round[];
  const misses = t.raw("agents.misses.items") as Miss[];

  return (
    <SiteChrome path="/agents">
      <article
        className="shell grid gap-fluid-xl pt-page pb-section"
        data-section-tone="1"
      >
        <header className="grid gap-fluid-md">
          <Heading as="h1" size="section" className="max-w-[12ch]">
            {t("agents.title")}
          </Heading>
          <Lede>{t("agents.lede")}</Lede>
        </header>

        <StudySection id="roles" title={t("agents.roles.title")}>
          <DetailList rows={t.raw("agents.roles.items") as Row[]} />
        </StudySection>

        <StudySection id="rounds" title={t("agents.rounds.title")}>
          <ol className="grid gap-fluid-md">
            {rounds.map((round) => (
              <RoundRow key={round.title} round={round} />
            ))}
          </ol>
          <div className="page-grid">
            <p className="col-span-full text-sm text-muted lg:col-start-4">
              {t("agents.rounds.note")}
            </p>
          </div>
        </StudySection>

        <StudySection id="misses" title={t("agents.misses.title")}>
          <TextList>
            {misses.map(({ label, body }) => (
              <TextRow key={body} label={label}>
                {body}
              </TextRow>
            ))}
          </TextList>
        </StudySection>

        <StudySection id="reviewers" title={t("agents.reviewers.title")}>
          <TextRow>{t("agents.reviewers.body")}</TextRow>
          <DetailList rows={t.raw("agents.reviewers.items") as Row[]} />
        </StudySection>

        <StudySection id="limits" title={t("agents.limits.title")}>
          <div className="grid gap-x-gutter gap-y-12 lg:grid-cols-2">
            <List
              title={t("agents.limits.helpsTitle")}
              items={t.raw("agents.limits.helps") as string[]}
            />
            <List
              title={t("agents.limits.failsTitle")}
              items={t.raw("agents.limits.fails") as string[]}
            />
          </div>
        </StudySection>

        <LinkGroup>
          <TextLink href="/">{t("back")}</TextLink>
          <TextLink href="/design-system">{t("designSystem")}</TextLink>
        </LinkGroup>
      </article>
    </SiteChrome>
  );
}

function RoundRow({ round }: { round: Round }) {
  return (
    <li className="page-grid items-start gap-y-2">
      <Label
        as="p"
        tone="muted"
        className="trim-caps col-span-full lg:col-span-3"
      >
        {round.label}
      </Label>
      <div className="col-span-full grid gap-4 lg:col-start-4 lg:col-end-10">
        <Heading as="h3" size="item" className="trim-caps">
          {round.title}
        </Heading>
        <p>{round.body}</p>
      </div>
      {round.figures && <Figures figures={round.figures} />}
    </li>
  );
}

// One wide screenshot, or a panel followed by its before and after.
function Figures({ figures }: { figures: Figure[] }) {
  const locale = useLocale();
  const isWide = figures.length === 1;

  return (
    <div
      className={cx(
        "col-span-full mt-fluid-sm grid gap-x-gutter gap-y-9 lg:col-start-4",
        !isWide && "grid-cols-2 lg:grid-cols-3",
      )}
    >
      {figures.map(({ image, alt, caption }) => (
        <figure
          key={image}
          className="grid content-start gap-4 max-lg:first:col-span-full"
        >
          <Image
            className="h-auto w-full"
            src={IMAGES[image][locale]}
            alt={alt}
            sizes={
              isWide
                ? "(min-width: 56rem) 70vw, 92vw"
                : "(min-width: 56rem) 24vw, 92vw"
            }
          />
          {caption && (
            <Label as="figcaption" tone="muted">
              {caption}
            </Label>
          )}
        </figure>
      ))}
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="grid content-start gap-6">
      <Heading as="h3" size="item">
        {title}
      </Heading>
      <ul className="grid max-w-[46ch] gap-4">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
