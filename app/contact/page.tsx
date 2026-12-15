import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/site-config';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Contact Speedometer for technical support, bug reports, accuracy feedback, privacy questions, or editorial inquiries.',
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <section className="py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8" style={{ color: 'var(--text-primary)' }}>
            Contact
          </h1>
          <div className="space-y-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <p>
              We welcome feedback, bug reports, accuracy questions, and privacy inquiries regarding Speedometer and our conversion tools.
            </p>

            <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
              <h2 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Direct Email
              </h2>
              <p className="mb-2">
                Email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-medium break-words" style={{ color: 'var(--brand-text)' }}>
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                Typical response time: 2–3 business days.
              </p>
            </div>

            <h2 className="text-lg font-semibold pt-2" style={{ color: 'var(--text-primary)' }}>
              How We Can Help
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Questions about how the browser GPS speedometer works</li>
              <li>Conversion calculator or guide accuracy feedback</li>
              <li>Bug reports and mobile browser compatibility issues</li>
              <li>Privacy, cookie, or data inquiries</li>
              <li>Editorial corrections or partnership requests</li>
            </ul>

            <h2 className="text-lg font-semibold pt-2" style={{ color: 'var(--text-primary)' }}>
              Submitting a Technical Bug Report
            </h2>
            <p>
              If something is not working as expected, please include: your device model, operating system, web browser (for example, Chrome on Android or Safari on iOS), the page URL, and steps to reproduce the issue.
            </p>

            <h2 className="text-lg font-semibold pt-2" style={{ color: 'var(--text-primary)' }}>
              Quick Self-Help Resources
            </h2>
            <p>
              Many common questions about GPS locking, battery usage, and unit definitions are answered in our{' '}
              <Link href="/faq" className="underline" style={{ color: 'var(--brand-text)' }}>
                FAQ
              </Link>
              ,{' '}
              <Link href="/privacy" className="underline" style={{ color: 'var(--brand-text)' }}>
                Privacy Policy
              </Link>
              , and{' '}
              <Link href="/disclaimer" className="underline" style={{ color: 'var(--brand-text)' }}>
                Disclaimer
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
