import type { ComponentProps, ReactNode } from "react";
import { SiteChrome } from "@/components/layout/site-chrome";
import { NextStudy } from "@/components/study/next-study";
import { StudyHeader } from "@/components/study/study-header";
import { PAGES } from "@/lib/pages";

type StudyPageProps = {
  page: keyof typeof PAGES;
  header: ComponentProps<typeof StudyHeader>;
  children: ReactNode;
};

// Template of every page other than the home page: the header of the site with
// its way back, the header of the study, its sections, the next study.
export function StudyPage({ page, header, children }: StudyPageProps) {
  const { path, back, next } = PAGES[page];

  return (
    <SiteChrome path={path} back={back}>
      <article
        className="shell grid gap-fluid-xl pt-page"
        data-section-tone="1"
      >
        <StudyHeader {...header} />
        {children}
      </article>
      <NextStudy id={next} />
    </SiteChrome>
  );
}
