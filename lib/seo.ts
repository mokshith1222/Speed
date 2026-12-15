import type { Metadata } from 'next';
import { CONTENT_LAST_MODIFIED, GUIDE_DATE_PUBLISHED, SITE_NAME, getBaseUrl } from './site-config';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
  type?: 'website' | 'article';
}

const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — Free Online GPS Speed Tracker & Unit Converters`,
};

/**
 * Builds consistent page metadata including canonical URL, Open Graph, and Twitter card fields.
 * Prevents Next.js shallow metadata merging from falling back to root homepage social titles.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
  type = 'website',
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_US',
      type,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/opengraph-image'],
    },
  };
}

/**
 * Serializes JSON-LD safely by escaping `<` characters per Next.js recommendations.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function createBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function createFaqSchema(
  items: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function createArticleSchema({
  headline,
  description,
  path,
  datePublished = GUIDE_DATE_PUBLISHED,
  dateModified = CONTENT_LAST_MODIFIED,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    mainEntityOfPage: `${baseUrl}${path}`,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: baseUrl,
    },
    datePublished,
    dateModified,
  };
}
