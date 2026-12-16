/** Base URL of the site's static assets, so the preview works from a subfolder too. */
export function assetBase(): string {
  const s = document.querySelector<HTMLScriptElement>('script[src*="/_next/"]');
  return s ? s.src.replace(/_next\/.*$/, "") : "/";
}
