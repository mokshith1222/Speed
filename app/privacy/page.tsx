import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, getAdSenseClientId } from '@/lib/site-config';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Speedometer — how location permissions, local storage, hosting logs, optional analytics, and Google AdSense advertising disclosures work.',
  path: '/privacy',
});

export default function PrivacyPage() {
  const adsenseEnabled = Boolean(getAdSenseClientId());
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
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
            Privacy Policy
          </h1>
          <p className="text-xs mb-8" style={{ color: 'var(--text-tertiary)' }}>
            Last updated: December 2026
          </p>

          <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>1. Overview</h2>
            <p>
              Speedometer (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy. This Privacy Policy explains what data is processed when you use our GPS speedometer, speed unit converters, and educational guides, and outlines third-party disclosures that apply if advertising or analytics services are enabled.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>2. GPS &amp; Location Data</h2>
            <p>
              Our GPS Speedometer tool requests access to your device&apos;s Geolocation API only when you tap &quot;Start.&quot; All GPS location and velocity readings are:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Processed strictly locally</strong> inside your browser&apos;s memory</li>
              <li><strong>Never transmitted</strong> to our servers or stored in any database</li>
              <li><strong>Discarded automatically</strong> when you stop tracking or close the tab</li>
              <li><strong>Completely optional</strong> — all speed unit converters and guides work without location access</li>
            </ul>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>3. Current Tracking &amp; Local Storage Status</h2>
            <p>
              {adsenseEnabled
                ? 'This deployment currently includes Google AdSense configuration. Essential local storage is also used for your theme choice.'
                : 'In this current build, no third-party advertising or analytics tracking scripts are loaded, and no tracking cookies are set by us. We only use browser localStorage to remember your dark or light theme preference (`speedometer-theme`).'}
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>4. Hosting &amp; Technical Logs</h2>
            <p>
              This website is hosted on Vercel. Like standard web servers, our hosting provider may automatically process standard HTTP connection metadata (such as IP address, browser user agent, and requested URL) to deliver pages reliably and defend against abuse. Typography files (Geist fonts) are self-hosted with the site bundle at build time.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>5. Google AdSense &amp; Advertising Disclosures</h2>
            <p>
              If Google AdSense or other third-party advertising services are enabled on this site:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Third-party vendors, including Google, use cookies or similar identifiers to serve ads based on a visitor&apos;s prior visits to this website or other websites on the Internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites.
              </li>
              <li>
                Users may opt out of personalized advertising by visiting{' '}
                <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--brand-text)' }}>
                  Google Ads Settings
                </a>{' '}
                or{' '}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--brand-text)' }}>
                  aboutads.info
                </a>
                .
              </li>
              <li>
                Where required by regional law (such as the EEA, UK, or Switzerland), personalized or non-personalized advertising cookies are presented only in accordance with user choices captured through a Google-certified Consent Management Platform (CMP).
              </li>
            </ul>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>6. Analytics (If Enabled)</h2>
            <p>
              If web analytics are enabled in a future deployment, aggregated usage metrics (such as page views, device type, and referrer) may be collected to measure site performance. GPS coordinates from the speedometer tool are never sent to analytics.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>7. Data We Do Not Collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>We do not require user accounts or collect names, phone numbers, or passwords</li>
              <li>We do not log or store your GPS location history</li>
              <li>We do not sell personal information</li>
            </ul>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>8. Your Privacy Rights &amp; Choices</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Revoke browser geolocation permission at any time via site settings</li>
              <li>Clear localStorage and browser cookies at any time</li>
              <li>Opt out of personalized ads via Google Ads Settings or regional consent controls</li>
              <li>Review our{' '}
                <Link href="/cookies" className="underline" style={{ color: 'var(--brand-text)' }}>
                  Cookie Policy
                </Link>{' '}
                for storage details
              </li>
            </ul>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>9. Children&apos;s Privacy</h2>
            <p>
              This website is a general-audience utility tool and is not directed at children under 13. We do not knowingly collect personal data from children.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>10. Contact</h2>
            <p>
              For privacy questions or requests, email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline break-words" style={{ color: 'var(--brand-text)' }}>
                {CONTACT_EMAIL}
              </a>{' '}
              or visit our{' '}
              <Link href="/contact" className="underline" style={{ color: 'var(--brand-text)' }}>
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
