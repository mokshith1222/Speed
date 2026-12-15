import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { convert, formatConversion, formatFixed } from '@/lib/conversion-engine';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Understand km/h (kph) vs mph: which countries use each unit, exact conversion formulas (1.609344), worked examples (30, 100, 150 km/h and 20, 60 mph), and road speed charts.';

export const metadata: Metadata = buildPageMetadata({
  title: 'km/h vs mph — Formulas, Examples & Global Speed Limits',
  description: PAGE_DESCRIPTION,
  path: '/guides/kmh-vs-mph',
  type: 'article',
});

const BENCHMARKS = [
  { situation: 'Low-speed neighborhood / shared street', kmh: 30 },
  { situation: 'Standard urban city limit', kmh: 50 },
  { situation: 'Rural two-lane highway', kmh: 80 },
  { situation: 'Expressway / divided highway', kmh: 100 },
  { situation: 'European motorway limit', kmh: 130 },
  { situation: 'High-speed rail / Autobahn cruising', kmh: 150 },
];

const FAQS = [
  {
    question: 'Why does the UK still use mph when Europe uses km/h?',
    answer:
      'Although the United Kingdom adopted metric measurements across much of trade and science, road traffic signage and speed limits remained in imperial miles and miles per hour to avoid the cost and confusion of replacing millions of road signs nationwide.',
  },
  {
    question: 'Are km/h, kmh, and kph all the same unit?',
    answer:
      'Yes. km/h is the official SI notation for kilometers per hour, while kph and kmh are widely used informal abbreviations in search queries, automotive specs, and speedometers.',
  },
  {
    question: 'What is 100 km/h in mph?',
    answer: `100 km/h equals ${formatConversion(convert(100, 'kmh', 'mph'), 4)} mph (${formatFixed(convert(100, 'kmh', 'mph'), 2)} mph rounded to two decimals).`,
  },
  {
    question: 'What is 60 mph in km/h?',
    answer: `60 mph equals ${formatConversion(convert(60, 'mph', 'kmh'), 4)} km/h (${formatFixed(convert(60, 'mph', 'kmh'), 2)} km/h rounded to two decimals).`,
  },
];

const REFERENCES = [
  {
    title: 'NIST Special Publication 811 — Guide for the Use of the International System of Units (SI)',
    source: 'National Institute of Standards and Technology (NIST)',
    url: 'https://www.nist.gov/pml/special-publication-811',
    note: 'Defines the international mile as exactly 1,609.344 meters (making 1 mph = 1.609344 km/h exact)',
  },
  {
    title: 'Metric / SI Unit Conversion Resources',
    source: 'NIST Office of Weights and Measures',
    url: 'https://www.nist.gov/pml/owm/metric-si/unit-conversion',
    note: 'Official U.S. conversion standards between customary and SI metric units',
  },
  {
    title: 'Speed limits',
    source: 'GOV.UK (UK Government)',
    url: 'https://www.gov.uk/speed-limits',
    note: 'Confirms official United Kingdom national speed limits in miles per hour (mph)',
  },
  {
    title: '49 CFR § 571.101 (FMVSS 101 — Controls and Displays)',
    source: 'U.S. Electronic Code of Federal Regulations (eCFR)',
    url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.101',
    note: 'Federal requirement for U.S. vehicle speedometers to indicate speed in miles per hour (mph)',
  },
];

