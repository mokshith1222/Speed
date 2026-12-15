import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SpeedConverterWidget from '@/components/SpeedConverterWidget';
import {
  CONVERSION_PAIRS,
  UNITS,
  convert,
  formatConversion,
  formatFixed,
  generateConversionTable,
  getCommonValues,
  getFormula,
} from '@/lib/conversion-engine';
import { getPairSeoContent } from '@/lib/conversion-content';
import { getBaseUrl } from '@/lib/site-config';
import {
  buildPageMetadata,
  createBreadcrumbSchema,
  createFaqSchema,
  serializeJsonLd,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getPairBySlug(slug: string) {
  return CONVERSION_PAIRS.find((p) => p.slug === slug) || null;
}

export async function generateStaticParams() {
  return CONVERSION_PAIRS.map((pair) => ({
    slug: pair.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pair = getPairBySlug(slug);
  const seoContent = getPairSeoContent(slug);
  if (!pair || !seoContent) return {};

  return buildPageMetadata({
    title: seoContent.seoTitle,
    description: seoContent.seoDescription,
    path: `/speed-converter/${slug}`,
    absoluteTitle: true,
  });
}

export default async function ConversionPage({ params }: PageProps) {
  const { slug } = await params;
  const pair = getPairBySlug(slug);
  const seoContent = getPairSeoContent(slug);
  if (!pair || !seoContent) notFound();

  const fromUnit = UNITS[pair.from];
  const toUnit = UNITS[pair.to];
  const fromLabel = fromUnit.label;
  const toLabel = toUnit.label;
  const formula = getFormula(pair.from, pair.to);
  const commonValues = getCommonValues(pair.from, pair.to);
  const table = generateConversionTable(pair.from, pair.to, commonValues);

  const quickAnswers = seoContent.quickValues.map((value) => {
    const exactValue = convert(value, pair.from, pair.to);
    return {
      from: value,
      exact4: formatConversion(exactValue, 4),
      rounded2: formatFixed(exactValue, 2),
    };
  });

  const reversePair = CONVERSION_PAIRS.find((p) => p.slug === seoContent.reverseSlug);
  const otherPairs = CONVERSION_PAIRS.filter((p) => p.slug !== slug && p.slug !== seoContent.reverseSlug);
  const baseUrl = getBaseUrl();

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Speed Converter', path: '/speed-converter' },
    { name: pair.title, path: `/speed-converter/${slug}` },
  ]);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: seoContent.h1,
    url: `${baseUrl}/speed-converter/${slug}`,
    description: seoContent.seoDescription,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqSchema = createFaqSchema(seoContent.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      <section className="py-8 md:py-12" aria-labelledby="converter-heading">
        <div className="container-main">
          {/* Breadcrumb */}
          <nav className="text-xs mb-6" aria-label="Breadcrumb" style={{ color: 'var(--text-tertiary)' }}>
            <Link href="/" className="no-underline hover:underline" style={{ color: 'var(--text-tertiary)' }}>
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">›</span>
            <Link href="/speed-converter" className="no-underline hover:underline" style={{ color: 'var(--text-tertiary)' }}>
              Speed Converter
            </Link>
            <span className="mx-2" aria-hidden="true">›</span>
            <span style={{ color: 'var(--text-secondary)' }}>{pair.title}</span>
          </nav>

          <div className="text-center mb-8 max-w-2xl mx-auto">
            <h1
              id="converter-heading"
              className="text-3xl md:text-4xl font-bold tracking-tight mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {seoContent.h1}
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {seoContent.subtitle}
            </p>
          </div>

          <SpeedConverterWidget
            defaultFrom={pair.from}
            defaultTo={pair.to}
            presets={seoContent.presets}
            defaultValue={String(seoContent.quickValues[0] ?? 100)}
          />

          {/* Reverse direction shortcut */}
          {reversePair && (
            <div className="text-center mt-5">
              <Link
                href={`/speed-converter/${reversePair.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
                style={{ color: 'var(--brand-text)' }}
              >
                Need the reverse calculation? Open {reversePair.title} Converter →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Introductory Explanation & Formula */}
      <section className="py-10 md:py-12" style={{ backgroundColor: 'var(--bg-secondary)' }} aria-labelledby="formula-heading">
        <div className="container-main max-w-3xl space-y-6">
          <div>
            <h2 id="formula-heading" className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {pair.title} Conversion Formula
            </h2>
            <div className="space-y-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {seoContent.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl p-5 border"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--brand-text)' }}>
              Exact Equation
            </p>
            <p className="text-base font-mono font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              {formula}
            </p>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
              {seoContent.formulaDerivation}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Mental math shortcut:</strong> {seoContent.mentalShortcut}
            </p>
          </div>
        </div>
      </section>

      {/* Search-led quick answers */}
      <section className="py-10 md:py-12" aria-labelledby="quick-answers-heading">
        <div className="container-main max-w-3xl">
          <h2 id="quick-answers-heading" className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Quick {pair.title} Conversion Answers
          </h2>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
            Common {fromLabel}{pair.from === 'kmh' ? ' (kph)' : ''} to {toLabel}{pair.to === 'kmh' ? ' (kph)' : ''} lookups calculated using the exact same engine as the interactive converter above.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickAnswers.map((answer) => (
              <div
                key={answer.from}
                className="rounded-xl border p-4"
                style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}
              >
                <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-tertiary)' }}>
                  {answer.from} {fromLabel}{pair.from === 'kmh' ? ' (kph)' : ''} equals
                </p>
                <p
                  className="text-lg font-bold tabular-nums"
                  style={{ color: 'var(--brand-text)', fontFamily: 'var(--font-geist-mono)' }}
                >
                  {answer.exact4} {toLabel}
                </p>
                {answer.rounded2 !== answer.exact4 && (
                  <p className="text-xs mt-1 tabular-nums" style={{ color: 'var(--text-tertiary)' }}>
                    2-decimal rounded: {answer.rounded2} {toLabel}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Worked Examples */}
      <section className="py-10 md:py-12" style={{ backgroundColor: 'var(--bg-secondary)' }} aria-labelledby="examples-heading">
        <div className="container-main max-w-3xl">
          <h2 id="examples-heading" className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Worked {pair.title} Examples
          </h2>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
            Step-by-step calculations showing how common speeds convert between {fromUnit.fullName} and {toUnit.fullName}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seoContent.workedExamples.map((example) => (
              <div
                key={example.label}
                className="rounded-xl border p-5"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
              >
                <h3 className="text-base font-semibold mb-1.5" style={{ color: 'var(--brand-text)' }}>
                  {example.label}
                </h3>
                <p className="text-xs mb-3" style={{ color: 'var(--text-tertiary)' }}>
                  {example.context}
                </p>
                <ol className="space-y-1.5 text-sm list-decimal pl-4" style={{ color: 'var(--text-secondary)' }}>
                  {example.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Table */}
      <section className="py-12 md:py-16" aria-labelledby="table-heading">
        <div className="container-main max-w-2xl">
          <h2 id="table-heading" className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            {fromLabel}{pair.from === 'kmh' ? ' (kph)' : ''} to {toLabel}{pair.to === 'kmh' ? ' (kph)' : ''} Conversion Table
          </h2>
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            Reference values rounded consistently to match the live calculator (up to 4 decimal places) alongside a quick 2-decimal readout.
          </p>
          <div
            className="rounded-xl overflow-x-auto border"
            style={{ borderColor: 'var(--border-primary)' }}
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                  <th className="px-5 py-3 text-left font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {fromLabel}{pair.from === 'kmh' ? ' (kph)' : ''}
                  </th>
                  <th className="px-5 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {toLabel} (Exact / 4 dec)
                  </th>
                  <th className="px-5 py-3 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {toLabel} (2 dec)
                  </th>
                </tr>
              </thead>
              <tbody>
                {table.map((row, i) => (
                  <tr
                    key={row.from}
                    style={{
                      backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)',
                      borderTop: '1px solid var(--border-primary)',
                    }}
                  >
                    <td className="px-5 py-2.5 tabular-nums" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-geist-mono)' }}>
                      {row.from}
                    </td>
                    <td className="px-5 py-2.5 text-right tabular-nums font-semibold" style={{ color: 'var(--brand-text)', fontFamily: 'var(--font-geist-mono)' }}>
                      {row.to}
                    </td>
                    <td className="px-5 py-2.5 text-right tabular-nums" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-geist-mono)' }}>
                      {row.rounded2}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Practical Applications & Unit Explanations */}
      <section className="py-12 md:py-16" style={{ backgroundColor: 'var(--bg-secondary)' }} aria-labelledby="units-heading">
        <div className="container-main max-w-3xl space-y-10">
          <div>
            <h2 id="units-heading" className="text-2xl font-bold mb-5" style={{ color: 'var(--text-primary)' }}>
              Practical Uses for {pair.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {seoContent.applications.map((app) => (
                <div
                  key={app.title}
                  className="rounded-xl p-5 border"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
                >
                  <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--brand-text)' }}>
                    {app.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {app.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-5" style={{ color: 'var(--text-primary)' }}>
              Understanding {fromLabel} and {toLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className="rounded-xl p-5 border"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
              >
                <h3 className="font-semibold mb-2" style={{ color: 'var(--brand-text)' }}>
                  {fromUnit.fullName} ({fromLabel})
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {fromUnit.description}
                </p>
              </div>
              <div
                className="rounded-xl p-5 border"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
              >
                <h3 className="font-semibold mb-2" style={{ color: 'var(--brand-text)' }}>
                  {toUnit.fullName} ({toLabel})
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {toUnit.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pair-specific FAQs */}
      <section className="py-12 md:py-16" aria-labelledby="pair-faq-heading">
        <div className="container-main max-w-3xl">
          <h2 id="pair-faq-heading" className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 mb-10">
            {seoContent.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border group"
                style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}
              >
                <summary
                  className="px-5 py-4 cursor-pointer text-sm font-medium list-none flex items-center justify-between"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {faq.question}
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
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          {/* Internal links: Guides & Related Converters */}
          <div className="space-y-6 pt-6 border-t" style={{ borderColor: 'var(--border-primary)' }}>
            <div>
              <h3 className="font-semibold mb-3 text-base" style={{ color: 'var(--text-primary)' }}>
                Helpful Guides &amp; Live Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/speedometer"
                  className="px-4 py-2 rounded-lg text-sm font-semibold no-underline transition-colors"
                  style={{
                    backgroundColor: 'var(--brand-primary)',
                    color: '#000',
                  }}
                >
                  Live GPS Speedometer →
                </Link>
                {seoContent.relatedGuideSlugs.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {guide.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-base" style={{ color: 'var(--text-primary)' }}>
                Other Speed Conversions
              </h3>
              <div className="flex flex-wrap gap-2">
                {reversePair && (
                  <Link
                    href={`/speed-converter/${reversePair.slug}`}
                    className="px-4 py-2 rounded-lg text-sm font-semibold no-underline transition-colors border"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--brand-text)',
                      color: 'var(--brand-text)',
                    }}
                  >
                    {reversePair.title}
                  </Link>
                )}
                {otherPairs.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/speed-converter/${p.slug}`}
                    className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
