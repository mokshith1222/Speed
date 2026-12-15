import type { Metadata } from 'next';
import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { buildPageMetadata } from '@/lib/seo';

const PAGE_DESCRIPTION =
  'Step-by-step guide to using your Android or iPhone as a free browser GPS speedometer. Covers precise location permissions, mounting safety, battery tips, and unit setup.';

export const metadata: Metadata = buildPageMetadata({
  title: 'How to Use Your Phone as a GPS Speedometer',
  description: PAGE_DESCRIPTION,
  path: '/guides/phone-as-speedometer',
  type: 'article',
});

const FAQS = [
  {
    question: 'Does a browser speedometer keep tracking if I lock my phone screen?',
    answer:
      'No. Web browsers pause JavaScript timers and geolocation listeners when a tab goes to the background or the screen locks. Keep the page open on screen (our speedometer automatically requests a Screen Wake Lock where supported).',
  },
  {
    question: 'Does a phone speedometer use cellular data while driving?',
    answer:
      'Only a tiny amount to load the page initially. Once loaded, GPS satellite signals work offline without cellular data, though keeping the browser tab open avoids reloading.',
  },
  {
    question: 'Which unit should I pick for cycling, boating, or driving?',
    answer:
      'Select km/h or mph for cars and bikes depending on your local road signs, knots for boating or sailing, and m/s for scientific or athletic speed tests.',
  },
];

const REFERENCES = [
  {
    title: 'Geolocation API Specification',
    source: 'W3C',
    url: 'https://www.w3.org/TR/geolocation/',
    note: 'Covers browser location permission prompts and enableHighAccuracy mode',
  },
  {
    title: 'Screen Wake Lock API',
    source: 'W3C',
    url: 'https://www.w3.org/TR/screen-wake-lock/',
    note: 'Standard browser API used to prevent the phone display from dimming or locking during active tracking',
  },
  {
    title: 'About privacy and Location Services in iOS, iPadOS, and watchOS',
    source: 'Apple Support',
    url: 'https://support.apple.com/en-us/102515',
    note: 'Explains Precise Location settings required for accurate browser GPS velocity on iPhone',
  },
  {
    title: 'GPS Accuracy',
    source: 'GPS.gov (U.S. Government)',
    url: 'https://www.gps.gov/gps-accuracy',
    note: 'Documents open-sky smartphone GNSS accuracy and signal obstructions inside vehicles',
  },
];

export default function PhoneAsSpeedometerPage() {
  return (
    <GuideLayout
      breadcrumbLabel="Phone as Speedometer"
      path="/guides/phone-as-speedometer"
      title="How to Use Your Phone as a GPS Speedometer"
      headline="How to Use Your Phone as a Speedometer"
      lead="Every modern smartphone includes a multi-constellation GNSS chip. Here is how to turn your phone into a reliable, instant browser speedometer without downloading an app."
      description={PAGE_DESCRIPTION}
      faqs={FAQS}
      references={REFERENCES}
      ctaTitle="Launch the Mobile GPS Speedometer"
      ctaDescription="Works directly in Safari and Chrome with analog gauge, digital HUD, and km/h, mph, knots, or m/s."
      secondaryCtaHref="/speed-converter/kmh-to-mph"
      secondaryCtaLabel="km/h to mph Converter"
      relatedLinks={[
        { href: '/guides/how-accurate-is-gps-speed', label: 'How Accurate Is GPS Speed?' },
        { href: '/guides/how-gps-speed-works', label: 'How GPS Speed Works' },
        { href: '/guides/kmh-vs-mph', label: 'km/h vs mph Guide' },
        { href: '/speed-converter/mph-to-kmh', label: 'mph to km/h Converter' },
      ]}
    >
      <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)' }}>
        <p className="font-semibold mb-1 text-sm" style={{ color: 'var(--brand-text)' }}>Quick Answer</p>
        <p>
          Open our{' '}
          <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
            online GPS Speedometer
          </Link>{' '}
          in Chrome or Safari, tap <strong>Start</strong>, allow precise location access, and securely mount your phone before moving. You can switch between km/h, mph, knots, and m/s in one tap.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Step-by-Step Setup</h2>
        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Open the tool before departing:</strong> Navigate to{' '}
            <Link href="/speedometer" className="underline" style={{ color: 'var(--brand-text)' }}>
              /speedometer
            </Link>{' '}
            while parked safely or on a bicycle stand.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Enable Precise Location:</strong> On iPhone, make sure <em>Precise Location</em> is switched ON for Safari/Chrome under Settings → Privacy &amp; Security → Location Services. On Android, verify Google Location Accuracy is enabled.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Mount securely with sky visibility:</strong> Use a rigid handlebar or dashboard cradle near the windshield. Never hold a phone while driving or riding.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Pick your gauge and unit:</strong> Choose between the classic analog dial or high-contrast digital display, and tap km/h, mph, knots, or m/s.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Tap Start and wait for lock:</strong> Allow 10–30 seconds outdoors for the status indicator to turn green (GPS Active).
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Browser Speedometer vs Native Apps</h2>
        <div className="rounded-xl overflow-x-auto border" style={{ borderColor: 'var(--border-primary)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Feature</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Browser Tool</th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>Native App</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Install & storage', 'Zero download, instant start', 'Requires app store install'],
                ['Privacy', 'No account or server tracking', 'Varies by app developer'],
                ['Steady-speed accuracy', '±1–2 km/h (uses device GNSS)', '±1–2 km/h (uses device GNSS)'],
                ['Screen awake mode', 'Supported via Wake Lock API', 'Supported'],
                ['Background logging', 'Requires active open tab', 'Can run with screen off'],
              ].map(([f, b, n], i) => (
                <tr key={f} style={{ borderTop: '1px solid var(--border-primary)', backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}>
                  <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{f}</td>
                  <td className="px-4 py-2.5">{b}</td>
                  <td className="px-4 py-2.5">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Battery, Heat &amp; Safety Checklist</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong style={{ color: 'var(--text-primary)' }}>Plug into USB power on long drives:</strong> Continuous GPS polling plus high screen brightness increases battery draw.</li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Avoid direct midday sun on dashboards:</strong> Smartphones can dim or pause charging if overheated behind glass; air-vent mounts help cool the device.</li>
          <li><strong style={{ color: 'var(--text-primary)' }}>Hands-free operation only:</strong> Start and configure the speedometer while stopped. Let a passenger manage controls if adjustments are needed.</li>
        </ul>
      </section>
    </GuideLayout>
  );
}
