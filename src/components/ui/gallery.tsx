import { useTranslations } from "next-intl";
import { GalleryView } from "@/components/media/gallery-view";
import type { GalleryItem, GalleryLayout } from "@/components/media/types";

type GalleryProps = { items: GalleryItem[]; layout?: GalleryLayout };

const LAYOUTS: GalleryLayout[] = ["single", "pair", "panel"];

// Screenshots and silent loops. By default the layout follows their number: one
// wide, a pair, or a panel followed by its before and after.
export function Gallery({ items, layout }: GalleryProps) {
  const t = useTranslations("Media");

  return (
    <GalleryView
      items={items}
      layout={layout ?? LAYOUTS[Math.min(items.length, LAYOUTS.length) - 1]}
      labels={{
        open: t("open"),
        close: t("close"),
        previous: t("previous"),
        next: t("next"),
        play: t("play"),
        pause: t("pause"),
      }}
    />
  );
}
