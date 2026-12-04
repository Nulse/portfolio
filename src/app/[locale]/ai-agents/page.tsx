import type { Metadata } from "next";
import { type Locale, useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import reliefAfter from "@/assets/study/relief-after.webp";
import reliefBefore from "@/assets/study/relief-before.webp";
import reliefPanelEn from "@/assets/study/relief-panel-en.webp";
import reliefPanelFr from "@/assets/study/relief-panel-fr.webp";
import variantsEn from "@/assets/study/variants-en.webp";
import variantsFr from "@/assets/study/variants-fr.webp";
import { LargeBreak } from "@/components/large-break";
import type { Media } from "@/components/media/types";
import { type Guardrail, Guardrails } from "@/components/study/guardrails";
import { type Round, Rounds } from "@/components/study/rounds";
import type { Fact } from "@/components/study/study-header";
import { StudyPage } from "@/components/study/study-page";
import { StudySection } from "@/components/study/study-section";
import { Heading } from "@/components/ui/heading";
import {
  DetailList,
  type DetailRow,
  TextList,
  TextRow,
} from "@/components/ui/rows";
import { pageMetadata } from "@/lib/metadata";
import { PAGES } from "@/lib/pages";
import { LINKS } from "@/lib/site";

type Miss = { label: string; body: string };

const IMAGES: Record<Locale, Record<string, Media>> = {
  fr: {
    variants: variantsFr,
    "relief-panel": reliefPanelFr,
    "relief-before": reliefBefore,
    "relief-after": reliefAfter,
  },
  en: {
    variants: variantsEn,
    "relief-panel": reliefPanelEn,
    "relief-before": reliefBefore,
    "relief-after": reliefAfter,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Study.agents");
  return pageMetadata(PAGES.agents, {
    title: t("metaTitle"),
    description: t("description"),
  });
}

export default function AgentsPage() {
  const t = useTranslations("Study");
  const images = IMAGES[useLocale()];
  const rounds = t.raw("agents.method.items") as Round[];
  const misses = t.raw("agents.reviewers.misses") as Miss[];

  return (
    <StudyPage
      page="agents"
      header={{
        title: t("agents.title"),
        lede: t.rich("agents.lede", { line: LargeBreak }),
        summary: t("agents.summary"),
        date: t("agents.date"),
        facts: t.raw("agents.facts") as Fact[],
        links: {
          label: t("links"),
          items: [
            { href: LINKS.github, label: t("agents.code") },
            { href: PAGES.designSystem.path, label: t("designSystem") },
          ],
        },
      }}
    >
      <StudySection id="roles" title={t("agents.roles.title")}>
        <DetailList rows={t.raw("agents.roles.items") as DetailRow[]} />
      </StudySection>

      <StudySection
        id="system"
        title={t("agents.system.title")}
        intro={t("agents.system.body")}
      >
        <Guardrails
          label={t("agents.system.guardLabel")}
          rules={t.raw("agents.system.items") as Guardrail[]}
        />
      </StudySection>

      <StudySection id="method" title={t("agents.method.title")}>
        <Rounds rounds={rounds} images={images} />
      </StudySection>

      <StudySection
        id="reviewers"
        title={t("agents.reviewers.title")}
        intro={t("agents.reviewers.body")}
      >
        <DetailList rows={t.raw("agents.reviewers.items") as DetailRow[]} />
        <Heading as="h3" size="item" className="mt-fluid-sm">
          {t("agents.reviewers.missesTitle")}
        </Heading>
        <TextList>
          {misses.map(({ label, body }) => (
            <TextRow key={body} label={label}>
              {body}
            </TextRow>
          ))}
        </TextList>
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

      <StudySection
        id="back"
        title={t("agents.back.title")}
        intro={t("agents.back.body")}
      >
        <DetailList rows={t.raw("agents.back.items") as DetailRow[]} />
      </StudySection>

      <StudySection
        id="team"
        title={t("agents.team.title")}
        intro={t("agents.team.body")}
      />
    </StudyPage>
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
