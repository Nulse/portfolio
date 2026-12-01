import { useTranslations } from "next-intl";
import { StudyTitle } from "@/components/study/study-title";
import { ActionMark } from "@/components/ui/action-link";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";
import type { StudyId } from "@/lib/pages";

// End of a page: the next study, as a single large link. The line above is drawn
// again on hover, like the one under the text links.
export function NextStudy({ id }: { id: StudyId }) {
  const t = useTranslations("Study");

  return (
    <nav
      className="shell py-section"
      aria-label={t("next")}
      data-section-tone="2"
    >
      <Link
        className="action-link drawn-line group grid gap-fluid-md pt-fluid-sm [--line-y:0%]"
        href={`/${id}`}
      >
        <Label tone="muted">{t("next")}</Label>
        <span className="flex flex-wrap items-end justify-between gap-x-gutter gap-y-fluid-sm">
          <StudyTitle
            as="span"
            title={t(`${id}.title`)}
            summary={t(`${id}.summary`)}
            className="transition-transform duration-700 ease-soft group-hover:translate-x-3 group-focus-visible:translate-x-3"
          />
          <ActionMark />
        </span>
      </Link>
    </nav>
  );
}
