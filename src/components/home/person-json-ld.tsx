import { getLocale, getTranslations } from "next-intl/server";
import photo from "@/assets/portrait.jpg";
import { EMAIL, LINKS, SITE_URL } from "@/lib/site";
import { pageUrl } from "@/lib/urls";

// Who the site is about, for search engines: the same facts as the hero.
export async function PersonJsonLd() {
  const locale = await getLocale();
  const t = await getTranslations();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t("Metadata.name"),
    url: pageUrl("/", locale),
    image: new URL(photo.src, SITE_URL).href,
    jobTitle: [t("Home.hero.role"), t("Home.hero.roleFront")],
    description: t("Metadata.description"),
    email: `mailto:${EMAIL}`,
    sameAs: [LINKS.linkedin.url, LINKS.behance.url],
  };

  return (
    <script
      type="application/ld+json"
      // Escaped so that no text can close the script.
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON built here, not from a visitor
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
