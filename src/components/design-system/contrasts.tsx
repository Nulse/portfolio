import { useFormatter, useTranslations } from "next-intl";
import { Label } from "@/components/ui/label";
import { contrast } from "@/lib/contrast";
import type { Token } from "@/lib/tokens";

// Every pair of text and background the site uses, then the marks.
const PAIRS = [
  ["ink", "cream"],
  ["ink", "mist"],
  ["muted", "cream"],
  ["muted", "mist"],
  ["signal", "cream"],
  ["signal", "mist"],
  ["accent", "cream"],
  ["accent", "mist"],
] as const;

const AA_TEXT = 4.5;
const AA_GRAPHIC = 3;

// Each pair shown as it reads, with its ratio computed from the tokens.
export function Contrasts({ colors }: { colors: Token[] }) {
  const t = useTranslations("DesignSystem.colors");
  const format = useFormatter();
  const oklchOf = (name: string) =>
    colors.find((color) => color.name === name)?.value ?? "";

  return (
    <div className="grid gap-6">
      <Label as="h3" tone="muted">
        {t("contrastTitle")}
      </Label>
      <ul className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        {PAIRS.map(([front, back]) => {
          const ratio = contrast(oklchOf(front), oklchOf(back));
          const use = verdict(ratio);
          return (
            <li
              key={`${front}-${back}`}
              className="grid content-between gap-8 border border-rule p-5 text-ink"
              style={{ background: `var(--color-${back})` }}
            >
              <p className="flex items-center justify-between gap-4">
                {/* A pair too faint for text is shown as a mark, as it is used. */}
                {use === "text" ? (
                  <span
                    className="display text-4xl"
                    style={{ color: `var(--color-${front})` }}
                  >
                    Aa
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="my-2 h-1.5 w-12 rounded-full"
                    style={{ background: `var(--color-${front})` }}
                  />
                )}
                <span className="font-label text-label tabular-nums">
                  {t("ratio", {
                    value: format.number(ratio, { maximumFractionDigits: 1 }),
                  })}
                </span>
              </p>
              <p className="grid gap-1 text-xs">
                <span className="font-medium">
                  {t("pair", { front, back })}
                </span>
                <span>{t(use)}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function verdict(ratio: number) {
  if (ratio >= AA_TEXT) return "text";
  return ratio >= AA_GRAPHIC ? "graphic" : "decoration";
}
