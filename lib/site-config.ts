export const SITE_NAME = 'Speedometer';
export const CONTACT_EMAIL = 'mokshithnaik932@gmail.com';
export const GUIDE_DATE_PUBLISHED = '2026-08-18';
export const CONTENT_LAST_MODIFIED = '2026-12-15';

/**
 * Returns the canonical base URL of the site.
 * Automatically adapts to NEXT_PUBLIC_SITE_URL, Vercel production URL, preview URL, or fallback.
 */
export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    const url = process.env.NEXT_PUBLIC_SITE_URL.trim().replace(/\/+$/, '');
    return url.startsWith('http') ? url : `https://${url}`;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'https://speed-green.vercel.app';
}

/**
 * Returns a validated AdSense publisher client ID (`ca-pub-XXXXXXXXXXXXXXXX`) only when configured via env.
 * Returns null if unset or invalid so no placeholder or fabricated ID is ever emitted.
 */
export function getAdSenseClientId(): string | null {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim();
  if (!raw) return null;
  if (/^ca-pub-\d{16}$/.test(raw)) return raw;
  return null;
}

/**
 * Extracts the `pub-XXXXXXXXXXXXXXXX` record ID for ads.txt when configured.
 */
export function getAdSenseAccountId(): string | null {
  const clientId = getAdSenseClientId();
  if (!clientId) return null;
  return clientId.replace(/^ca-/, '');
}
