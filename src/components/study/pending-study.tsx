import { useTranslations } from "next-intl";
import { Project } from "@/components/home/project";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Callout } from "@/components/ui/callout";
import { LinkGroup, TextLink } from "@/components/ui/text-link";

type PendingStudyProps = { step: "design" | "verify"; path: string };

// Case study not written yet: the summary of the home page, and a plain notice.
export function PendingStudy({ step, path }: PendingStudyProps) {
  const home = useTranslations("Home.steps");
  const t = useTranslations("Study");

  return (
    <SiteChrome path={path}>
      <div className="shell pt-page pb-section" data-section-tone="1">
        <Project
          heading="h1"
          title={home(`${step}.project`)}
          meta={home(`${step}.meta`)}
          placeholder={home("placeholder")}
        >
          <Callout>{t("pending")}</Callout>
          <p>{home(`${step}.body`)}</p>
          <LinkGroup>
            <TextLink href="/">{t("back")}</TextLink>
          </LinkGroup>
        </Project>
      </div>
    </SiteChrome>
  );
}
