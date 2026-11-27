// Fails when messages/fr.json and messages/en.json do not have the same keys.
// French is the source; a key missing on either side is reported.
import { readFileSync } from "node:fs";

type Messages = { [key: string]: unknown };

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      flattenKeys(item, `${prefix}[${index}]`),
    );
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value as Messages).flatMap(([key, child]) =>
      flattenKeys(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

function load(locale: string): Set<string> {
  const raw = readFileSync(
    new URL(`../messages/${locale}.json`, import.meta.url),
    "utf8",
  );
  return new Set(flattenKeys(JSON.parse(raw)));
}

const fr = load("fr");
const en = load("en");
const missingInEn = [...fr].filter((key) => !en.has(key));
const missingInFr = [...en].filter((key) => !fr.has(key));

if (missingInEn.length > 0 || missingInFr.length > 0) {
  for (const key of missingInEn) console.error(`Missing in en.json: ${key}`);
  for (const key of missingInFr) console.error(`Missing in fr.json: ${key}`);
  process.exit(1);
}

console.log(`messages: ${fr.size} keys, fr and en match`);
