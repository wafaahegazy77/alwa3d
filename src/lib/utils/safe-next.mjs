/**
 * Where to go after login. Only paths inside this site are accepted.
 * @param {string | null | undefined} next
 * @param {string} origin
 * @param {string} [fallback]
 */
export function safeNext(next, origin, fallback = "/profile") {
  if (!next || !next.startsWith("/")) return fallback;
  try {
    const url = new URL(next, origin);
    return url.origin === origin ? url.pathname + url.search + url.hash : fallback;
  } catch {
    return fallback;
  }
}
