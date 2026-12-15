import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer',
  description:
    'Important GPS speedometer accuracy disclaimer, safety guidelines, and speed conversion calculation notes.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Disclaimer', path: '/disclaimer' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <section className="py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8" style={{ color: 'var(--text-primary)' }}>
            Disclaimer
          </h1>
          <div className="space-y-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)' }}>
              <p className="font-semibold mb-2" style={{ color: 'var(--status-warning)' }}>Important Notice</p>
              <p>
                The GPS speedometer on this website provides <strong>estimated speed readings</strong> based on satellite positioning. Readings are not guaranteed to be error-free and must not replace legally required vehicle instrumentation.
              </p>
            </div>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>GPS Accuracy Limitations</h2>
            <p>
              GPS velocity depends on satellite geometry, atmospheric conditions, multipath reflections near buildings, device antenna quality, and browser geolocation support. While open-sky precision is often ±0.5–2 km/h, signals can drop out or lag in tunnels, forests, or dense cities.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Not a Certified Instrument</h2>
            <p>
              This tool is not calibrated, certified, or approved as a legal speed measurement device in any jurisdiction and must not be used to contest traffic citations or verify legal compliance.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Driving &amp; Boating Safety</h2>
            <p>
              Never interact with a mobile phone or browser while driving. Mount your device safely before starting your trip, have a passenger operate controls if needed, and keep your eyes on the road.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Speed Unit Conversions</h2>
            <p>
              Our speed calculators use exact international mathematical factors (1 mph = 1.609344 km/h, 1 knot = 1.852 km/h, 1 m/s = 3.6 km/h). However, for safety-critical aviation, engineering, or navigation decisions, always cross-verify calculations with certified instruments.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Questions?</h2>
            <p>
              See our{' '}
              <Link href="/terms" className="underline" style={{ color: 'var(--brand-text)' }}>
                Terms of Use
              </Link>{' '}
              or reach out via our{' '}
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
