import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE_NAME, getAdSenseClientId, getBaseUrl } from '@/lib/site-config';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#00d4aa',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: 'Speedometer — Free Online GPS Speed Tracker & Unit Converters',
    template: '%s | Speedometer',
  },
  description:
    'Free online GPS speedometer to measure real-time speed in km/h, mph, knots, and m/s. Exact speed unit converters (km/h, kph, mph) and educational guides.',
  keywords: [
    'online speedometer',
    'GPS speedometer',
    'speed tracker',
    'speedometer online',
    'digital speedometer',
    'km/h to mph',
    'kph to mph',
    'mph to kph',
    'speed converter',
    'GPS speed',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: SITE_NAME,
    title: 'Speedometer — Free Online GPS Speed Tracker & Unit Converters',
    description:
      'Free online GPS speedometer to measure real-time speed in km/h, mph, knots, and m/s, plus exact speed unit converters.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Speedometer — Free Online GPS Speed Tracker & Unit Converters',
    description:
      'Free online GPS speedometer and exact speed conversion tools (km/h, kph, mph, knots, m/s).',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'googlefbfa23743896d7f7',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('speedometer-theme');if(t==='light'||(!t&&window.matchMedia('(prefers-color-scheme: light)').matches)){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const adsenseClientId = getAdSenseClientId();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {adsenseClientId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body
        className="min-h-screen flex flex-col"
        style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
          style={{ backgroundColor: 'var(--brand-primary)', color: '#000' }}
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <Header />
          <main id="main-content" className="flex-1" role="main">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
