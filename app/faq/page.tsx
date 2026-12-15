import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, createBreadcrumbSchema, createFaqSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'FAQ — Frequently Asked Questions',
  description:
    'Answers to common questions about GPS speedometers, speed accuracy, km/h (kph) and mph conversions, browser privacy, and supported devices.',
  path: '/faq',
});

const FAQ_SECTIONS = [
  {
    title: 'GPS Speedometer',
    items: [
      {
        q: 'How does the GPS speedometer work?',
        a: 'Our speedometer uses your device’s built-in GPS sensor via the browser Geolocation API to measure ground velocity and calculate position changes over time. All processing happens locally on your device.',
      },
      {
        q: 'How accurate is GPS speed?',
        a: 'Under open skies outdoors, GPS speed is typically accurate within ±0.5–2 km/h. Accuracy degrades near tall buildings, inside tunnels, under dense tree cover, or indoors. GPS is often closer to true speed than car dashboards calibrated to read 2–5% high.',
      },
      {
        q: 'Does it work on all devices?',
        a: 'It works on modern smartphones, tablets, and laptops equipped with GPS/location hardware running Chrome, Safari, Firefox, or Edge. Desktops without location sensors cannot track live GPS speed.',
      },
      {
        q: 'Does it need internet?',
        a: 'An internet connection is required to load the webpage initially. Once loaded, GPS satellite signals do not require mobile data, though the browser tab must stay open.',
      },
      {
        q: 'Why does it show 0 speed?',
        a: 'Common reasons include: (1) location permission has not been granted, (2) you are stationary, (3) the GPS chipset needs 10–30 seconds outdoors to lock on, or (4) you are indoors with weak satellite reception.',
      },
      {
        q: 'Does it work in the background?',
        a: 'No. Browser security restrictions pause JavaScript geolocation updates if you switch tabs or lock your screen. Keeping the tab visible activates Screen Wake Lock on supported devices.',
      },
      {
        q: 'Will it drain my battery?',
        a: 'Continuous GPS polling and keeping the screen active consume more battery than regular browsing. For longer trips, keep your device plugged into power.',
      },
    ],
  },
  {
    title: 'Speed Units & Conversion',
    items: [
      {
        q: 'What is the difference between km/h, kph, and mph?',
        a: 'km/h (also written kph or kmh) stands for kilometers per hour and is standard across most of the world. mph stands for miles per hour and is used primarily in the US and UK. By exact definition, 1 mph = 1.609344 km/h.',
      },
      {
        q: 'What is a knot?',
        a: 'A knot equals one international nautical mile per hour (exactly 1.852 km/h, or approximately 1.15078 mph). It is the standard unit in maritime navigation, aviation, and marine weather.',
      },
      {
        q: 'What is m/s used for?',
        a: 'm/s (meters per second) is the SI derived unit for speed, standard in physics, engineering, meteorology, and browser GPS APIs. 1 m/s equals exactly 3.6 km/h.',
      },
      {
        q: 'Are the speed conversions exact?',
        a: 'Yes. Every calculator and quick reference table on this site computes directly from exact SI and international unit definitions (1 mph = 1.609344 km/h, 1 knot = 1.852 km/h, 1 m/s = 3.6 km/h).',
      },
    ],
  },
  {
    title: 'Privacy & Safety',
    items: [
      {
        q: 'Is my GPS location stored or uploaded?',
        a: 'No. All GPS coordinates and speed calculations stay in your browser memory and are never transmitted to or stored on our servers.',
      },
      {
        q: 'Is it safe to use while driving?',
        a: 'Never interact with your phone or computer while driving. Mount your device safely before starting a trip, have a passenger adjust settings, and rely on your vehicle’s certified speedometer for traffic compliance.',
      },
      {
        q: 'Can I trust GPS speed instead of my vehicle speedometer?',
        a: 'GPS speed is a useful reference on open roads, but it is an uncertified estimate subject to signal dropouts in tunnels or cities. It must not replace legally required vehicle instrumentation.',
      },
    ],
  },
];

export default function FAQPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ]);

  const faqSchema = createFaqSchema(
    FAQ_SECTIONS.flatMap((section) =>
      section.items.map((item) => ({ question: item.q, answer: item.a }))
    )
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      <section className="py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
            Frequently Asked Questions
          </h1>
          <p className="text-base mb-10" style={{ color: 'var(--text-secondary)' }}>
            Common questions about our GPS speedometer, exact speed conversion math, privacy, and safe usage.
          </p>

          {FAQ_SECTIONS.map((section) => (
            <div key={section.title} className="mb-10">
              <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.items.map((faq) => (
                  <details
                    key={faq.q}
                    className="rounded-xl border group"
                    style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}
                  >
                    <summary
                      className="px-5 py-4 cursor-pointer text-sm font-medium list-none flex items-center justify-between"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {faq.q}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="shrink-0 ml-2 transition-transform group-open:rotate-180"
                        style={{ color: 'var(--text-tertiary)' }}
                        aria-hidden="true"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="px-5 pb-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* Links */}
          <div className="mt-12 rounded-xl p-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Explore Tools &amp; Support
            </h2>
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
                href="/guides"
                className="px-4 py-2 rounded-lg text-sm font-medium no-underline"
                style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
              >
                Read Our Guides
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 rounded-lg text-sm font-medium no-underline"
                style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
