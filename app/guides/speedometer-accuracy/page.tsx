import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Detailed guide to mechanical, digital OBD-II, and GPS speedometer accuracy. Learn calibration laws (UN ECE R39 & SAE J1226), tire-diameter math, and real error margins.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Speedometer Accuracy — Mechanical, Digital & GPS Compared',
  description: PAGE_DESCRIPTION,
  path: '/guides/speedometer-accuracy',
  type: 'article',
});

const FAQS = [
  {
    question: 'Why does my digital dashboard speedometer still disagree with GPS?',
    answer:
      'Even digital instrument clusters read wheel-speed pulses from the vehicle’s transmission or ABS sensors and deliberately add a 2–5% positive safety buffer in software.',
  },
  {
    question: 'How much do larger aftermarket tires affect speedometer accuracy?',
    answer:
      'If a new tire has a 4% larger overall diameter than factory spec, your vehicle covers 4% more ground per rotation—meaning your speedometer will read roughly 4% lower than before unless recalibrated.',
  },
  {
    question: 'Is a GPS speedometer legally calibrated?',
    answer:
      'No. Browser and consumer GPS speedometers are uncertified informational estimates and cannot legally replace your vehicle’s approved dashboard speedometer.',
  },
];

const REFERENCES = [
  {
    title: 'UN Regulation No. 39 — Speedometer and odometer equipment (CELEX:42010X0513(03))',
    source: 'UNECE / EUR-Lex Official Journal',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:42010X0513(03)',
    note: 'Sets the legal speedometer error envelope (0 ≤ V1 − V2 ≤ 0.1 V2 + 6 km/h for category M passenger cars and category N goods vehicles)',
  },
  {
    title: 'SAE J1226: Electric Speedometer Specification – On Road',
    source: 'SAE International',
    url: 'https://www.sae.org/standards/content/j1226_201108/',
    note: 'Stabilized North American standard defining electric speedometer full-scale tolerance and allowed positive bias',
  },
  {
    title: 'GPS Accuracy',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-accuracy',
    note: 'Documents typical 4.9 m (16 ft) open-sky smartphone horizontal position accuracy and environmental interference factors',
  },
  {
    title: 'GPS Performance (SPS Signal-in-Space Accuracy)',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-performance',
    note: 'States the GPS Standard Positioning Service Signal-in-Space velocity commitment (≤ 0.2 m/s, 95% any axis), distinct from consumer smartphone multipath and smoothing effects',
  },
];

export default function SpeedometerAccuracyPage() {
  return (
    <GuideLayout
      breadcrumbLabel="Speedometer Accuracy"
      path="/guides/speedometer-accuracy"
      title="Speedometer Accuracy — Mechanical, Digital & GPS Compared"
      headline="Speedometer Accuracy: Mechanical, Digital &amp; GPS Compared"
      lead="How accurate are modern car dashboards compared with satellite GPS? Understand calibration rules, wheel-speed sensors, and tire-size effects."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Test Live Satellite Ground Speed"
      ctaDescription="See how your true GPS ground speed compares on open roads under clear sky."
      secondaryCtaHref="/guides/gps-speed-vs-car-speedometer"
      secondaryCtaLabel="GPS vs Car Guide"
      relatedLinks={[
        { href: '/guides/gps-speed-vs-car-speedometer', label: 'GPS vs Car Speedometer' },
        { href: '/guides/how-accurate-is-gps-speed', label: 'How Accurate Is GPS Speed?' },
        { href: '/guides/how-gps-speed-works', label: 'How GPS Speed Works' },
        { href: '/speed-converter/kmh-to-mph', label: 'km/h to mph Converter' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Key Summary</p>
        <p>
          Factory vehicle speedometers—whether analog needles or digital displays—typically over-report true speed by <strong>2% to 5%</strong> to satisfy legal anti-underreading mandates such as UN ECE Regulation No. 39 (which permits passenger-car displays to read up to <code>0.1 × actual + 6 km/h</code> above true speed, never below) and North American SAE J1226 positive-bias guidelines. Under clear skies at steady cruise speed, GNSS receivers using Doppler velocity measurements track true ground speed closely without tire-size or drivetrain bias, though real-world smartphone speed accuracy varies with satellite geometry, multipath reflections, and browser velocity support.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>How Each Type Measures Speed</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Mechanical eddy-current gauges:</strong> Older cars used a spinning flexible cable turning a magnet inside an aluminum cup against a hairspring. Spring tension and temperature caused noticeable drift (±4–8 km/h).
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Electronic / OBD-II wheel sensors:</strong> Modern vehicles count magnetic ABS tone-ring pulses at high resolution, reading accurate internal wheel speed—but instrument clusters usually apply an intentional positive firmware offset before displaying it to the driver.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Satellite GPS (GNSS):</strong> Measures Doppler frequency shift and position changes directly from atomic-clock satellites, unaffected by gear ratios, tire pressure, or tread wear.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Worked Tire-Size Error Example</h2>
        <p>
          Suppose a car leaves the factory with 205/55R16 tires (overall diameter ≈ 632 mm) and is swapped to 225/50R17 tires (diameter ≈ 657 mm)—a <strong>+3.96%</strong> circumference increase. When the dashboard reads 100 km/h (62.14 mph), the car is physically traveling nearly 104 km/h (64.62 mph) before considering factory buffer! Checking a{' '}
          <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
            GPS speedometer
          </Link>{' '}
          as a passenger on a steady highway immediately reveals whether a tire change canceled out the factory over-read margin.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Instrument Accuracy Comparison</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Instrument Type</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Typical Accuracy</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Primary Limitation</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Vintage Mechanical Cable', '±4–8 km/h', 'Cable wear, spring fatigue, tire circumference'],
                ['Modern Digital Cluster', '±2–4% high', 'Intentional safety offset & tire wear/size'],
                ['OBD-II Raw VSS Data', '±1–2% (factory tires)', 'Still depends on accurate tire diameter'],
                ['GPS Speedometer (GNSS)', 'Depends on sky view & chipset (SPS broadcast ≤ 0.2 m/s)', 'Requires open sky; multipath & smoothing lag'],
              ].map(([inst, acc, lim], i) => (
                <tr key={inst} style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}>
                  <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{inst}</td>
                  <td className="px-4 py-2.5">{acc}</td>
                  <td className="px-4 py-2.5">{lim}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </GuideLayout>
  );
}
