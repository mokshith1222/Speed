import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Understand GPS position accuracy vs. GPS speed accuracy, what official GPS.gov standards specify, why multipath degrades readings, and how to improve browser velocity tracking.';

export const metadata: Metadata = buildPageMetadata({
  title: 'How Accurate Is GPS Speed? — Error Ranges & Testing Tips',
  description: PAGE_DESCRIPTION,
  path: '/guides/how-accurate-is-gps-speed',
  type: 'article',
});

const FAQS = [
  {
    question: 'Why does GPS speed sometimes jump while I am standing still?',
    answer:
      'Near buildings or indoors, reflected satellite signals (multipath error) shift your apparent position by a few meters each second. Good speedometers apply a stationary threshold around 1 km/h (0.28 m/s) to filter out resting drift.',
  },
  {
    question: 'Does dual-frequency GPS (L1 + L5) improve phone speed readings?',
    answer:
      'Yes. Modern smartphones supporting dual-frequency GNSS reject reflected multipath signals much better in city centers, tightening both position and velocity error margins.',
  },
  {
    question: 'Is GPS speed accurate on trains, boats, and airplanes?',
    answer:
      'On boats with clear sky view, GPS speed is highly accurate relative to the ground (Speed Over Ground). On trains or aircraft, metal fuselages can block signals unless you sit directly beside a window.',
  },
];

const REFERENCES = [
  {
    title: 'GPS Accuracy',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-accuracy',
    note: 'Reports typical 4.9 m (16 ft) open-sky smartphone horizontal position accuracy and explains degradation near buildings, bridges, and trees',
  },
  {
    title: 'GPS Performance (SPS Signal-in-Space Accuracy)',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-performance',
    note: 'Documents the GPS Standard Positioning Service Signal-in-Space velocity error commitment (≤ 0.2 m/s, 95% any axis) as distinct from device-level receiver factors',
  },
  {
    title: 'Raw GNSS Measurements (Dual-Frequency L1 + L5)',
    source: 'Android Developers',
    url: 'https://developer.android.com/develop/sensors-and-location/sensors/gnss',
    note: 'Documents how dual-frequency GNSS receivers improve multipath rejection and velocity estimation on modern smartphones',
  },
  {
    title: 'Geolocation API Specification',
    source: 'W3C',
    url: 'https://www.w3.org/TR/geolocation/',
    note: 'Defines GeolocationCoordinates.accuracy (95% confidence horizontal error in meters) and speed',
  },
];

