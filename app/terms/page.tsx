import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use',
  description:
    'Terms of Use for Speedometer — usage conditions, GPS speed estimation notice, road safety rules, and limitation of liability.',
  path: '/terms',
});

export default function TermsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms of Use', path: '/terms' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <section className="py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
            Terms of Use
          </h1>
          <p className="text-xs mb-8" style={{ color: 'var(--text-tertiary)' }}>
            Last updated: December 2026
          </p>
          <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>1. Acceptance</h2>
            <p>
              By accessing or using Speedometer (&quot;the Website&quot;), you agree to be bound by these Terms of Use. If you do not agree, please discontinue use of the Website.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>2. Service Description</h2>
            <p>
              Speedometer provides free online GPS speed measurement tools, speed unit conversion calculators, and educational articles for informational purposes. All tools are provided &quot;as is&quot; and &quot;as available.&quot;
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>3. GPS Speed Disclaimer</h2>
            <p>
              GPS speed readings are <strong>estimates</strong> derived from satellite signals and device hardware. GPS speed readings:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Must <strong>not</strong> replace legally required vehicle speedometers or instrumentation</li>
              <li>Are <strong>not</strong> certified or calibrated for legal, enforcement, or safety-critical use</li>
              <li>May fluctuate or drop out in tunnels, urban canyons, or indoors</li>
            </ul>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>4. Road Safety</h2>
            <p>
              Never interact with your phone, tablet, or computer while driving or operating any vehicle or vessel. Mount devices securely and configure settings only while safely stationary. Always obey applicable traffic laws.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>5. Intellectual Property</h2>
            <p>
              All original articles, code, design, and materials on this Website belong to Speedometer. You may link to our pages or cite brief excerpts with clear attribution, but you may not copy or republish our content in bulk without permission.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Speedometer is provided without warranties of any kind. We are not liable for any damages, traffic citations, or losses arising from reliance on speed readings, unit conversions, or educational content.
            </p>

            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>7. Related Policies &amp; Updates</h2>
            <p>
              We may revise these Terms at any time by updating this page. Please also review our{' '}
              <Link href="/privacy" className="underline" style={{ color: 'var(--brand-text)' }}>
                Privacy Policy
              </Link>
              ,{' '}
              <Link href="/cookies" className="underline" style={{ color: 'var(--brand-text)' }}>
                Cookie Policy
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
