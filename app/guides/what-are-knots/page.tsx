import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { convert, formatConversion, formatFixed } from '@/lib/conversion-engine';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Learn what a knot is, how the 16th-century chip log worked, why sailors and pilots use nautical miles per hour, and exact conversions to km/h, mph, and m/s.';

export const metadata: Metadata = buildPageMetadata({
  title: 'What Are Knots? Nautical Speed Unit, History & Conversion',
  description: PAGE_DESCRIPTION,
  path: '/guides/what-are-knots',
  type: 'article',
});

const KNOT_BENCHMARKS = [
  { label: 'Calm sailing breeze / harbor idle', knots: 5 },
  { label: 'Cruising sailboat hull speed', knots: 8 },
  { label: 'Cargo container vessel cruise', knots: 20 },
  { label: 'Gale-force wind (Beaufort 8)', knots: 35 },
  { label: 'Category 1 hurricane winds', knots: 64 },
  { label: 'Light aircraft cruise', knots: 120 },
  { label: 'Commercial jet airliner cruise', knots: 450 },
];

const FAQS = [
  {
    question: 'Why does 1 knot equal 1.852 km/h?',
    answer:
      'In 1929, the International Hydrographic Conference standardized the international nautical mile at exactly 1,852 meters—matching one arcminute (1/60th of a degree) of Earth latitude. One knot is defined as one nautical mile per hour.',
  },
  {
    question: 'What is the difference between knots and nautical miles?',
    answer:
      'A nautical mile measures distance (1.852 km), whereas a knot measures speed (1 nautical mile per hour). Saying "knots per hour" is redundant unless referring to acceleration.',
  },
  {
    question: 'How do you convert knots to mph and km/h?',
    answer:
      'Multiply knots by 1.852 to get exact km/h, or multiply knots by approximately 1.15078 (1.852 ÷ 1.609344) to get mph.',
  },
];

const REFERENCES = [
  {
    title: 'What is the difference between a nautical mile and a knot?',
    source: 'NOAA National Ocean Service',
    url: 'https://oceanservice.noaa.gov/facts/nautical-mile-knot.html',
    note: 'Explains the latitude arcminute definition of the nautical mile, nautical navigation, and the historical chip log',
  },
  {
    title: 'The International System of Units (SI Brochure, 9th ed.)',
    source: 'BIPM (International Bureau of Weights and Measures)',
    url: 'https://www.bipm.org/en/publications/si-brochure',
    note: 'Documents the non-SI definitions of the international nautical mile (1,852 m) and knot (1,852 / 3,600 m/s) adopted following the 1929 conference',
  },
  {
    title: 'Wind Speed Unit Converter',
    source: 'NOAA National Weather Service',
    url: 'https://www.weather.gov/epz/wxcalc_windconvert',
    note: 'Meteorological speed conversions across knots, mph, km/h, and m/s',
  },
];

export default function WhatAreKnotsPage() {
  return (
    <GuideLayout
      breadcrumbLabel="What Are Knots"
      path="/guides/what-are-knots"
      title="What Are Knots? Nautical Speed Unit Explained"
      headline="What Are Knots? Speed Unit Explained"
      lead="Why do ships, weather agencies, and aircraft still measure speed in knots instead of km/h or mph? Explore the geometry of Earth’s latitude and exact conversion formulas."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Convert Knots in Real Time"
      ctaDescription="Switch seamlessly between knots, km/h, mph, and m/s with exact nautical calculations."
      ctaHref="/speed-converter/knots-to-kmh"
      ctaLabel="Knots to km/h Converter →"
      secondaryCtaHref="/speed-converter/knots-to-mph"
      secondaryCtaLabel="Knots to mph Converter"
      relatedLinks={[
        { href: '/speed-converter/knots-to-kmh', label: 'Knots to km/h Converter' },
        { href: '/speed-converter/knots-to-mph', label: 'Knots to mph Converter' },
        { href: '/speed-converter/mps-to-knots', label: 'm/s to Knots Converter' },
        { href: '/guides/speed-units-explained', label: 'Speed Units Explained' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Exact Definition</p>
        <p>
          <strong>1 knot</strong> = <strong>1 nautical mile per hour</strong> = <strong>1.852 km/h</strong> (exact) ≈ <strong>1.15078 mph</strong> ≈ <strong>0.514444 m/s</strong>.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Origin of the Chip Log</h2>
        <p className="mb-3">
          In the 16th century, mariners measured ship speed by tossing a wooden plank (a <em>chip log</em>) attached to a knotted rope off the stern. As the ship sailed forward, the line unspooled freely while a sailor timed a 28-second sandglass.
        </p>
        <p>
          Knots were tied along the line every 47 feet 3 inches (14.4 meters). Because 28 seconds is 1/128.57th of an hour and 47.25 feet is roughly 1/128.57th of a nautical mile (6,076 ft), counting how many knots slipped through the sailor’s fingers directly revealed the ship’s speed in nautical miles per hour—hence &ldquo;knots.&rdquo;
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Why Navigation Still Depends on Knots</h2>
        <p className="mb-3">
          Navigation charts divide Earth’s sphere into 360 degrees of latitude and longitude, with each degree split into 60 arcminutes. One arcminute of latitude along a meridian equals roughly 1,852 meters—one nautical mile.
        </p>
        <p>
          A vessel or aircraft cruising at 20 knots covers 20 nautical miles—exactly 20 minutes (one-third of a degree) of latitude—every hour. Converting charts into statute miles or kilometers would require awkward decimal factors at every waypoint.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Worked Conversion Examples</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>20 knots to km/h:</strong> 20 × 1.852 = <strong>{formatConversion(convert(20, 'knots', 'kmh'), 4)} km/h</strong> ({formatConversion(convert(20, 'knots', 'mph'), 4)} mph).
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>100 knots to km/h:</strong> 100 × 1.852 = <strong>{formatConversion(convert(100, 'knots', 'kmh'), 4)} km/h</strong> ({formatConversion(convert(100, 'knots', 'mph'), 4)} mph).
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>450 knots to km/h:</strong> 450 × 1.852 = <strong>{formatConversion(convert(450, 'knots', 'kmh'), 4)} km/h</strong> ({formatFixed(convert(450, 'knots', 'mph'), 2)} mph).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Marine, Wind &amp; Aviation Speed Reference</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Example</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>Knots</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>km/h</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>mph</th>
              </tr>
            </thead>
            <tbody>
              {KNOT_BENCHMARKS.map((item, i) => (
                <tr key={item.label} style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}>
                  <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{item.label}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{item.knots} kt</td>
                  <td className="px-4 py-2.5 text-right tabular-nums font-semibold" style={{ color: 'var(--brand-text)' }}>
                    {formatConversion(convert(item.knots, 'knots', 'kmh'), 4)} km/h
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    {formatFixed(convert(item.knots, 'knots', 'mph'), 2)} mph
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs mt-3" style={{ color: 'var(--text-tertiary)' }}>
          Boating on open water? Open our{' '}
          <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
            GPS Speedometer
          </Link>{' '}
          and select the <strong>knots</strong> unit tab to track Speed Over Ground.
        </p>
      </section>
    </GuideLayout>
  );
}
