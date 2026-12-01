import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import type { Locale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import shareEn from "@/assets/share/en.jpg";
import shareFr from "@/assets/share/fr.jpg";
import type { Page } from "@/lib/pages";
import { localizedUrls, pageUrl } from "@/lib/urls";

const SHARE_IMAGES: Record<Locale, StaticImageData> = {
  fr: shareFr,
  en: shareEn,
};

type PageTexts = { title?: string; description?: string };

// Addresses and link preview of a page. Without texts, those of the layout. The
// preview takes the title and the description of the page.
export async function pageMetadata(
  { path, unlisted }: Pick<Page, "path" | "unlisted">,
  texts: PageTexts = {},
): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations();
  const { src, width, height } = SHARE_IMAGES[locale];
  const tagline = t.markup("Home.hero.taglineLead", { line: () => "" });

  return {
    ...texts,
    ...(unlisted && { robots: { index: false } }),
    alternates: {
      canonical: pageUrl(path, locale),
      languages: localizedUrls(path),
    },
    openGraph: {
      type: "website",
      siteName: t("Metadata.name"),
      locale,
      url: pageUrl(path, locale),
      images: {
        url: src,
        width,
        height,
        alt: `${t("Metadata.title")}. ${tagline}`,
      },
    },
    twitter: { card: "summary_large_image" },
  };
}
