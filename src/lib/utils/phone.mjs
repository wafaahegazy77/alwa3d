/**
 * Saudi mobile numbers in the form the API documents: 9665XXXXXXXX.
 * Accepts 05…, 5…, 966…, 00966… and +966…, with Arabic digits or spaces.
 * Anything else is returned as plain digits for the API to judge.
 * @param {string} value
 */
export function toApiPhone(value) {
  const digits = value
    .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/\D/g, "")
    .replace(/^00/, "");
  const local = digits.replace(/^966/, "").replace(/^0/, "");
  return /^5\d{8}$/.test(local) ? `966${local}` : digits;
}
