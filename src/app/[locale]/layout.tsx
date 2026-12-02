import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import {
  Fraunces,
  IBM_Plex_Sans_Condensed,
  Instrument_Sans,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";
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
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s · ${t("name")}` },
    description: t("description"),
    authors: [{ name: t("name"), url: SITE_URL }],
    // Until the launch. Set on Vercel, for the production only.
    robots: { index: process.env.SITE_INDEXED === "true" },
  };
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
        {/* No cookie. The script only exists on Vercel. */}
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
