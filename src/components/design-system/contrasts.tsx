import { useFormatter, useTranslations } from "next-intl";
import { DetailList } from "@/components/ui/rows";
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

// Ratios computed from the tokens, not typed by hand.
export function Contrasts({ colors }: { colors: Token[] }) {
  const t = useTranslations("DesignSystem.colors");
  const format = useFormatter();
  const hexOf = (name: string) =>
    colors.find((color) => color.name === name)?.value ?? "#000000";

  const rows = PAIRS.map(([front, back]) => {
    const ratio = contrast(hexOf(front), hexOf(back));
    return {
      label: `${front} / ${back}`,
      lead: t("ratio", {
        value: format.number(ratio, { maximumFractionDigits: 1 }),
      }),
      detail: t(verdict(ratio)),
    };
  });

  return <DetailList rows={rows} />;
}

function verdict(ratio: number) {
  if (ratio >= AA_TEXT) return "text";
  return ratio >= AA_GRAPHIC ? "graphic" : "decoration";
}
