import { defineRouting } from "next-intl/routing";

// French at the root, English under /en. The URL alone decides the language:
// no Accept-Language redirect, no cookie.
export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  // The metadata of the pages tell the other language.
  alternateLinks: false,
});
