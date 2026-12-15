import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Speedometer',
  description:
    'Learn about Speedometer — our mathematical conversion standards (SI/NIST definitions), local browser GPS speedometer architecture, editorial policy, and privacy commitment.',
  path: '/about',
});

export default function AboutPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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
            About Speedometer
          </h1>
          <div className="space-y-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <p>
              <strong style={{ color: 'var(--text-primary)' }}>Speedometer</strong> is an independent, free online platform built to provide reliable browser-based GPS speed measurement, exact speed unit conversion tools, and clear technical guides on how speed is measured and compared.
            </p>

            <h2 className="text-xl font-semibold pt-4" style={{ color: 'var(--text-primary)' }}>What We Offer</h2>
            <p>
              Our core{' '}
              <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
                GPS Speedometer
              </Link>{' '}
              reads satellite velocity directly in your browser using the W3C Geolocation API—no app download or account registration required. Alongside live tracking, our{' '}
              <Link href="/speed-converter" className="underline" style={{ color: 'var(--brand-text)' }}>
                Speed Converter
              </Link>{' '}
              suite covers all 12 directional combinations across km/h (kph), mph, knots, and m/s.
            </p>

            <h2 className="text-xl font-semibold pt-4" style={{ color: 'var(--text-primary)' }}>Calculation Accuracy &amp; Editorial Standards</h2>
            <p>
              Every conversion table, quick answer, worked example, and calculator on this site is powered by a single shared mathematical engine anchored to international SI definitions:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>1 international mile = exactly 1,609.344 meters (1 mph = 1.609344 km/h = 0.44704 m/s)</li>
              <li>1 international nautical mile = exactly 1,852 meters (1 knot = 1.852 km/h)</li>
              <li>1 meter per second (m/s) = exactly 3.6 km/h</li>
            </ul>
            <p>
              All calculations are verified by automated unit tests to ensure displayed examples and reference tables agree with interactive converter results.
            </p>

            <h2 className="text-xl font-semibold pt-4" style={{ color: 'var(--text-primary)' }}>Privacy-First GPS Processing</h2>
            <p>
              When you run the GPS speedometer, your coordinates and speed readings are processed solely inside your device&apos;s browser memory. They are never transmitted to or stored on our servers.
            </p>

            <h2 className="text-xl font-semibold pt-4" style={{ color: 'var(--text-primary)' }}>Safety &amp; Instrumentation Disclaimer</h2>
            <p>
              GPS speed readings are informational estimates subject to satellite visibility and hardware conditions. They must never replace legally certified vehicle instrumentation. Never operate or adjust a handheld device while driving. Please review our{' '}
              <Link href="/disclaimer" className="underline" style={{ color: 'var(--brand-text)' }}>
                Disclaimer
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="underline" style={{ color: 'var(--brand-text)' }}>
                Terms of Use
              </Link>{' '}
              for full details.
            </p>

            <h2 className="text-xl font-semibold pt-4" style={{ color: 'var(--text-primary)' }}>Explore Our Tools &amp; Policies</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
                  GPS Speedometer
                </Link>{' '}
                — Real-time browser speed gauge
              </li>
              <li>
                <Link href="/speed-converter/kmh-to-mph" className="underline" style={{ color: 'var(--brand-text)' }}>
                  km/h to mph Converter
                </Link>{' '}
                &amp;{' '}
                <Link href="/speed-converter/mph-to-kmh" className="underline" style={{ color: 'var(--brand-text)' }}>
                  mph to km/h Converter
                </Link>
              </li>
              <li>
                <Link href="/guides" className="underline" style={{ color: 'var(--brand-text)' }}>
                  Educational Guides
                </Link>{' '}
                — GPS physics, speedometer calibration, and speed units
              </li>
              <li>
                <Link href="/contact" className="underline" style={{ color: 'var(--brand-text)' }}>
                  Contact Us
                </Link>{' '}
                |{' '}
                <Link href="/privacy" className="underline" style={{ color: 'var(--brand-text)' }}>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
