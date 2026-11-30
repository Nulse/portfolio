import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import directions from "@/assets/study/directions.webp";
import message from "@/assets/study/message.webp";
import settings from "@/assets/study/settings.webp";
import { SiteChrome } from "@/components/layout/site-chrome";
import { StudySection } from "@/components/study/study-section";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { DetailList, TextList, TextRow } from "@/components/ui/rows";
import { LinkGroup, TextLink } from "@/components/ui/text-link";

type Row = { label: string; lead: string; detail: string };
type Round = {
  label: string;
  title: string;
  body: string;
  image?: string;
  alt?: string;
};
type Miss = { label: string; body: string };

const IMAGES: Record<string, StaticImageData> = {
  directions,
  settings,
  message,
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
      {round.image && (
        <Image
          className="col-span-full mt-fluid-sm h-auto w-full lg:col-start-4"
          src={IMAGES[round.image]}
          alt={round.alt ?? ""}
          sizes="(min-width: 56rem) 70vw, 92vw"
        />
      )}
    </li>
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
