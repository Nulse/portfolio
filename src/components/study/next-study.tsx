import { useTranslations } from "next-intl";
import archie from "@/assets/archie/screens.webp";
import agents from "@/assets/study/relief-after.webp";
import { NextLink } from "@/components/study/next-link";
import { StudyTitle } from "@/components/study/study-title";
import { ActionMark } from "@/components/ui/action-link";
import { Label } from "@/components/ui/label";
import { PAGES, type StudyId } from "@/lib/pages";

const IMAGES = { archie, agents };

// End of a page: the next study, as a single large link.
export function NextStudy({ id }: { id: StudyId }) {
  const t = useTranslations("Study");

  return (
    <nav
      className="shell py-section"
      aria-label={t("next")}
      data-section-tone="2"
    >
      <NextLink href={PAGES[id].path} image={IMAGES[id]}>
        <Label tone="muted">{t("next")}</Label>
        <span className="flex flex-wrap items-end justify-between gap-x-gutter gap-y-fluid-sm">
          <StudyTitle
            as="span"
            title={t(`${id}.title`)}
            summary={t(`${id}.summary`)}
          />
          <ActionMark />
        </span>
      </NextLink>
    </nav>
  );
}
