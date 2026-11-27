import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans_Condensed,
  Instrument_Sans,
  Instrument_Serif,
  Newsreader,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { VariantPanel } from "@/components/dev/variant-panel";
import { routing } from "@/i18n/routing";
import "../globals.css";

// Exploration fonts (all under the SIL Open Font License). Once a direction
// is chosen, the unused families go.
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});
const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
});
const plexCondensed = IBM_Plex_Sans_Condensed({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-condensed",
});

const fontVariables = [
  instrumentSerif,
  instrumentSans,
  newsreader,
  plexMono,
  plexCondensed,
]
  .map((font) => font.variable)
  .join(" ");

const isDevelopment = process.env.NODE_ENV === "development";

// Applies ?v= and ?p= before first paint, so switching variants never flashes.
const variantScript = `(function(){try{var q=new URLSearchParams(location.search);var v=q.get('v');if(!/^[abc]$/.test(v||''))v='a';var p=q.get('p');if(p!=='cutout'&&p!=='photo')p=v==='a'?'cutout':'photo';var d=document.documentElement.dataset;d.variant=v;d.portrait=p;}catch(e){}})();`;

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
      data-variant="a"
      data-portrait="cutout"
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
