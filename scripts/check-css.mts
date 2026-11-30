// Fails when a stylesheet defines a class, a utility, a token or a custom
// property that nothing uses any more. Runs in `pnpm verify`: removed markup
// must take its styles with it. Fails too on a colour that is not in oklch, or a
// mix that is not in oklab.
import { globSync, readFileSync } from "node:fs";

const read = (pattern: string) =>
  globSync(pattern)
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");

const css = read("src/styles/**/*.css").replace(
  /\/\*[\s\S]*?\*\/|url\("[^"]*"\)|@import [^;]*;/g,
  "",
);
const components = read("src/**/*.{ts,tsx}");

// Tailwind namespaces: `--color-ink` is also used by `text-ink` or `bg-ink`.
const TOKEN =
  /^--(?:breakpoint|color|text|font|tracking|spacing|container|ease|animate)-([\w-]+)$/;

const unique = (pattern: RegExp) => [
  ...new Set([...css.matchAll(pattern)].map((match) => match[1])),
];
const isWord = (name: string, text: string) =>
  new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(text);

function isTokenUsed(property: string) {
  const name = TOKEN.exec(property)?.[1];
  if (!name) return false;
  // `--text-sm--line-height` goes with `--text-sm`.
  const [base] = name.split("--");
  const inClass = new RegExp(`(?<![\\w])(?:[\\w-]+-)?${base}(?![\\w-])`);
  const applied = [...css.matchAll(/@apply ([^;]*);|@variant ([^{]*)\{/g)];
  return (
    inClass.test(components) ||
    applied.some(([, classes = "", variant = ""]) =>
      inClass.test(classes + variant),
    )
  );
}

const classes = unique(/\.([a-z][\w-]*)/g);
const utilities = unique(/@utility ([\w-]+)/g);
const properties = unique(/(--[\w-]+)\s*:/g);

const otherColors = unique(
  /(#[\da-f]{3,8}\b|\b(?:rgb|hsl)a?\(|\bin (?:srgb|oklch)\b)/gi,
);

const problems = [
  ...otherColors.map((color) => `colour outside oklch: ${color}`),
  ...classes
    .filter((name) => !isWord(name, components))
    .map((name) => `class without markup: .${name}`),
  ...utilities
    .filter((name) => !isWord(name, components))
    .map((name) => `unused utility: ${name}`),
  ...properties
    .filter(
      (name) =>
        !css.includes(`var(${name})`) &&
        !css.includes(`var(${name},`) &&
        !components.includes(name) &&
        !isTokenUsed(name),
    )
    .map((name) => `unused custom property: ${name}`),
];

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `css: ${classes.length} classes, ${utilities.length} utilities and ${properties.length} custom properties, all used`,
);
