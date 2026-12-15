import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { convert, formatConversion } from '@/lib/conversion-engine';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Complete reference to km/h, mph, m/s, knots, and Mach: exact SI conversion factors, worked physics and road examples, and when each speed unit is used.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Speed Units Explained — km/h, mph, m/s, Knots & Mach',
  description: PAGE_DESCRIPTION,
  path: '/guides/speed-units-explained',
  type: 'article',
});

const MATRIX_ROWS = [
  { unit: '1 km/h', from: 'kmh' as const },
  { unit: '1 mph', from: 'mph' as const },
  { unit: '1 knot', from: 'knots' as const },
  { unit: '1 m/s', from: 'ms' as const },
];

const FAQS = [
  {
    question: 'What is the SI standard unit for speed?',
    answer:
      'Meters per second (m/s) is the official International System (SI) derived unit of speed. All other fixed speed units can be defined mathematically relative to m/s.',
  },
  {
    question: 'Why does Mach change with altitude and temperature while km/h does not?',
    answer:
      'Mach is a dimensionless ratio comparing an object’s speed to the local speed of sound. Because sound travels faster in warm air (around 343 m/s or 1,235 km/h at 20°C sea level) and slower in cold high-altitude air (around 295 m/s or 1,062 km/h at 11 km altitude), Mach 1 does not represent a single fixed km/h number.',
  },
  {
    question: 'Which speed unit is the largest?',
    answer:
      'For an identical numerical value (1 unit), 1 m/s (3.6 km/h) is larger than 1 knot (1.852 km/h), which is larger than 1 mph (1.609344 km/h), which is larger than 1 km/h.',
  },
];

const REFERENCES = [
  {
    title: 'The International System of Units (SI Brochure, 9th ed.)',
    source: 'BIPM (International Bureau of Weights and Measures)',
    url: 'https://www.bipm.org/en/publications/si-brochure',
    note: 'Authoritative SI definition of meters per second (m/s) and accepted non-SI units (nautical mile and knot)',
  },
  {
    title: 'NIST Special Publication 811 — Guide for the Use of the International System of Units (SI)',
    source: 'National Institute of Standards and Technology (NIST)',
    url: 'https://www.nist.gov/pml/special-publication-811',
    note: 'Exact conversion factors: 1 mile = 1,609.344 m and 1 nautical mile = 1,852 m',
  },
  {
    title: 'What is the difference between a nautical mile and a knot?',
    source: 'NOAA National Ocean Service',
    url: 'https://oceanservice.noaa.gov/facts/nautical-mile-knot.html',
    note: 'Defines nautical miles per hour for marine and aviation navigation',
  },
  {
    title: 'Speed limits',
    source: 'GOV.UK (UK Government)',
    url: 'https://www.gov.uk/speed-limits',
    note: 'Official UK road speed limits in miles per hour (mph)',
  },
  {
    title: '49 CFR § 571.101 (FMVSS 101 — Controls and Displays)',
    source: 'U.S. Electronic Code of Federal Regulations (eCFR)',
    url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.101',
    note: 'Official U.S. requirement for mph speedometer displays',
  },
];

