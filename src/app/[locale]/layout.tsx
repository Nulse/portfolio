import type { Metadata } from "next";
import {
  Fraunces,
  IBM_Plex_Sans_Condensed,
  Instrument_Sans,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { LanguagePanel } from "@/components/dev/language-panel";
import { routing } from "@/i18n/routing";
import "@/styles/app.css";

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
    <html lang={locale} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        {/* The texts stay on the server. */}
        <NextIntlClientProvider messages={null}>
          {children}
        </NextIntlClientProvider>
        {process.env.NODE_ENV === "development" && <LanguagePanel />}
      </body>
    </html>
  );
}
