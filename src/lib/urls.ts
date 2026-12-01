import type { Locale } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/site";

export function pageUrl(path: string, locale: Locale) {
  return new URL(getPathname({ href: path, locale }), SITE_URL).href;
}

// Readers of neither language get the English page.
export function localizedUrls(path: string) {
  return {
    fr: pageUrl(path, "fr"),
    en: pageUrl(path, "en"),
    "x-default": pageUrl(path, "en"),
  };
}
