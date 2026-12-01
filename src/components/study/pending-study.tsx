import { useTranslations } from "next-intl";
import { Project } from "@/components/home/project";
import { SiteChrome } from "@/components/layout/site-chrome";
import { NextStudy } from "@/components/study/next-study";
import { Callout } from "@/components/ui/callout";
import { Visual } from "@/components/ui/visual";

type PendingStudyProps = { path: string };

// Case study not written yet: the summary of the home page, and a plain notice.
export function PendingStudy({ path }: PendingStudyProps) {
  const home = useTranslations("Home.steps");
  const t = useTranslations("Study");

  return (
    <SiteChrome path={path} back={{ to: "projects", hash: "design" }}>
      <div className="shell pt-page" data-section-tone="1">
        <Project
          heading="h1"
          title={home("design.project")}
          meta={home("design.meta")}
          visual={<Visual label={home("placeholder")} />}
        >
          <Callout>{t("pending")}</Callout>
          <p>{home("design.body")}</p>
        </Project>
      </div>
      <NextStudy to="archie" />
    </SiteChrome>
  );
}
