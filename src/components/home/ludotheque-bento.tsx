import { useTranslations } from "next-intl";
import borrowers from "@/assets/ludotheque/borrowers.webp";
import catalogue from "@/assets/ludotheque/catalogue.webp";
import lend from "@/assets/ludotheque/lend.webp";
import loans from "@/assets/ludotheque/loans.webp";
import { Gallery } from "@/components/ui/gallery";

// The tool in place, the loan up close, then who borrows what. The names of
// the borrowers are invented: the real ones belong to the staff.
export function LudothequeBento() {
  const t = useTranslations("Home.ludotheque.images");

  return (
    <Gallery
      layout="bento"
      items={[
        { media: catalogue, alt: t("catalogue") },
        { media: lend, alt: t("lend"), span: "narrow" },
        { media: loans, alt: t("loans"), span: "narrow" },
        { media: borrowers, alt: t("borrowers") },
      ]}
    />
  );
}
