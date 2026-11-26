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
  } catch (error) {
    console.error("Ignoring invalid external URL configuration.", error);
    return fallback;
  }

  console.error("Ignoring external URL configuration that is not a safe HTTPS URL.");
  return fallback;
}
