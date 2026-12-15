import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Speed, GPS & Unit Conversion Guides',
  description:
    'Read original technical guides explaining GPS speed measurement, car speedometer calibration, km/h vs mph conversion math, nautical knots, and speed units.',
  path: '/guides',
});

const GUIDES = [
  {
    slug: 'how-gps-speed-works',
    title: 'How GPS Speed Measurement Works',
    excerpt: 'Understand satellite Doppler shifts, trilateration, and how browsers calculate live ground speed.',
    category: 'GPS Speed',
  },
  {
    slug: 'gps-speed-vs-car-speedometer',
    title: 'GPS Speed vs Car Speedometer — Which Is More Accurate?',
    excerpt: 'Why vehicle speedometers read 2–5% higher under UN ECE regulations, and when GPS beats wheel sensors.',
    category: 'GPS Speed',
  },
  {
    slug: 'how-accurate-is-gps-speed',
    title: 'How Accurate Is GPS Speed?',
    excerpt: 'Typical GPS error ranges across highways, suburbs, forests, and cities, plus practical accuracy tips.',
    category: 'GPS Speed',
  },
  {
    slug: 'phone-as-speedometer',
    title: 'How to Use Your Phone as a GPS Speedometer',
    excerpt: 'Step-by-step Android & iOS setup, mounting safety, wake-lock behavior, and browser vs app trade-offs.',
    category: 'GPS Speed',
  },
  {
    slug: 'kmh-vs-mph',
    title: 'km/h vs mph — Formulas, Examples & Global Limits',
    excerpt: 'Regional road unit adoption, km/h (kph) to mph conversion formulas, worked examples, and benchmark chart.',
    category: 'Speed Units',
  },
  {
    slug: 'what-are-knots',
    title: 'What Are Knots? Nautical Speed Unit Explained',
    excerpt: 'History of the chip log, Earth latitude arcminute math, and exact conversions to km/h and mph.',
    category: 'Speed Units',
  },
  {
    slug: 'speed-units-explained',
    title: 'Speed Units Explained — km/h, mph, m/s, Knots & Mach',
    excerpt: 'Complete reference matrix covering road, marine, aviation, scientific SI, and aerospace speed units.',
    category: 'Speed Units',
  },
  {
    slug: 'speedometer-accuracy',
    title: 'Speedometer Accuracy — Mechanical, Digital & GPS Compared',
    excerpt: 'How factory gauges, OBD-II wheel sensors, tire diameter changes, and Doppler GPS compare.',
    category: 'Speedometers',
  },
];

export default function GuidesPage() {
  const categories = [...new Set(GUIDES.map((g) => g.category))];
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <section className="py-12 md:py-16">
        <div className="container-main">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--brand-text)' }}>
              Learn
            </p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
              Speed &amp; GPS Guides
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Original educational guides covering GPS speed physics, dashboard calibration, km/h (kph) and mph conversions, nautical knots, and measurement accuracy.
            </p>
          </div>

          {categories.map((category) => (
            <div key={category} className="mb-10">
              <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GUIDES.filter((g) => g.category === category).map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="rounded-xl p-5 no-underline transition-colors"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-primary)' }}
                  >
                    <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {guide.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {guide.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-12 rounded-xl p-6 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-primary)' }}>
            <h2 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              Jump Straight to Our Tools
            </h2>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Apply what you read with our real-time browser speedometer or exact unit converters.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/speedometer"
                className="px-4 py-2 rounded-lg text-sm font-semibold no-underline"
                style={{ backgroundColor: 'var(--brand-primary)', color: '#000' }}
              >
                GPS Speedometer
              </Link>
              <Link
                href="/speed-converter/kmh-to-mph"
                className="px-4 py-2 rounded-lg text-sm font-medium no-underline"
                style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
              >
                km/h to mph
              </Link>
              <Link
                href="/speed-converter/mph-to-kmh"
                className="px-4 py-2 rounded-lg text-sm font-medium no-underline"
                style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
              >
                mph to km/h
              </Link>
              <Link
                href="/speed-converter/knots-to-kmh"
                className="px-4 py-2 rounded-lg text-sm font-medium no-underline"
                style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
              >
                Knots to km/h
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
