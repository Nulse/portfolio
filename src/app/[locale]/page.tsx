import { useTranslations } from "next-intl";
import { Note, Project } from "@/components/home/project";
import { Step } from "@/components/home/step";
import { Link } from "@/i18n/navigation";

const LINKEDIN_URL = "https://www.linkedin.com/in/aurelienravier";
// TODO: GitHub handle and the email alias on the site's domain are not set yet.
const GITHUB_URL = "https://github.com/";

const SKILL_KEYS = [
  "interface",
  "frameworks",
  "quality",
  "design",
  "tools",
] as const;

type CareerItem = { years: string; body: string };

export default function HomePage() {
  const t = useTranslations("Home");
  const careerItems = t.raw("career.items") as CareerItem[];
  const email = t("contact.email");

  return (
    <main className="mx-auto max-w-3xl space-y-24 px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold">{t("hero.name")}</h1>
        <p className="text-lg">{t("hero.role")}</p>
        <p className="max-w-2xl text-2xl">{t("hero.tagline")}</p>
        <p className="opacity-70">{t("hero.location")}</p>
        <ul className="flex gap-4">
          <li>
            <a href={LINKEDIN_URL}>{t("links.linkedin")}</a>
          </li>
          <li>
            <a href={GITHUB_URL}>{t("links.github")}</a>
          </li>
          <li>
            <a href={`mailto:${email}`}>{t("links.email")}</a>
          </li>
        </ul>
      </header>

      <section aria-labelledby="steps-title" className="space-y-16">
        <header className="space-y-2">
          <h2 id="steps-title" className="text-3xl font-semibold">
            {t("steps.title")}
          </h2>
          <p>{t("steps.intro")}</p>
        </header>

        <Step index={1} label={t("steps.understand.label")}>
          <Project
            title={t("steps.understand.project")}
            meta={t("steps.understand.meta")}
          >
            <p>{t("steps.understand.body")}</p>
            <Note label={t("steps.alsoLabel")}>
              {t("steps.understand.also")}
            </Note>
            <Note label={t("steps.creditLabel")}>
              {t("steps.understand.credit")}
            </Note>
          </Project>
        </Step>

        <Step index={2} label={t("steps.design.label")}>
          <Project
            title={t("steps.design.project")}
            meta={t("steps.design.meta")}
          >
            <p>{t("steps.design.body")}</p>
            <Note label={t("steps.alsoLabel")}>{t("steps.design.also")}</Note>
            <Link href="/cockpit-medical">{t("steps.caseStudyLabel")}</Link>
          </Project>
          <Project
            headingLevel="h4"
            title={t("steps.design.short.project")}
            meta={t("steps.design.short.meta")}
          >
            <p>{t("steps.design.short.body")}</p>
          </Project>
        </Step>

        <Step index={3} label={t("steps.build.label")}>
          <Project
            title={t("steps.build.project")}
            meta={t("steps.build.meta")}
          >
            <p>{t("steps.build.body")}</p>
            <Note label={t("steps.alsoLabel")}>{t("steps.build.also")}</Note>
            <Note label={t("steps.creditLabel")}>
              {t("steps.build.credit")}
            </Note>
            <a href="https://store.ligier.fr/">{t("steps.build.linkLabel")}</a>
          </Project>
          <Project
            headingLevel="h4"
            title={t("steps.build.short.villa.project")}
            meta={t("steps.build.short.villa.meta")}
          >
            <p>{t("steps.build.short.villa.body")}</p>
            <Note label={t("steps.alsoLabel")}>
              {t("steps.build.short.villa.also")}
            </Note>
          </Project>
          <Project
            headingLevel="h4"
            title={t("steps.build.short.centreSud.project")}
            meta={t("steps.build.short.centreSud.meta")}
          >
            <p>{t("steps.build.short.centreSud.body")}</p>
          </Project>
        </Step>

        <Step index={4} label={t("steps.verify.label")}>
          <Project
            title={t("steps.verify.project")}
            meta={t("steps.verify.meta")}
          >
            <p>{t("steps.verify.body")}</p>
            <Note label={t("steps.alsoLabel")}>{t("steps.verify.also")}</Note>
            <Note label={t("steps.creditLabel")}>
              {t("steps.verify.credit")}
            </Note>
            <p className="flex flex-wrap gap-4">
              <Link href="/archie">{t("steps.caseStudyLabel")}</Link>
              <a href="https://archie.parisladefense.com/accessibilite">
                {t("steps.verify.linkLabel")}
              </a>
            </p>
          </Project>
        </Step>
      </section>

      <section aria-labelledby="ludotheque-title" className="space-y-4">
        <h2 id="ludotheque-title" className="text-3xl font-semibold">
          {t("ludotheque.title")}
        </h2>
        <Project title={t("ludotheque.project")} meta={t("ludotheque.meta")}>
          <p>{t("ludotheque.body")}</p>
          <p className="font-medium">{t("ludotheque.result")}</p>
        </Project>
      </section>

      <section aria-labelledby="how-made-title" className="space-y-3">
        <h2 id="how-made-title" className="text-3xl font-semibold">
          {t("howMade.title")}
        </h2>
        <p>{t("howMade.body")}</p>
        <Link href="/fabrication">{t("howMade.linkLabel")}</Link>
      </section>

      <section aria-labelledby="skills-title" className="space-y-4">
        <h2 id="skills-title" className="text-3xl font-semibold">
          {t("skills.title")}
        </h2>
        <dl className="space-y-3">
          {SKILL_KEYS.map((key) => (
            <div key={key}>
              <dt className="font-medium">{t(`skills.${key}.label`)}</dt>
              <dd>{t(`skills.${key}.body`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="career-title" className="space-y-4">
        <h2 id="career-title" className="text-3xl font-semibold">
          {t("career.title")}
        </h2>
        <ul className="space-y-2">
          {careerItems.map((item) => (
            <li key={item.body}>
              <span className="tabular-nums opacity-70">{item.years}</span>{" "}
              {item.body}
            </li>
          ))}
        </ul>
        <p>{t("career.cv")}</p>
      </section>

      <section aria-labelledby="contact-title" className="space-y-3">
        <h2 id="contact-title" className="text-3xl font-semibold">
          {t("contact.title")}
        </h2>
        <p>{t("contact.body")}</p>
        <p className="flex gap-4">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={LINKEDIN_URL}>{t("links.linkedin")}</a>
        </p>
      </section>
    </main>
  );
}