export default function KmhVsMphPage() {
  return (
    <GuideLayout
      breadcrumbLabel="km/h vs mph"
      path="/guides/kmh-vs-mph"
      title="km/h vs mph — Formulas, Examples & Global Speed Limits"
      headline="km/h vs mph — Understanding Road Speed Units"
      lead="Most of the world measures road speeds in kilometers per hour (km/h, or kph), while the US and UK rely on miles per hour (mph). Here is how both systems compare and convert."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Convert Between km/h and mph Instantly"
      ctaDescription="Use our dedicated unit calculators for exact decimal results, preset speeds, and full reference tables."
      ctaHref="/speed-converter/kmh-to-mph"
      ctaLabel="km/h to mph Converter →"
      secondaryCtaHref="/speed-converter/mph-to-kmh"
      secondaryCtaLabel="mph to km/h Converter"
      relatedLinks={[
        { href: '/speed-converter/kmh-to-mph', label: 'km/h to mph Converter' },
        { href: '/speed-converter/mph-to-kmh', label: 'mph to km/h Converter' },
        { href: '/guides/speed-units-explained', label: 'Speed Units Explained' },
        { href: '/guides/gps-speed-vs-car-speedometer', label: 'GPS vs Car Speedometer' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Key Takeaway</p>
        <p>
          By international standard, <strong>1 mph = 1.609344 km/h</strong> exactly, and <strong>1 km/h ≈ 0.621371 mph</strong>. Note that <strong>km/h</strong>, <strong>kph</strong>, and <strong>kmh</strong> all refer to the same metric unit—kilometers per hour.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Where Each Unit Is Used</h2>
        <p className="mb-3">
          More than 90% of countries worldwide use <strong>km/h</strong> for traffic signs, vehicle dashboards, and highway regulations—including continental Europe, Canada, Australia, New Zealand, Japan, India, and Latin America.
        </p>
        <p>
          <strong>Miles per hour (mph)</strong> remains standard on public roads in the United States, the United Kingdom, Liberia, and several Caribbean nations and British Overseas Territories (such as Antigua and Barbuda, The Bahamas, Dominica, Grenada, and the Cayman Islands). Drivers traveling across borders (such as US–Canada or UK–France) frequently need to translate speed limits on the fly.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Exact Conversion Formulas &amp; Worked Examples</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <p className="font-semibold mb-1" style={{ color: 'var(--brand-text)' }}>km/h to mph</p>
            <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-primary)' }}>mph = km/h ÷ 1.609344</p>
            <ul className="space-y-1 text-xs">
              <li>32 km/h = {formatConversion(convert(32, 'kmh', 'mph'), 4)} mph ({formatFixed(convert(32, 'kmh', 'mph'), 2)} mph)</li>
              <li>150 km/h = {formatConversion(convert(150, 'kmh', 'mph'), 4)} mph ({formatFixed(convert(150, 'kmh', 'mph'), 2)} mph)</li>
            </ul>
          </div>
          <div className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <p className="font-semibold mb-1" style={{ color: 'var(--brand-text)' }}>mph to km/h</p>
            <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-primary)' }}>km/h = mph × 1.609344</p>
            <ul className="space-y-1 text-xs">
              <li>10 mph = {formatConversion(convert(10, 'mph', 'kmh'), 4)} km/h ({formatFixed(convert(10, 'mph', 'kmh'), 2)} km/h)</li>
              <li>45 mph = {formatConversion(convert(45, 'mph', 'kmh'), 4)} km/h ({formatFixed(convert(45, 'mph', 'kmh'), 2)} km/h)</li>
            </ul>
          </div>
        </div>
        <p>
          <strong>Mental math tip:</strong> Multiply mph by <strong>1.6</strong> to estimate km/h (e.g., 50 mph × 1.6 = 80 km/h; actual 80.47 km/h), or multiply km/h by <strong>0.6</strong> to estimate mph (e.g., 80 km/h × 0.6 = 48 mph; actual 49.71 mph).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Common Road Speed Comparison Table</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Typical Road Context</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>km/h (kph)</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>mph (Exact / 4 dec)</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>mph (2 dec)</th>
              </tr>
            </thead>
            <tbody>
              {BENCHMARKS.map((row, i) => {
                const mph = convert(row.kmh, 'kmh', 'mph');
                return (
                  <tr
                    key={row.kmh}
                    style={{
                      borderTop: '1px solid var(--border-primary)',
                      backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)',
                    }}
                  >
                    <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{row.situation}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{row.kmh} km/h</td>
                    <td className="px-4 py-2.5 text-right tabular-nums font-semibold" style={{ color: 'var(--brand-text)' }}>
                      {formatConversion(mph, 4)} mph
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{formatFixed(mph, 2)} mph</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs mt-3" style={{ color: 'var(--text-tertiary)' }}>
          Need to measure live road speed in either unit? Try our{' '}
          <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
            GPS Speedometer
          </Link>
          .
        </p>
      </section>
    </GuideLayout>
  );
}
