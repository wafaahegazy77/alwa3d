/**
 * The most specific message in an API reply: field errors, then the general one.
 * @param {{ message?: string | null, errors?: unknown } | null | undefined} result
 * @param {string} fallback
 */
export function apiErrorMessage(result, fallback) {
  const errors = result?.errors;
  const fields = errors && typeof errors === "object"
    ? Object.values(errors).flat().filter((value) => typeof value === "string").join(" ")
    : "";
  return fields || result?.message || fallback;
}
