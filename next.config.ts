import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    const slugAliases: Array<[string, string]> = [
      ['kph-to-mph', 'kmh-to-mph'],
      ['km-h-to-mph', 'kmh-to-mph'],
      ['mph-to-kph', 'mph-to-kmh'],
      ['mph-to-km-h', 'mph-to-kmh'],
      ['knots-to-kph', 'knots-to-kmh'],
      ['kph-to-knots', 'kmh-to-knots'],
      ['mps-to-kph', 'mps-to-kmh'],
      ['kph-to-mps', 'kmh-to-mps'],
      ['ms-to-kmh', 'mps-to-kmh'],
      ['kmh-to-ms', 'kmh-to-mps'],
      ['ms-to-mph', 'mps-to-mph'],
      ['mph-to-ms', 'mph-to-mps'],
      ['ms-to-knots', 'mps-to-knots'],
      ['knots-to-ms', 'knots-to-mps'],
    ];

    return [
      ...slugAliases.map(([from, to]) => ({
        source: `/speed-converter/${from}`,
        destination: `/speed-converter/${to}`,
        permanent: true,
      })),
      {
        source: '/converter',
        destination: '/speed-converter',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
