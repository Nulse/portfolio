import { useTranslations } from "next-intl";
import configurator from "@/assets/ligier/configurator.webp";
import dealers from "@/assets/ligier/dealers.webp";
import showcase from "@/assets/ligier/showcase.webp";
import { Gallery } from "@/components/ui/gallery";

export function LigierBento() {
  const t = useTranslations("Home.steps.build.images");

  return (
    <Gallery
      layout="bento"
      items={[
        { media: showcase, alt: t("showcase"), span: "full" },
        { media: configurator, alt: t("configurator"), span: "half" },
        { media: dealers, alt: t("dealers"), span: "half" },
      ]}
    />
  );
}
