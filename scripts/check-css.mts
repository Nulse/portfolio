// Fails when globals.css styles a class, or defines a custom property, that
// nothing uses any more. Runs in `pnpm verify`: removed markup must take its
// styles with it.
import { globSync, readFileSync } from "node:fs";

const css = readFileSync("src/app/globals.css", "utf8").replace(
  /\/\*[\s\S]*?\*\/|url\([^)]*\)/g,
  "",
);
const components = globSync("src/**/*.{ts,tsx}")
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");

const classes = new Set(
  [...css.matchAll(/\.([a-z][\w-]*)/g)].map((match) => match[1]),
);
const properties = new Set(
  [...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]),
);

const unusedClasses = [...classes].filter(
  (name) => !new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(components),
);
const unusedProperties = [...properties].filter(
  (name) =>
    !new RegExp(`var\\(${name}[,)]`).test(css) && !components.includes(name),
);

const problems = [
  ...unusedClasses.map((name) => `class without markup: .${name}`),
  ...unusedProperties.map((name) => `unused custom property: ${name}`),
];

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `css: ${classes.size} classes and ${properties.size} custom properties, all used`,
);
