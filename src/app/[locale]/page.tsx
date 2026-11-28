import { useTranslations } from "next-intl";
import { MotifField } from "@/components/graphics/motif-field";
import { Portrait } from "@/components/home/portrait";
import { Note, Project } from "@/components/home/project";
import { SectionTones } from "@/components/home/section-tones";
import { Step } from "@/components/home/step";
import { type StepRow, StepsIndex } from "@/components/home/steps-index";
import { StepsRail } from "@/components/home/steps-rail";
import { Link } from "@/i18n/navigation";

const LINKEDIN_URL = "https://www.linkedin.com/in/aurelienravier";
// TODO: GitHub handle and the email alias on the site's domain are not set yet.
const GITHUB_URL = "https://github.com/";

const STEP_KEYS = ["understand", "design", "build", "verify"] as const;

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
  const nameLines = t.raw("hero.nameLines") as string[];
  const careerItems = t.raw("career.items") as CareerItem[];
  const email = t("contact.email");
  const placeholder = t("steps.placeholder");
  const stepRows: StepRow[] = STEP_KEYS.map((key) => ({
    id: key,
    label: t(`steps.${key}.label`),
    project: t(`steps.${key}.project`),
    meta: t(`steps.${key}.meta`),
  }));

  return (
    <>
      <a className="skip-link" href="#content">
        {t("skipLink")}
      </a>

      <header className="hero shell" data-section-tone="1">
        <div className="hero-top">
          <p className="label">
            {t("hero.role")} · {t("hero.location")}
          </p>
          <ul className="hero-links label">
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
        </div>
        <h1 className="hero-name">
          <span className="sr-only">{t("hero.name")}</span>
          {nameLines.map((line, index) => (
            <span
              key={line}
              className="hero-name-line"
              aria-hidden="true"
              style={{ "--i": index } as React.CSSProperties}
            >
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <Portrait alt={t("hero.portraitAlt")} />
        <p className="hero-tagline">{t("hero.tagline")}</p>
      </header>

      <main id="content">
        <SectionTones />
        <section
          aria-labelledby="steps-title"
          className="steps shell"
          data-section-tone="1"
        >
          <header className="section-intro reveal">
            <h2 id="steps-title" className="section-title">
              {t("steps.title")}
            </h2>
            <p className="lede">{t("steps.intro")}</p>
          </header>

          <StepsIndex
            rows={stepRows}
            label={t("steps.navLabel")}
            placeholder={placeholder}
          />

          <div className="steps-layout">
            <StepsRail items={stepRows} label={t("steps.navLabel")} />
            <div className="steps-list">
              <Step id="understand" label={t("steps.understand.label")}>
                <Project
                  title={t("steps.understand.project")}
                  meta={t("steps.understand.meta")}
                  placeholder={placeholder}
                  notes={
                    <>
                      <Note label={t("steps.alsoLabel")}>
                        {t("steps.understand.also")}
                      </Note>
                      <Note label={t("steps.creditLabel")}>
                        {t("steps.understand.credit")}
                      </Note>
                    </>
                  }
                >
                  <p>{t("steps.understand.body")}</p>
                </Project>
              </Step>

              <Step id="design" label={t("steps.design.label")}>
                <Project
                  title={t("steps.design.project")}
                  meta={t("steps.design.meta")}
                  placeholder={placeholder}
                  notes={
                    <Note label={t("steps.alsoLabel")}>
                      {t("steps.design.also")}
                    </Note>
                  }
                >
                  <p>{t("steps.design.body")}</p>
                  <figure className="quote">
                    <blockquote>
                      <p>{t("steps.design.quote")}</p>
                    </blockquote>
                    <figcaption className="label">
                      {t("steps.design.quoteSource")}
                    </figcaption>
                  </figure>
                  <p className="project-links">
                    <Link href="/cockpit-medical">
                      {t("steps.caseStudyLabel")}
                    </Link>
                  </p>
                </Project>
                <div className="shorts">
                  <Project
                    size="short"
                    title={t("steps.design.short.project")}
                    meta={t("steps.design.short.meta")}
                  >
                    <p>{t("steps.design.short.body")}</p>
                  </Project>
                </div>
              </Step>

              <Step id="build" label={t("steps.build.label")}>
                <Project
                  title={t("steps.build.project")}
                  meta={t("steps.build.meta")}
                  placeholder={placeholder}
                  notes={
                    <Note label={t("steps.creditLabel")}>
                      {t("steps.build.credit")}
                    </Note>
                  }
                >
                  <p>{t("steps.build.body")}</p>
                  <p className="project-links">
                    <a href="https://store.ligier.fr/">
                      {t("steps.build.linkLabel")}
                    </a>
                  </p>
                </Project>
                <div className="shorts">
                  <Project
                    size="short"
                    title={t("steps.build.short.villa.project")}
                    meta={t("steps.build.short.villa.meta")}
                  >
                    <p>{t("steps.build.short.villa.body")}</p>
                    <Note label={t("steps.alsoLabel")}>
                      {t("steps.build.short.villa.also")}
                    </Note>
                  </Project>
                  <Project
                    size="short"
                    title={t("steps.build.short.centreSud.project")}
                    meta={t("steps.build.short.centreSud.meta")}
                  >
                    <p>{t("steps.build.short.centreSud.body")}</p>
                  </Project>
                </div>
              </Step>

              <Step id="verify" label={t("steps.verify.label")}>
                <Project
                  title={t("steps.verify.project")}
                  meta={t("steps.verify.meta")}
                  placeholder={placeholder}
                  notes={
                    <>
                      <Note label={t("steps.alsoLabel")}>
                        {t("steps.verify.also")}
                      </Note>
                      <Note label={t("steps.creditLabel")}>
                        {t("steps.verify.credit")}
                      </Note>
                    </>
                  }
                >
                  <p>{t("steps.verify.body")}</p>
                  <p className="project-links">
                    <Link href="/archie">{t("steps.caseStudyLabel")}</Link>
                    <a href="https://archie.parisladefense.com/accessibilite">
                      {t("steps.verify.linkLabel")}
                    </a>
                  </p>
                </Project>
              </Step>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="ludotheque-title"
          className="ludotheque"
          data-section-tone="2"
        >
          <div className="shell ludotheque-inner">
            <h2 id="ludotheque-title" className="section-title reveal">
              {t("ludotheque.title")}
            </h2>
            <Project
              title={t("ludotheque.project")}
              meta={t("ludotheque.meta")}
              placeholder={placeholder}
            >
              <p>{t("ludotheque.body")}</p>
              <p className="result">{t("ludotheque.result")}</p>
            </Project>
          </div>
        </section>

        <section
          aria-labelledby="how-made-title"
          className="how-made shell"
          data-section-tone="3"
        >
          <h2 id="how-made-title" className="section-title reveal">
            {t("howMade.title")}
          </h2>
          <div className="how-made-text reveal">
            <p className="lede">{t("howMade.body")}</p>
            <p className="project-links">
              <Link href="/fabrication">{t("howMade.linkLabel")}</Link>
            </p>
          </div>
        </section>

        <div className="facts shell" data-section-tone="1">
          <section aria-labelledby="skills-title" className="reveal">
            <h2 id="skills-title" className="facts-title label">
              {t("skills.title")}
            </h2>
            <dl className="skills">
              {SKILL_KEYS.map((key) => (
                <div key={key}>
                  <dt>{t(`skills.${key}.label`)}</dt>
                  <dd>{t(`skills.${key}.body`)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="career-title" className="reveal">
            <h2 id="career-title" className="facts-title label">
              {t("career.title")}
            </h2>
            <ul className="career">
              {careerItems.map((item) => (
                <li key={item.body}>
                  <span className="label">{item.years}</span>
                  <span>{item.body}</span>
                </li>
              ))}
            </ul>
            <p className="note">{t("career.cv")}</p>
          </section>
        </div>

        <section
          aria-labelledby="contact-title"
          className="contact shell"
          data-section-tone="2"
        >
          <MotifField className="contact-motif" seed={4} />
          <h2 id="contact-title" className="section-title reveal">
            {t("contact.title")}
          </h2>
          <p className="lede reveal">{t("contact.body")}</p>
          <p className="contact-links reveal">
            <a className="contact-email" href={`mailto:${email}`}>
              {email}
            </a>
            <a className="label" href={LINKEDIN_URL}>
              {t("links.linkedin")}
            </a>
          </p>
        </section>
      </main>
    </>
  );
}
