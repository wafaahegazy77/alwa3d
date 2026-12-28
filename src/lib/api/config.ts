import "server-only";

const DEFAULT_BASE_URL = "https://alwaad.gamal.inspire-sa.com";

export const apiBaseUrl = () => (process.env.ALWAAD_API_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
export const apiLang = () => process.env.ALWAAD_API_LANG || "ar";
export const apiSecret = () => process.env.ALWAAD_API_SECRET?.trim() || "";

/** Names of required settings that are absent or malformed. Values are never returned. */
export function apiConfigProblems(): string[] {
  const problems: string[] = [];
  if (!apiSecret()) problems.push("ALWAAD_API_SECRET");
  try { new URL(apiBaseUrl()); } catch { problems.push("ALWAAD_API_BASE_URL"); }
  return problems;
}

let reported = false;

/** Logs a configuration problem once per server process. */
export function reportApiConfig(): boolean {
  const problems = apiConfigProblems();
  if (problems.length && !reported) {
    reported = true;
    console.error(`[api] Missing or invalid settings: ${problems.join(", ")}. Every API request will fail. Run "npm run check:env".`);
  }
  return problems.length === 0;
}

/** One line per failed request. Long path segments can be payment tokens, so they are masked. */
export function reportApiFailure(method: string, path: string, reason: string | number) {
  const safePath = path.split("?")[0].replace(/[\w-]{24,}/g, "***");
  console.warn(`[api] ${method} ${safePath} failed: ${reason}`);
}
