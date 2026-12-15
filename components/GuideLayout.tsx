import Link from 'next/link';
import type { ReactNode } from 'react';
import { CONTENT_LAST_MODIFIED, GUIDE_DATE_PUBLISHED } from '@/lib/site-config';
import {
  createArticleSchema,
  createBreadcrumbSchema,
  createFaqSchema,
  serializeJsonLd,
} from '@/lib/seo';

export interface GuideFaqItem {
  question: string;
  answer: string;
}

export interface GuideLinkItem {
  href: string;
  label: string;
}

export interface GuideReferenceItem {
  title: string;
  source: string;
  url: string;
  note?: string;
}

function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

interface GuideLayoutProps {
  breadcrumbLabel: string;
  path: string;
  title: string;
  headline: string;
  lead: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  faqs?: GuideFaqItem[];
  references?: GuideReferenceItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaHref?: string;
  ctaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
  relatedLinks: GuideLinkItem[];
  children: ReactNode;
}

export default function GuideLayout({
  breadcrumbLabel,
  path,
  title,
  headline,
  lead,
  description,
  datePublished = GUIDE_DATE_PUBLISHED,
  dateModified = CONTENT_LAST_MODIFIED,
  faqs = [],
  references = [],
  ctaTitle,
  ctaDescription,
  ctaHref = '/speedometer',
  ctaLabel = 'Open GPS Speedometer →',
  secondaryCtaHref,
  secondaryCtaLabel,
  relatedLinks,
  children,
}: GuideLayoutProps) {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: breadcrumbLabel, path },
  ]);

  const articleSchema = createArticleSchema({
    headline: title,
    description,
    path,
    datePublished,
    dateModified,
  });

  const faqSchema = faqs.length > 0 ? createFaqSchema(faqs) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}

      <article className="py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <nav className="text-xs mb-6" aria-label="Breadcrumb" style={{ color: 'var(--text-tertiary)' }}>
            <Link href="/" className="no-underline hover:underline" style={{ color: 'var(--text-tertiary)' }}>
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">›</span>
            <Link href="/guides" className="no-underline hover:underline" style={{ color: 'var(--text-tertiary)' }}>
              Guides
            </Link>
            <span className="mx-2" aria-hidden="true">›</span>
            <span style={{ color: 'var(--text-secondary)' }}>{breadcrumbLabel}</span>
          </nav>

          <header className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-text)' }}>
              Guide
            </p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
              {headline}
            </h1>
            <p className="text-lg leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
              {lead}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              Published{' '}
              <time dateTime={datePublished}>{formatDisplayDate(datePublished)}</time>
              {dateModified !== datePublished && (
                <>
                  {' '}· Updated{' '}
                  <time dateTime={dateModified}>{formatDisplayDate(dateModified)}</time>
                </>
              )}
            </p>
          </header>

          <div className="space-y-8 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {children}

            {faqs.length > 0 && (
              <section aria-labelledby="guide-faq-heading">
                <h2 id="guide-faq-heading" className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {faqs.map((faq) => (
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
              </section>
            )}

            {references.length > 0 && (
              <section aria-labelledby="guide-references-heading" className="pt-2">
                <h2 id="guide-references-heading" className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                  References &amp; Primary Sources
                </h2>
                <ol
                  className="list-decimal pl-5 space-y-2 rounded-xl p-5 border text-xs leading-relaxed"
                  style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}
                >
                  {references.map((ref) => (
                    <li key={ref.url} className="break-words">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-medium"
                        style={{ color: 'var(--brand-text)' }}
                      >
                        {ref.title}
                      </a>{' '}
                      <span style={{ color: 'var(--text-tertiary)' }}>— {ref.source}</span>
                      {ref.note && <span>. {ref.note}</span>}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <div className="rounded-xl p-6 text-center" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <h2 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                {ctaTitle}
              </h2>
              <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                {ctaDescription}
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm no-underline"
                  style={{ backgroundColor: 'var(--brand-primary)', color: '#000' }}
                >
                  {ctaLabel}
                </Link>
                {secondaryCtaHref && secondaryCtaLabel && (
                  <Link
                    href={secondaryCtaHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm no-underline"
                    style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
                  >
                    {secondaryCtaLabel}
                  </Link>
                )}
              </div>
            </div>

            <div className="pt-6" style={{ borderTop: '1px solid var(--border-primary)' }}>
              <h2 className="text-base font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                Related Guides &amp; Converters
              </h2>
              <div className="flex flex-wrap gap-2">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-colors"
                    style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
