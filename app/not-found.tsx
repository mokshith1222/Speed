import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-main max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-text)' }}>
          404 — Page Not Found
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-base mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          The link may be outdated or misspelled. Jump directly to our GPS speedometer, speed converters, or educational guides below.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/speed-converter/kmh-to-mph"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold no-underline"
            style={{ backgroundColor: 'var(--brand-primary)', color: '#000' }}
          >
            km/h to mph Converter
          </Link>
          <Link
            href="/speed-converter/mph-to-kmh"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold no-underline"
            style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
          >
            mph to km/h Converter
          </Link>
          <Link
            href="/speedometer"
            className="px-5 py-2.5 rounded-xl text-sm font-medium no-underline"
            style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
          >
            GPS Speedometer
          </Link>
          <Link
            href="/guides"
            className="px-5 py-2.5 rounded-xl text-sm font-medium no-underline"
            style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
          >
            Guides
          </Link>
        </div>
      </div>
    </section>
  );
}
