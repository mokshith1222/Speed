import type { Metadata } from 'next';
import Link from 'next/link';
import SpeedConverterWidget from '@/components/SpeedConverterWidget';
import { CONVERSION_PAIRS, convert, formatConversion, formatFixed } from '@/lib/conversion-engine';
import { getBaseUrl } from '@/lib/site-config';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Speed Converter — km/h, kph, mph, Knots & m/s Calculator',
  description:
    'Convert between km/h (kph), mph, knots, and m/s instantly using exact international conversion factors. Includes dedicated unit calculators, formulas, and speed charts.',
  path: '/speed-converter',
  absoluteTitle: true,
});

const QUICK_BENCHMARKS = [
  { label: '32 km/h (kph) → mph', value: `${formatConversion(convert(32, 'kmh', 'mph'), 4)} mph`, href: '/speed-converter/kmh-to-mph' },
  { label: '150 km/h (kph) → mph', value: `${formatConversion(convert(150, 'kmh', 'mph'), 4)} mph`, href: '/speed-converter/kmh-to-mph' },
  { label: '10 mph → km/h (kph)', value: `${formatConversion(convert(10, 'mph', 'kmh'), 4)} km/h`, href: '/speed-converter/mph-to-kmh' },
  { label: '60 mph → km/h (kph)', value: `${formatFixed(convert(60, 'mph', 'kmh'), 2)} km/h`, href: '/speed-converter/mph-to-kmh' },
  { label: '100 knots → km/h', value: `${formatConversion(convert(100, 'knots', 'kmh'), 4)} km/h`, href: '/speed-converter/knots-to-kmh' },
  { label: '10 m/s → km/h', value: `${formatConversion(convert(10, 'ms', 'kmh'), 4)} km/h`, href: '/speed-converter/mps-to-kmh' },
];

export default function SpeedConverterPage() {
  const baseUrl = getBaseUrl();

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Speed Converter', path: '/speed-converter' },
  ]);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Speed Converter',
    url: `${baseUrl}/speed-converter`,
    description:
      'Convert between km/h (kph), mph, knots, and m/s instantly using exact international mathematical conversion factors.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webAppSchema) }}
      />

      <section className="py-8 md:py-12" aria-labelledby="converter-heading">
        <div className="container-main">
          <div className="text-center mb-8 max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--brand-text)' }}>
              Free Tool
            </p>
            <h1
              id="converter-heading"
              className="text-3xl md:text-4xl font-bold tracking-tight mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              Speed Converter
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Convert between km/h (kph / kmh), mph, knots, and m/s instantly using exact international conversion factors.
            </p>
          </div>

          <SpeedConverterWidget presets={[18, 20, 30, 32, 60, 100, 150, 250]} defaultValue="100" />
        </div>
      </section>

      {/* Common Lookups */}
      <section className="py-10 md:py-12" aria-labelledby="benchmarks-heading">
        <div className="container-main max-w-3xl">
          <h2 id="benchmarks-heading" className="text-2xl font-bold mb-5" style={{ color: 'var(--text-primary)' }}>
            Common Speed Lookups
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {QUICK_BENCHMARKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-xl p-4 border no-underline transition-colors"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
              >
                <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-tertiary)' }}>
                  {item.label}
                </p>
                <p className="text-lg font-bold tabular-nums" style={{ color: 'var(--brand-text)', fontFamily: 'var(--font-geist-mono)' }}>
                  {item.value}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Converter Links */}
      <section className="py-12 md:py-16" style={{ backgroundColor: 'var(--bg-secondary)' }} aria-labelledby="converters-heading">
        <div className="container-main max-w-3xl">
          <h2 id="converters-heading" className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            All Speed Conversion Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONVERSION_PAIRS.map((pair) => (
              <Link
                key={pair.slug}
                href={`/speed-converter/${pair.slug}`}
                className="rounded-xl p-5 no-underline transition-colors"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-primary)',
                }}
              >
                <div className="text-lg font-bold mb-1" style={{ color: 'var(--brand-text)' }}>
                  {pair.title}
                </div>
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  Interactive calculator, exact formula, worked examples, and chart
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Explanation */}
      <section className="py-12 md:py-16" aria-labelledby="about-converter">
        <div className="container-main max-w-3xl">
          <h2 id="about-converter" className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            How Speed Conversion Works
          </h2>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <p>
              Speed measures distance traveled per unit of time. Road networks in most countries use kilometers per hour (km/h, often searched as kph or kmh), the US and UK use miles per hour (mph), aviation and maritime shipping use knots, and science relies on meters per second (m/s).
            </p>
            <p>
              Every converter on this site computes directly from exact SI definitions: 1 international mile equals 1,609.344 meters (1 mph = 1.609344 km/h), 1 international nautical mile equals 1,852 meters (1 knot = 1.852 km/h), and 1 m/s equals 3.6 km/h.
            </p>
            <p>
              Want to learn more or check your live travel speed? Explore our{' '}
              <Link href="/guides/kmh-vs-mph" className="font-medium underline" style={{ color: 'var(--brand-text)' }}>
                km/h vs mph guide
              </Link>
              ,{' '}
              <Link href="/guides/speed-units-explained" className="font-medium underline" style={{ color: 'var(--brand-text)' }}>
                speed units overview
              </Link>
              , or launch the{' '}
              <Link href="/speedometer" className="font-medium underline" style={{ color: 'var(--brand-text)' }}>
                live GPS Speedometer
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
