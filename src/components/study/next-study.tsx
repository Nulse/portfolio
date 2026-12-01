import { useTranslations } from "next-intl";
import archie from "@/assets/archie/screens.webp";
import agents from "@/assets/study/relief-after.webp";
import { Picture } from "@/components/media/picture";
import { ActionMark } from "@/components/ui/action-link";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";

const IMAGES = { archie, agents };

type NextStudyProps = { to: keyof typeof IMAGES };

// End of a page: the next one to read, as a single large link.
export function NextStudy({ to }: NextStudyProps) {
  const t = useTranslations("Study");

  return (
    <nav
      className="shell py-section"
      aria-label={t("next")}
      data-section-tone="2"
    >
      <Link
        className="action-link group page-grid items-end gap-y-8 border-t border-rule pt-fluid-md"
        href={`/${to}`}
      >
        <span className="col-span-full grid content-between gap-fluid-md self-stretch lg:col-span-6">
          <Label tone="muted" className="trim-caps block">
            {t("next")}
          </Label>
          <span className="grid justify-items-start gap-fluid-sm">
            <Heading as="span" size="title">
              {t(`${to}.title`)}
            </Heading>
            <ActionMark />
          </span>
        </span>
        <span className="skeleton col-span-full block aspect-video lg:col-start-7">
          <Picture
            className="size-full object-cover group-hover:scale-102"
            src={IMAGES[to]}
            alt=""
            sizes="(min-width: 56rem) 46vw, 92vw"
          />
        </span>
      </Link>
    </nav>
  );
}
