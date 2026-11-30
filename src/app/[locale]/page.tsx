import { useTranslations } from "next-intl";
import { MotifField } from "@/components/graphics/motif-field";
import {
  type OtherProject,
  OtherProjects,
} from "@/components/home/other-projects";
import { Portrait } from "@/components/home/portrait";
import { Note, Project } from "@/components/home/project";
import { SectionTones } from "@/components/home/section-tones";
import { SiteHeader } from "@/components/home/site-header";
import { Step } from "@/components/home/step";
import { StepsRail } from "@/components/home/steps-rail";
import { ActionLink } from "@/components/ui/action-link";
import { ExternalLink } from "@/components/ui/external-link";
import { Link } from "@/i18n/navigation";

const LINKEDIN_URL = "https://www.linkedin.com/in/aurelienravier";
const BEHANCE_URL = "https://www.behance.net/Nulse";

const STEP_KEYS = ["understand", "design", "build", "verify"] as const;

const SKILL_KEYS = [
  "design",
  "interface",
  "frameworks",
  "agents",
  "quality",
] as const;

// Each project with the steps it covers.
const OTHER_PROJECTS = [
  { key: "villa", steps: ["design", "build"] },
  { key: "lusset", steps: ["design", "build"] },
  { key: "centreSud", steps: ["build"] },
] as const;

type CareerItem = { years: string; body: string };

export default function HomePage() {
  const t = useTranslations("Home");
  const careerItems = t.raw("career.items") as CareerItem[];
  const email = t("contact.email");
  const cvHref = `mailto:${email}?subject=${encodeURIComponent(t("career.cvSubject"))}`;
  const placeholder = t("steps.placeholder");
  const navItems = [
    { id: "projects", label: t("nav.projects") },
    { id: "agents", label: t("nav.agents") },
    { id: "skills", label: t("nav.skills") },
    { id: "contact", label: t("nav.contact") },
  ];
  const railItems = STEP_KEYS.map((key) => ({
    id: key,
    label: t(`steps.${key}.label`),
  }));
  const otherProjects: OtherProject[] = OTHER_PROJECTS.map(
    ({ key, steps }) => ({
      id: key,
      label: steps.map((step) => t(`steps.${step}.label`)).join(" · "),
      project: t(`others.${key}.project`),
      meta: t(`others.${key}.meta`),
      body: t(`others.${key}.body`),
    }),
  );

  return (
    <>
      <a className="skip-link" href="#content">
        {t("skipLink")}
      </a>

      <SiteHeader
        name={t("hero.name")}
        items={navItems}
        label={t("nav.label")}
      />

      <main id="content">
        <SectionTones />
        <section
          id="top"
          aria-labelledby="hero-title"
          className="hero shell"
          data-section-tone="1"
        >
          <div className="hero-text">
            <h1 id="hero-title" className="label hero-role">
              <span className="sr-only">{t("hero.name")}, </span>
              {t("hero.role")} <span className="role-separator">·</span>{" "}
              {t("hero.roleFront")}
            </h1>
            <p className="hero-tagline">
              <span className="tagline-lead">{t("hero.taglineLead")}</span>{" "}
              <span className="tagline-tail">{t("hero.taglineTail")}</span>
            </p>
            <p className="hero-actions">
              <ActionLink href="#projects" direction="down">
                {t("hero.ctaProjects")}
              </ActionLink>
              <a href="#contact">{t("hero.ctaContact")}</a>
            </p>
          </div>
          <Portrait alt={t("hero.portraitAlt")} />
        </section>

        <section
          id="projects"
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

          <div className="steps-layout">
            <StepsRail items={railItems} label={t("steps.navLabel")} />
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
                    <ExternalLink href="https://store.ligier.fr/">
                      {t("steps.build.linkLabel")}
                    </ExternalLink>
                  </p>
                </Project>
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
                    <ExternalLink href="https://archie.parisladefense.com/accessibilite">
                      {t("steps.verify.linkLabel")}
                    </ExternalLink>
                  </p>
                </Project>
              </Step>
            </div>
          </div>
        </section>

        <section
          id="agents"
          aria-labelledby="agents-title"
          className="agents shell"
          data-section-tone="3"
        >
          <div className="agents-intro">
            <h2 id="agents-title" className="section-title reveal">
              {t("agents.title")}
            </h2>
            <div className="agents-text reveal">
              <p className="lede">{t("agents.body")}</p>
              <p className="project-links">
                <Link href="/fabrication">{t("agents.linkLabel")}</Link>
              </p>
            </div>
          </div>
          <Project
            title={t("ludotheque.project")}
            meta={t("ludotheque.meta")}
            placeholder={placeholder}
          >
            <p>{t("ludotheque.body")}</p>
            <p className="result">{t("ludotheque.result")}</p>
          </Project>
        </section>

        <section
          id="others"
          aria-labelledby="others-title"
          className="others shell"
          data-section-tone="2"
        >
          <h2 id="others-title" className="section-title reveal">
            {t("others.title")}
          </h2>
          <OtherProjects projects={otherProjects} placeholder={placeholder} />
        </section>

        <section
          id="skills"
          aria-labelledby="skills-title"
          className="facts shell"
          data-section-tone="1"
        >
          <h2 id="skills-title" className="facts-title reveal">
            {t("skills.title")}
          </h2>
          <dl className="skills">
            {SKILL_KEYS.map((key) => (
              <div key={key} className="facts-row reveal">
                <dt className="label">{t(`skills.${key}.label`)}</dt>
                <dd className="skill-lead">{t(`skills.${key}.lead`)}</dd>
                <dd className="skill-detail">{t(`skills.${key}.detail`)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="career-title"
          className="facts shell"
          data-section-tone="1"
        >
          <h2 id="career-title" className="facts-title reveal">
            {t("career.title")}
          </h2>
          <ul className="career">
            {careerItems.map((item) => (
              <li key={item.body} className="facts-row reveal">
                <span className="label">{item.years}</span>
                <span className="career-body">{item.body}</span>
              </li>
            ))}
          </ul>
          <p className="facts-action">
            <ActionLink href={cvHref}>{t("career.cv")}</ActionLink>
          </p>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="contact shell"
          data-section-tone="2"
        >
          <MotifField className="contact-motif" seed={4} />
          <h2 id="contact-title" className="section-title reveal">
            {t("contact.title")}
          </h2>
          <p className="lede reveal">{t("contact.body")}</p>
          <p className="reveal">
            <a className="contact-email" href={`mailto:${email}`}>
              {email}
            </a>
          </p>
          <div className="contact-foot reveal">
            <p>{t("contact.location")}</p>
            <ul className="contact-links label">
              <li>
                <ExternalLink href={LINKEDIN_URL}>
                  {t("links.linkedin")}
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={BEHANCE_URL}>
                  {t("links.behance")}
                </ExternalLink>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
