/**
 * Normalize Indonesian phone numbers consistently with Database_Soekabahasa export:
 * 1. Strip spaces, dashes, parentheses, dots, and non-digit characters (preserving leading + check).
 * 2. Convert leading +62 or 62 to 0.
 * 3. If user typed starting with 8 (without 0), prepend 0.
 */
export function normalizePhone(rawInput: string): string {
  const cleaned = rawInput.trim().replace(/[\s\-().]/g, "");
  let digits = cleaned.replace(/[^\d+]/g, "");

  if (digits.startsWith("+62")) {
    digits = "0" + digits.slice(3);
  } else if (digits.startsWith("62")) {
    digits = "0" + digits.slice(2);
  } else {
    digits = digits.replace(/\+/g, "");
    if (digits.startsWith("8") && digits.length >= 8) {
      digits = "0" + digits;
    }
  }

  return digits.replace(/\D/g, "");
}

/**
 * Compute lowercase hexadecimal SHA-256 digest of a string in browser using Web Crypto API.
 */
export async function sha256Hex(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function hashPhoneNumber(rawInput: string): Promise<{
  normalized: string;
  hash: string;
}> {
  const normalized = normalizePhone(rawInput);
  if (!normalized || normalized.length < 8) {
    return { normalized, hash: "" };
  }
  const hash = await sha256Hex(normalized);
  return { normalized, hash };
}
