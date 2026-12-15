import type { MetadataRoute } from 'next';
import { CONVERSION_PAIRS } from '@/lib/conversion-engine';
import { CONTENT_LAST_MODIFIED, getBaseUrl } from '@/lib/site-config';

/**
 * Explicit per-route lastModified dates only for pages with tracked editorial/content updates.
 * Pages without individually maintained content dates omit `lastModified` rather than emitting
 * a blanket timestamp across the entire sitemap.
 */
const ROUTE_LAST_MODIFIED: Record<string, string> = {
  '/speed-converter': '2026-12-15',
  '/guides/how-gps-speed-works': CONTENT_LAST_MODIFIED,
  '/guides/gps-speed-vs-car-speedometer': CONTENT_LAST_MODIFIED,
  '/guides/how-accurate-is-gps-speed': CONTENT_LAST_MODIFIED,
  '/guides/phone-as-speedometer': CONTENT_LAST_MODIFIED,
  '/guides/kmh-vs-mph': CONTENT_LAST_MODIFIED,
  '/guides/what-are-knots': CONTENT_LAST_MODIFIED,
  '/guides/speed-units-explained': CONTENT_LAST_MODIFIED,
  '/guides/speedometer-accuracy': CONTENT_LAST_MODIFIED,
  '/contact': '2026-12-15',
  '/privacy': '2026-12-15',
};

const CONVERSION_PAGES_LAST_MODIFIED = new Date('2026-12-15T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const staticPages: MetadataRoute.Sitemap = [
    '',
    '/speedometer',
    '/speed-converter',
    '/guides',
    '/guides/how-gps-speed-works',
    '/guides/gps-speed-vs-car-speedometer',
    '/guides/how-accurate-is-gps-speed',
    '/guides/phone-as-speedometer',
    '/guides/kmh-vs-mph',
    '/guides/what-are-knots',
    '/guides/speed-units-explained',
    '/guides/speedometer-accuracy',
    '/faq',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/cookies',
    '/disclaimer',
  ].map((route) => {
    const trackedDate = ROUTE_LAST_MODIFIED[route];
    return {
      url: `${baseUrl}${route}`,
      ...(trackedDate ? { lastModified: new Date(`${trackedDate}T00:00:00.000Z`) } : {}),
      changeFrequency: 'weekly' as const,
      priority:
        route === '' || route === '/speedometer'
          ? 1.0
          : route.startsWith('/guides') || route.startsWith('/speed-converter')
            ? 0.8
            : 0.5,
    };
  });

  const conversionPages: MetadataRoute.Sitemap = CONVERSION_PAIRS.map((pair) => ({
    url: `${baseUrl}/speed-converter/${pair.slug}`,
    lastModified: CONVERSION_PAGES_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...conversionPages];
}
