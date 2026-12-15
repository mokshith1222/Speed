import type { Metadata } from 'next';
import Link from 'next/link';
import { getAdSenseClientId } from '@/lib/site-config';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description:
    'Cookie Policy for Speedometer — browser localStorage usage, current tracking status, optional advertising/analytics disclosures, and how to manage cookies.',
  path: '/cookies',
});

export default function CookiePolicyPage() {
  const adsenseEnabled = Boolean(getAdSenseClientId());
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Cookie Policy', path: '/cookies' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <section className="py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
            Cookie Policy
          </h1>
          <p className="text-xs mb-8" style={{ color: 'var(--text-tertiary)' }}>
            Last updated: December 2026
          </p>

          <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>What Are Cookies &amp; Local Storage?</h2>
            <p>
              Cookies and browser localStorage allow websites to remember basic settings—such as dark/light theme preference—or, when third-party services are enabled, measure traffic and display ads.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Storage &amp; Cookie Categories</h2>
            <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                    <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Category</th>
                    <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Status</th>
                    <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Purpose</th>
                    <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
                    <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>Theme Preference</td>
                    <td className="px-4 py-3">Active</td>
                    <td className="px-4 py-3">Stores dark/light mode in <code className="text-xs">localStorage</code> (<code className="text-xs">speedometer-theme</code>)</td>
                    <td className="px-4 py-3">Persistent until cleared</td>
                  </tr>
                  <tr style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-secondary)' }}>
                    <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>Analytics</td>
                    <td className="px-4 py-3">Inactive in this build</td>
                    <td className="px-4 py-3">Used only if analytics scripts are explicitly enabled</td>
                    <td className="px-4 py-3">Varies if enabled</td>
                  </tr>
                  <tr style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
                    <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>Advertising (AdSense)</td>
                    <td className="px-4 py-3">{adsenseEnabled ? 'Configured' : 'Inactive in this build'}</td>
                    <td className="px-4 py-3">Used by Google AdSense if advertising is enabled, subject to regional consent requirements</td>
                    <td className="px-4 py-3">Per Google policy</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Managing Cookies &amp; Storage</h2>
            <p>
              You can inspect, block, or delete cookies and site storage at any time through your web browser settings. Clearing localStorage will simply reset your theme preference back to your system default.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>GPS Location Data</h2>
            <p>
              We never store GPS coordinates or speed histories in cookies. All geolocation readings remain strictly in transient browser memory while tracking is active. See our{' '}
              <Link href="/privacy" className="underline" style={{ color: 'var(--brand-text)' }}>
                Privacy Policy
              </Link>{' '}
              for complete details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
