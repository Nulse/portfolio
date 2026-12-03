import { useTranslations } from "next-intl";
import claims from "@/assets/spaf/claims.webp";
import documents from "@/assets/spaf/documents.webp";
import navigation from "@/assets/spaf/navigation.webp";
import payments from "@/assets/spaf/payments.webp";
import { Gallery } from "@/components/ui/gallery";

// The extranet in place, what it covers and two documents up close, then the
// payments of a month.
// Every name, company and amount comes from the demo data.
export function SpafBento() {
  const t = useTranslations("Home.steps.understand.images");

  return (
    <Gallery
      layout="bento"
      items={[
        { media: claims, alt: t("claims") },
        { media: navigation, alt: t("navigation"), span: "narrow" },
        { media: documents, alt: t("documents"), span: "narrow" },
        { media: payments, alt: t("payments") },
      ]}
    />
  );
}
