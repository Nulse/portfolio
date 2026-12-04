import type { Locale } from "next-intl";

export const SITE_URL = "https://ravier.dev";

export const EMAIL = "aurelien@ravier.dev";

// Page of another site, with its language when it has only one.
export type ExternalLink = { url: string; language?: Locale };

const ARCHIE_URL = "https://archie.parisladefense.com/";

export const LINKS = {
  linkedin: { url: "https://www.linkedin.com/in/aurelienravier" },
  github: { url: "https://github.com/Nulse/portfolio" },
  behance: { url: "https://www.behance.net/Nulse" },
  ligier: { url: "https://store.ligier.fr/" },
  inandfi: {
    url: "https://www.inandfi-credits.fr/services/pret-immobilier",
    language: "fr",
  },
  archie: { url: ARCHIE_URL, language: "fr" },
  archieStatement: { url: `${ARCHIE_URL}accessibilite`, language: "fr" },
  archieArticle: {
    url: "https://medium.com/unflux/archie-la-plateforme-num%C3%A9rique-devenue-un-haut-lieu-culturel-pour-paris-la-d%C3%A9fense-761c3c4ccbd6",
    language: "fr",
  },
} satisfies Record<string, ExternalLink>;
