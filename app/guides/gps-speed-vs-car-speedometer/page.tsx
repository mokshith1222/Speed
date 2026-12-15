import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Compare GPS speed and your car speedometer. Learn the UN ECE calibration rules, wheel RPM math, worked tire-wear examples, and when each reading is more reliable.';

export const metadata: Metadata = buildPageMetadata({
  title: 'GPS Speed vs Car Speedometer — Which Is More Accurate?',
  description: PAGE_DESCRIPTION,
  path: '/guides/gps-speed-vs-car-speedometer',
  type: 'article',
});

const FAQS = [
  {
    question: 'Why does my car say 105 km/h when GPS says 100 km/h?',
    answer:
      'Automakers calibrate speedometers slightly high so manufacturing tolerances and tire wear never cause the dashboard to under-report your speed and break legal regulations.',
  },
  {
    question: 'If I change tire size, will my GPS speed still be accurate?',
    answer:
      'Yes. Larger or smaller tires change how far your car moves per wheel revolution, shifting your dashboard readout, while GPS measures true distance over the ground regardless of tire size.',
  },
  {
    question: 'Can I rely on a phone GPS speedometer instead of my car dashboard?',
    answer:
      'No. GPS loses signal in tunnels and under bridges and updates slightly slower than wheel sensors. Use GPS as a secondary reference only, and obey traffic laws using your vehicle’s certified instrumentation.',
  },
];

const REFERENCES = [
  {
    title: 'UN Regulation No. 39 — Speedometer and odometer equipment (CELEX:42010X0513(03))',
    source: 'UNECE / EUR-Lex Official Journal',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:42010X0513(03)',
    note: 'Establishes anti-underreading limits, including 0 ≤ V1 − V2 ≤ 0.1 V2 + 6 km/h for passenger cars (category M) and goods vehicles (category N)',
  },
  {
    title: 'SAE J1226: Electric Speedometer Specification – On Road',
    source: 'SAE International',
    url: 'https://www.sae.org/standards/content/j1226_201108/',
    note: 'Stabilized North American industry standard specifying electronic speedometer calibration tolerances and positive bias',
  },
  {
    title: '49 CFR § 571.101 (FMVSS 101 — Controls and Displays)',
    source: 'U.S. Electronic Code of Federal Regulations (eCFR)',
    url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.101',
    note: 'U.S. federal requirements for speedometer visibility and miles per hour (mph) labeling',
  },
  {
    title: 'GPS Accuracy',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-accuracy',
    note: 'Documents typical 4.9 m (16 ft) open-sky smartphone horizontal position accuracy and degradation near buildings, bridges, and trees',
  },
  {
    title: 'GPS Performance (SPS Signal-in-Space Accuracy)',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-performance',
    note: 'States GPS Standard Positioning Service Signal-in-Space velocity error commitment (≤ 0.2 m/s, 95% any axis) distinct from consumer receiver/environment errors',
  },
];

