import type { StaticImageData } from "next/image";
import { type Locale, useLocale, useTranslations } from "next-intl";
import archie from "@/assets/archie/screens.webp";
import cockpit from "@/assets/cockpit/hero.webp";
import homeEn from "@/assets/study/home-en.jpg";
import homeFr from "@/assets/study/home-fr.jpg";
import { NextLink } from "@/components/study/next-link";
import { StudyTitle } from "@/components/study/study-title";
import { ActionMark } from "@/components/ui/action-link";
import { Label } from "@/components/ui/label";
import { PAGES, type StudyId } from "@/lib/pages";

const IMAGES: Record<StudyId, Record<Locale, StaticImageData>> = {
  archie: { fr: archie, en: archie },
  cockpit: { fr: cockpit, en: cockpit },
  agents: { fr: homeFr, en: homeEn },
};

// End of a page: the next study, as a single large link.
export function NextStudy({ id }: { id: StudyId }) {
  const t = useTranslations("Study");
  const locale = useLocale();

  return (
    <nav
      className="shell pt-section pb-fluid-lg"
      aria-label={t("next")}
      data-section-tone="2"
    >
      <NextLink href={PAGES[id].path} image={IMAGES[id][locale]}>
        <Label tone="muted">{t("next")}</Label>
        <span className="flex flex-wrap items-center justify-between gap-x-gutter gap-y-fluid-sm">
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