export default function HowAccurateIsGpsSpeedPage() {
  return (
    <GuideLayout
      breadcrumbLabel="GPS Speed Accuracy"
      path="/guides/how-accurate-is-gps-speed"
      title="How Accurate Is GPS Speed?"
      headline="How Accurate Is GPS Speed?"
      lead="GPS position accuracy and GPS speed accuracy are different measurements. Learn what official standards specify, why readings vary by environment, and how to minimize drift."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Check Live Signal Accuracy"
      ctaDescription="Our GPS speedometer displays real-time GPS accuracy in meters alongside your smoothed ground speed."
      secondaryCtaHref="/guides/phone-as-speedometer"
      secondaryCtaLabel="Phone Setup Guide"
      relatedLinks={[
        { href: '/guides/how-gps-speed-works', label: 'How GPS Speed Works' },
        { href: '/guides/gps-speed-vs-car-speedometer', label: 'GPS vs Car Speedometer' },
        { href: '/guides/speedometer-accuracy', label: 'Speedometer Accuracy' },
        { href: '/speed-converter/kmh-to-mph', label: 'km/h to mph Converter' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Quick Answer</p>
        <p>
          <strong>GPS.gov&apos;s 4.9 m (16 ft)</strong> open-sky figure describes smartphone <strong>horizontal position accuracy</strong>, not speed accuracy. For velocity, the GPS Standard Positioning Service (SPS) Signal-in-Space standard specifies a broadcast velocity accuracy commitment of <strong>≤ 0.2 m/s (95%, any axis)</strong>. In real-world use on a smartphone browser, actual speed error depends on whether the device provides hardware Doppler velocity (<code>coords.speed</code>) or falls back to position-delta math, as well as multipath reflections near buildings, tree cover, and acceleration.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Position Accuracy vs. Speed Accuracy</h2>
        <p className="mb-3">
          It is important not to confuse <strong>position accuracy</strong> (where you are on a map) with <strong>speed accuracy</strong> (how fast you are moving):
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Horizontal position accuracy:</strong> GPS.gov states that GPS-enabled smartphones are typically accurate to within a <strong>4.9 m (16 ft) radius</strong> under open sky, and that accuracy worsens near buildings, bridges, and trees.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Speed (velocity) accuracy:</strong> Dedicated GNSS chipsets estimate velocity mainly from satellite <strong>Doppler frequency shifts</strong> rather than subtracting two noisy map coordinates. While the GPS SPS Signal-in-Space specification commits to <strong>≤ 0.2 m/s</strong> (95% velocity error, any axis) for the satellite broadcast signal, consumer phone performance varies with antenna design, multipath reflections, and software smoothing—and degrades further if a browser lacks native <code>coords.speed</code> and must fall back to position-delta calculations.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>How Different Environments Affect Position &amp; Speed</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Environment</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Typical Speed Reading Behavior</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Horizontal Position Impact</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Open highway / water (clear sky)', 'Best conditions for steady Doppler velocity with minimal multipath', 'Smartphone open-sky benchmark ~4.9 m radius (GPS.gov)'],
                ['Suburban roads (low buildings)', 'Generally stable at steady speed; minor smoothing lag on turns', 'Moderate degradation near structures'],
                ['Dense forest / tree canopy', 'Signal attenuation increases velocity jitter and noise', 'Degraded position accuracy under foliage'],
                ['Urban canyon (skyscrapers)', 'Multipath reflections can cause brief speed spikes or lag', 'Significantly degraded near tall buildings'],
                ['Indoors (near windows)', 'Unreliable drift; false speed spikes even while stationary', 'Heavily degraded or cell/Wi-Fi fallback'],
                ['Tunnels / underground', 'No satellite velocity available', 'No GNSS lock'],
              ].map(([cond, speed, pos], i) => (
                <tr key={cond} style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}>
                  <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{cond}</td>
                  <td className="px-4 py-2.5">{speed}</td>
                  <td className="px-4 py-2.5">{pos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Why Position Error Causes Speed Error in Fallback Mode</h2>
        <p>
          <strong>Worked example:</strong> Imagine a cyclist riding at exactly 20 km/h (5.56 m/s). If the browser falls back to position-delta math and two consecutive 1-second GPS coordinates have ±3 m of random scatter along the travel direction, the apparent distance covered in 1 second could read anywhere from 2.56 m to 8.56 m—swinging raw unsmoothed speed between 9.2 km/h and 30.8 km/h! That is why Doppler velocity and exponential moving average (EMA) smoothing are vital for readable speed gauges.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>6 Ways to Get Cleaner GPS Speed Readings</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong style={{ color: 'var(--text-primary)' }}>Keep clear sky overhead:</strong> Place your mounted phone near the windshield or handlebars rather than inside a glovebox or pocket.</li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Wait 15–30 seconds before moving:</strong> Give the GNSS receiver time to acquire satellites and settle accuracy below 15 meters.</li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Enable Precise Location:</strong> On iOS and Android, disable &ldquo;approximate location&rdquo; so the browser receives real GPS chip updates rather than Wi-Fi/cell triangulation.</li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Maintain steady speed for checks:</strong> Compare GPS against your dashboard only on flat, straight roads at constant cruise speed.</li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Watch the accuracy badge:</strong> Our{' '}
            <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
              GPS speedometer
            </Link>{' '}
            warns you whenever accuracy degrades above ±50 meters.
          </li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Avoid battery-saver throttling:</strong> Low-power modes on some phones reduce GPS polling frequency.</li>
        </ul>
      </section>
    </GuideLayout>
  );
}
