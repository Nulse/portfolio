import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Link } from "@/i18n/navigation";
import directions from "../../../../public/study/directions.webp";
import message from "../../../../public/study/message.webp";
import settings from "../../../../public/study/settings.webp";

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
  return { title: t("title"), description: t("description") };
}

export default function AgentsPage() {
  const t = useTranslations("Study");

  return (
    <SiteChrome>
      <article className="study shell" data-section-tone="1">
        <header className="study-header">
          <h1 className="section-title">{t("agents.title")}</h1>
          <p className="lede">{t("agents.lede")}</p>
        </header>

        <section aria-labelledby="roles" className="study-section">
          <h2 id="roles" className="facts-title">
            {t("agents.roles.title")}
          </h2>
          <Rows rows={t.raw("agents.roles.items") as Row[]} />
        </section>

        <section aria-labelledby="rounds" className="study-section">
          <h2 id="rounds" className="facts-title">
            {t("agents.rounds.title")}
          </h2>
          <ol className="rounds">
            {(t.raw("agents.rounds.items") as Round[]).map((round) => (
              <li key={round.title} className="facts-row">
                <p className="label">{round.label}</p>
                <div className="round-text">
                  <h3 className="skill-lead">{round.title}</h3>
                  <p>{round.body}</p>
                </div>
                {round.image && (
                  <Image
                    className="round-image"
                    src={IMAGES[round.image]}
                    alt={round.alt ?? ""}
                    sizes="(min-width: 56rem) 70vw, 92vw"
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="misses" className="study-section">
          <h2 id="misses" className="facts-title">
            {t("agents.misses.title")}
          </h2>
          <ul className="career">
            {(t.raw("agents.misses.items") as Miss[]).map((miss) => (
              <li key={miss.body} className="facts-row">
                <span className="label">{miss.label}</span>
                <span className="career-body">{miss.body}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="reviewers" className="study-section">
          <h2 id="reviewers" className="facts-title">
            {t("agents.reviewers.title")}
          </h2>
          <div className="facts-row">
            <p className="career-body">{t("agents.reviewers.body")}</p>
          </div>
          <Rows rows={t.raw("agents.reviewers.items") as Row[]} />
        </section>

        <section aria-labelledby="limits" className="study-section">
          <h2 id="limits" className="facts-title">
            {t("agents.limits.title")}
          </h2>
          <div className="limits">
            <List
              title={t("agents.limits.helpsTitle")}
              items={t.raw("agents.limits.helps") as string[]}
            />
            <List
              title={t("agents.limits.failsTitle")}
              items={t.raw("agents.limits.fails") as string[]}
            />
          </div>
        </section>

        <p className="project-links">
          <Link href="/">{t("back")}</Link>
        </p>
      </article>
    </SiteChrome>
  );
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="skills">
      {rows.map((row) => (
        <div key={row.label} className="facts-row">
          <dt className="label">{row.label}</dt>
          <dd className="skill-lead">{row.lead}</dd>
          <dd className="skill-detail">{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="limits-column">
      <h3 className="skill-lead">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
