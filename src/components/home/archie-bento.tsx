import { useTranslations } from "next-intl";
import gardenParvis from "@/assets/archie/garden-parvis.webp";
import league from "@/assets/archie/league.webp";
import phones from "@/assets/archie/phones.webp";
import stripesVideo from "@/assets/archie/stripes.mp4";
import stripes from "@/assets/archie/stripes.webp";
import stripesAv1 from "@/assets/archie/stripes-av1.mp4";
import { Gallery } from "@/components/ui/gallery";

export function ArchieBento() {
  const t = useTranslations("Home.steps.verify.images");

  return (
    <Gallery
      layout="bento"
      items={[
        { media: gardenParvis, alt: t("gardenParvis") },
        {
          media: { ...stripes, video: stripesVideo, av1: stripesAv1 },
          alt: t("stripes"),
          span: "narrow",
        },
        { media: league, alt: t("league"), span: "narrow" },
        { media: phones, alt: t("phones") },
      ]}
    />
  );
}
