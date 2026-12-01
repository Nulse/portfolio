import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { PAGES, type Page } from "@/lib/pages";
import { localizedUrls, pageUrl } from "@/lib/urls";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Page[] = Object.values(PAGES);
  const paths = [
    "/",
    ...pages.filter(({ unlisted }) => !unlisted).map(({ path }) => path),
  ];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: pageUrl(path, locale),
      alternates: { languages: localizedUrls(path) },
    })),
  );
}
