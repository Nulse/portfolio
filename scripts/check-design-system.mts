// Fails when a component of `components/ui` is missing from the design system
// page. The tokens need no check: the page reads them from theme.css.
import { globSync, readFileSync } from "node:fs";

// Structure without a look of its own, the place of a screenshot to come, and
// the rows of the case studies: out of their page, they explain nothing.
const LEFT_OUT = new Set([
  "Section",
  "Marker",
  "Visual",
  "DetailList",
  "TextList",
  "TextRow",
]);

const page = readFileSync("src/app/[locale]/design-system/page.tsx", "utf8");
const shown = new Set(
  [...page.matchAll(/<Specimen\s+name="([^"]+)"/g)].flatMap(([, names]) =>
    names.split(", "),
  ),
);
const components = globSync("src/components/ui/*.tsx").flatMap((path) =>
  [...readFileSync(path, "utf8").matchAll(/export function (\w+)/g)].map(
    ([, name]) => name,
  ),
);

const missing = components.filter(
  (name) => !shown.has(name) && !LEFT_OUT.has(name),
);
const unknown = [...shown].filter((name) => !components.includes(name));

if (missing.length > 0 || unknown.length > 0) {
  for (const name of missing) console.error(`not on the page: ${name}`);
  for (const name of unknown) console.error(`no longer exists: ${name}`);
  process.exit(1);
}
console.log(`design system: ${shown.size} components shown`);