export default function SpeedUnitsExplainedPage() {
  return (
    <GuideLayout
      breadcrumbLabel="Speed Units Explained"
      path="/guides/speed-units-explained"
      title="Speed Units Explained — km/h, mph, m/s, Knots & Mach"
      headline="Speed Units Explained: km/h, mph, m/s, Knots &amp; Mach"
      lead="Different industries and countries measure speed differently. Here is how road, marine, aviation, and scientific units relate mathematically."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Convert Any Speed Unit Instantly"
      ctaDescription="Jump straight to our multi-unit speed converter or test live velocity with GPS."
      ctaHref="/speed-converter"
      ctaLabel="Open Speed Converter →"
      secondaryCtaHref="/speedometer"
      secondaryCtaLabel="GPS Speedometer"
      relatedLinks={[
        { href: '/speed-converter/kmh-to-mph', label: 'km/h to mph' },
        { href: '/speed-converter/mph-to-kmh', label: 'mph to km/h' },
        { href: '/speed-converter/knots-to-kmh', label: 'Knots to km/h' },
        { href: '/speed-converter/mps-to-kmh', label: 'm/s to km/h' },
        { href: '/guides/kmh-vs-mph', label: 'km/h vs mph' },
        { href: '/guides/what-are-knots', label: 'What Are Knots?' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Quick Overview</p>
        <p>
          <strong>km/h (kph)</strong> and <strong>mph</strong> dominate road transportation; <strong>knots</strong> govern ships, aircraft, and marine weather; <strong>m/s</strong> is the scientific SI standard; and <strong>Mach</strong> measures supersonic flight relative to the local speed of sound.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>The Four Core Fixed Speed Units</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--brand-text)' }}>km/h (Kilometers per Hour)</h3>
            <p className="mb-2">Standard metric road unit used in over 180 countries (often written kph or kmh). 1 km/h = 1,000 m / 3,600 s ≈ 0.2778 m/s.</p>
            <Link href="/speed-converter/kmh-to-mph" className="text-xs font-medium underline" style={{ color: 'var(--brand-text)' }}>
              Convert km/h to mph →
            </Link>
          </div>
          <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--brand-text)' }}>mph (Miles per Hour)</h3>
            <p className="mb-2">Imperial road unit in the US and UK. 1 international mile = 1,609.344 m, so 1 mph = 1.609344 km/h = 0.44704 m/s exact.</p>
            <Link href="/speed-converter/mph-to-kmh" className="text-xs font-medium underline" style={{ color: 'var(--brand-text)' }}>
              Convert mph to km/h →
            </Link>
          </div>
          <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--brand-text)' }}>Knots (Nautical Miles per Hour)</h3>
            <p className="mb-2">Aviation and marine standard tied to Earth’s latitude geometry. 1 knot = 1.852 km/h exact ≈ 1.15078 mph.</p>
            <Link href="/speed-converter/knots-to-kmh" className="text-xs font-medium underline" style={{ color: 'var(--brand-text)' }}>
              Convert knots to km/h →
            </Link>
          </div>
          <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--brand-text)' }}>m/s (Meters per Second)</h3>
            <p className="mb-2">The SI base unit for physics, fluid dynamics, and browser GPS sensors. 1 m/s = 3.6 km/h exact ≈ 2.23694 mph.</p>
            <Link href="/speed-converter/mps-to-kmh" className="text-xs font-medium underline" style={{ color: 'var(--brand-text)' }}>
              Convert m/s to km/h →
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>What About Mach Numbers?</h2>
        <p>
          In aerodynamics and high-speed aviation, <strong>Mach</strong> expresses speed as a ratio relative to the local speed of sound rather than a fixed distance per time. At standard sea-level dry air (20°C / 68°F), Mach 1 equals roughly <strong>343 m/s</strong>, <strong>1,235 km/h</strong>, or <strong>767 mph</strong>. At commercial cruising altitude near the tropopause (around 36,000 ft / 11 km, −56.5°C in the International Standard Atmosphere), sound slows to roughly 295 m/s, so Mach 0.85 corresponds to approximately 903 km/h (488 knots). Because Mach varies with atmospheric temperature, our interactive calculator focuses on exact fixed-ratio units (km/h, mph, knots, m/s).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Complete Unit Conversion Matrix</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Base Unit</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>km/h</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>mph</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>knots</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>m/s</th>
              </tr>
            </thead>
            <tbody>
              {MATRIX_ROWS.map((row, i) => (
                <tr key={row.unit} style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}>
                  <td className="px-4 py-2.5 font-semibold" style={{ color: 'var(--text-primary)' }}>{row.unit}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{formatConversion(convert(1, row.from, 'kmh'), 4)}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{formatConversion(convert(1, row.from, 'mph'), 4)}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{formatConversion(convert(1, row.from, 'knots'), 4)}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{formatConversion(convert(1, row.from, 'ms'), 4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </GuideLayout>
  );
}