export default function GpsVsCarPage() {
  return (
    <GuideLayout
      breadcrumbLabel="GPS vs Car Speedometer"
      path="/guides/gps-speed-vs-car-speedometer"
      title="GPS Speed vs Car Speedometer — Which Is More Accurate?"
      headline="GPS Speed vs Car Speedometer — Which Is More Accurate?"
      lead="Your car’s dashboard speedometer almost always reads slightly higher than a GPS readout. Here is the engineering and legal reason why—and where GPS falls short."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Compare Your Car Dashboard Safely"
      ctaDescription="Have a passenger check our browser GPS speedometer on an open highway to measure your vehicle’s calibration offset."
      secondaryCtaHref="/guides/speedometer-accuracy"
      secondaryCtaLabel="Read Accuracy Guide"
      relatedLinks={[
        { href: '/guides/speedometer-accuracy', label: 'Speedometer Accuracy' },
        { href: '/guides/how-accurate-is-gps-speed', label: 'How Accurate Is GPS Speed?' },
        { href: '/speed-converter/kmh-to-mph', label: 'km/h to mph Converter' },
        { href: '/speed-converter/mph-to-kmh', label: 'mph to km/h Converter' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Quick Answer</p>
        <p>
          On steady, straight highways under clear sky, GPS speed is often closer to true ground speed than a vehicle dashboard because automakers legally calibrate speedometers with an intentional positive buffer so they never under-read. However, dashboard speedometers respond instantaneously and keep working inside tunnels, and GPS velocity accuracy depends on clear sky visibility and device hardware.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>How Vehicle Speedometers Calculate Speed</h2>
        <p className="mb-3">
          Modern vehicles count pulses from transmission or ABS wheel-speed sensors and multiply wheel revolutions per minute (RPM) by the factory tire circumference:
        </p>
        <div className="rounded-lg p-4 text-sm font-mono mb-3" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
          Speed (km/h) = (Wheel RPM × Tire Circumference in meters × 60) ÷ 1,000
        </div>
        <p>
          <strong>Worked example:</strong> If a tire has a 2.05 m rolling circumference and rotates at 800 RPM, the true road speed is (800 × 2.05 × 60) ÷ 1,000 = <strong>98.4 km/h</strong> (61.14 mph). If tread wear reduces circumference by 2% to 2.009 m, actual speed drops to 96.43 km/h even while the car still thinks you are traveling at 98.4 km/h.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Why Regulations Force Speedometers to Read High</h2>
        <p className="mb-3">
          Under UN ECE Regulation No. 39 (adopted across Europe, the UK, Australia, and many Asian markets), a vehicle speedometer may never display less than actual road speed. For passenger cars and commercial vehicles (UN categories M and N), the legal tolerance band is:
        </p>
        <div className="rounded-lg p-4 text-sm font-mono mb-3" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
          0 ≤ (Indicated Speed − Actual Speed) ≤ 0.1 × Actual Speed + 6 km/h
        </div>
        <p>
          (Light two- and three-wheeled mopeds in categories L1 and L2 use a +4 km/h constant, while motorcycles in categories L3–L5 use +8 km/h.) At a true ground speed of 100 km/h (62.14 mph), a legal passenger-car dashboard may read anywhere between 100 km/h and 116 km/h. Most automakers target a deliberate +2% to +5% buffer (reading roughly 102–105 km/h) so low tire pressure or replacement tires never cause an illegal under-read. In North America, where FMVSS 101 regulates display rules without a fixed federal accuracy formula, automakers have similarly followed SAE J1226 positive-bias guidelines.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Side-by-Side Comparison</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Aspect</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Car Speedometer</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>GPS Speedometer</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Measurement basis', 'Wheel / transmission rotation', 'Satellite Doppler & position'],
                ['Steady highway accuracy', 'Usually reads high (positive UN R39 / SAE bias)', 'Close to true ground speed under clear sky; degrades with multipath or blockage'],
                ['Affected by tire size/wear', 'Yes', 'No'],
                ['Works in tunnels & garages', 'Yes (always available)', 'No (needs sky view)'],
                ['Acceleration response', 'Instantaneous', '0.5–2 second smoothing lag'],
                ['Legal certification', 'Approved vehicle instrument', 'Informational estimate only'],
              ].map(([aspect, car, gps], i) => (
                <tr key={aspect} style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}>
                  <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{aspect}</td>
                  <td className="px-4 py-2.5">{car}</td>
                  <td className="px-4 py-2.5">{gps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Practical Takeaway</h2>
        <p>
          When cruising steadily on an open road, GPS tells you your true ground velocity—useful when checking whether aftermarket tires threw off your odometer or translating between{' '}
          <Link href="/speed-converter/kmh-to-mph" className="underline" style={{ color: 'var(--brand-text)' }}>
            km/h and mph
          </Link>
          . During city driving, tunnels, and rapid braking, rely on your vehicle’s built-in dashboard.
        </p>
      </section>
    </GuideLayout>
  );
}
