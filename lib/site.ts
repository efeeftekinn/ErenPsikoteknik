const fallbackSiteUrl = "https://www.erenpsikoteknik.net";

function trimTrailingSlash(url: string): string {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl && envUrl.trim().length > 0) {
    return trimTrailingSlash(envUrl.trim());
  }
  return fallbackSiteUrl;
}

