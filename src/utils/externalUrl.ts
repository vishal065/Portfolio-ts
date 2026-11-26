/**
 * Safely resolve an external URL from an env variable with a hardcoded fallback.
 * Only allows HTTPS URLs without embedded credentials.
 */
export function getExternalUrl(
  candidate: string | undefined,
  fallback: string
): string {
  const value = candidate?.trim();

  if (!value) return fallback;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return fallback;
  }

  return fallback;
}
