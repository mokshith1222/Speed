import { getAdSenseAccountId } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

/**
 * Serves ads.txt ONLY when a valid NEXT_PUBLIC_ADSENSE_PUBLISHER_ID is configured.
 * Returns 404 when unconfigured so no placeholder or fabricated publisher ID is ever published.
 */
export function GET() {
  const accountId = getAdSenseAccountId();
  if (!accountId) {
    return new Response('ads.txt is not configured yet.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const record = `google.com, ${accountId}, DIRECT, f08c47fec0942fa0\n`;
  return new Response(record, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
