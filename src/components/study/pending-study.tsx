import { useTranslations } from "next-intl";
import { Project } from "@/components/home/project";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Link } from "@/i18n/navigation";

type PendingStudyProps = { step: "design" | "verify" };

// Case study not written yet: the summary of the home page, and a plain notice.
export function PendingStudy({ step }: PendingStudyProps) {
  const home = useTranslations("Home.steps");
  const t = useTranslations("Study");

  return (
    <SiteChrome>
      <div className="study shell" data-section-tone="1">
        <Project
          heading="h1"
          title={home(`${step}.project`)}
          meta={home(`${step}.meta`)}
          placeholder={home("placeholder")}
        >
          <p className="result">{t("pending")}</p>
          <p>{home(`${step}.body`)}</p>
          <p className="project-links">
            <Link href="/">{t("back")}</Link>
          </p>
        </Project>
      </div>
    </SiteChrome>
  );
}
