import type { Metadata } from "next";
import {
  Fraunces,
  IBM_Plex_Sans_Condensed,
  Instrument_Sans,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { VariantPanel } from "@/components/dev/variant-panel";
import { AXES, defaultValue, variantScript } from "@/components/dev/variants";
import { routing } from "@/i18n/routing";
import "../globals.css";

// All under the SIL Open Font License.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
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

const fontVariables = [fraunces, instrumentSans, plexCondensed]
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
      data-scroll-behavior="smooth"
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
