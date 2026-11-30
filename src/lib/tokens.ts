export type Token = { name: string; value: string };

// Tokens of one Tailwind namespace, read from the source of the theme: the
// design system page shows what the site uses. Companions of a token
// (`--text-sm--line-height`) and resets (`--color-*`) are left out.
export function readTokens(theme: string, namespace: string): Token[] {
  const css = theme.replace(/\/\*[\s\S]*?\*\//g, "");
  const declaration = new RegExp(
    `--${namespace}-([a-z0-9]+(?:-[a-z0-9]+)*):\\s*([^;]+);`,
    "g",
  );
  return [...css.matchAll(declaration)].map(([, name, value]) => ({
    name,
    value: value.replace(/\s+/g, " ").trim(),
  }));
}
