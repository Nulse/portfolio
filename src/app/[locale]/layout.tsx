import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Familjen_Grotesk,
  Fraunces,
  Funnel_Display,
  IBM_Plex_Sans_Condensed,
  Instrument_Sans,
  Newsreader,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { VariantPanel } from "@/components/dev/variant-panel";
import { AXES, defaultValue, variantScript } from "@/components/dev/variants";
import { routing } from "@/i18n/routing";
import "../globals.css";

// Exploration fonts (all under the SIL Open Font License). Titles are
// compared in five families; text and labels are settled. Once a title
// family is chosen, the others go.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
});
const funnel = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-funnel",
});
const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
});
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});
const plexCondensed = IBM_Plex_Sans_Condensed({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-condensed",
});

const fontVariables = [
  newsreader,
  fraunces,
  bricolage,
  funnel,
  familjen,
  instrumentSans,
  plexCondensed,
]
  .map((font) => font.variable)
  .join(" ");

const isDevelopment = process.env.NODE_ENV === "development";

const defaultAttributes = Object.fromEntries(
  AXES.map((axis) => [`data-${axis}`, defaultValue(axis)]),
);

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return { title: t("title"), description: t("description") };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={fontVariables}
      {...defaultAttributes}
      suppressHydrationWarning
    >
      <head>
        {isDevelopment && (
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: constant inline script, development only
            dangerouslySetInnerHTML={{ __html: variantScript }}
          />
        )}
      </head>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {isDevelopment && <VariantPanel />}
      </body>
    </html>
  );
}
