import { useTranslations } from "next-intl";
import claims from "@/assets/spaf/claims.webp";
import documents from "@/assets/spaf/documents.webp";
import dsn from "@/assets/spaf/dsn.webp";
import payments from "@/assets/spaf/payments.webp";
import { Gallery } from "@/components/ui/gallery";

// The extranet in place, two pieces of the trade up close, then the documents.
// Every name, company and amount comes from the demo data.
export function SpafBento() {
  const t = useTranslations("Home.steps.understand.images");

  return (
    <Gallery
      layout="bento"
      items={[
        { media: claims, alt: t("claims") },
        { media: payments, alt: t("payments"), span: "narrow" },
        { media: dsn, alt: t("dsn"), span: "narrow" },
        { media: documents, alt: t("documents") },
      ]}
    />
  );
}
