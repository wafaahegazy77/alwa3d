// Reports which API settings are present, without printing any value.
import { existsSync, readFileSync } from "node:fs";

const files = [".env", ".env.local"].filter(existsSync);
const values = { ...process.env };
for (const file of files) {
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) values[match[1]] = match[2].replace(/^(["'])(.*)\1$/, "$2");
  }
}

const settings = [
  ["ALWAAD_API_SECRET", true, "every API request fails without it"],
  ["ALWAAD_API_BASE_URL", false, "the staging API is used"],
  ["ALWAAD_API_LANG", false, "Arabic (ar) is used"],
  ["ALWAAD_SITE_URL", false, "payment returns use the request's own origin"],
];
let failed = false;
console.log(`Read: ${files.join(", ") || "no .env files"}`);
for (const [name, required, note] of settings) {
  const present = Boolean(values[name]?.trim());
  if (required && !present) failed = true;
  console.log(`${present ? "set    " : required ? "MISSING" : "default"}  ${name}${present ? "" : `: ${note}`}`);
}
if (failed) {
  console.error("\nCopy .env.example to .env.local and fill in the missing values.");
  process.exit(1);
}
