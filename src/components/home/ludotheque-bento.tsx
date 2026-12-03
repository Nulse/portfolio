import { useTranslations } from "next-intl";
import add from "@/assets/ludotheque/add.webp";
import catalogue from "@/assets/ludotheque/catalogue.webp";
import durations from "@/assets/ludotheque/durations.webp";
import lend from "@/assets/ludotheque/lend.webp";
import { Gallery } from "@/components/ui/gallery";

// The tool in place, then the loan, its follow-up and a new game up close.
export function LudothequeBento() {
  const t = useTranslations("Home.ludotheque.images");

  return (
    <Gallery
      layout="bento"
      items={[
        { media: catalogue, alt: t("catalogue") },
        { media: lend, alt: t("lend"), span: "narrow" },
        { media: durations, alt: t("durations"), span: "narrow" },
        { media: add, alt: t("add") },
      ]}
    />
  );
}
