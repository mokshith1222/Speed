import { ImageResponse } from 'next/og';

export const alt = 'Speedometer — Free Online GPS Speed Tracker & Unit Converters';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #0b0f1a 0%, #111827 60%, #0f2926 100%)',
          color: '#f1f5f9',
          padding: '64px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '28px',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '9999px',
              border: '4px solid #00d4aa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '9999px',
                background: '#00d4aa',
              }}
            />
          </div>
          <span style={{ fontSize: '36px', fontWeight: 700, color: '#00d4aa' }}>
            Speedometer
          </span>
        </div>

        <div
          style={{
            fontSize: '58px',
            fontWeight: 800,
            textAlign: 'center',
            lineHeight: 1.15,
            marginBottom: '22px',
          }}
        >
          GPS Speedometer &amp; Speed Unit Converters
        </div>

        <div
          style={{
            fontSize: '28px',
            color: '#94a3b8',
            textAlign: 'center',
            maxWidth: '900px',
          }}
        >
          km/h (kph) • mph • knots • m/s — Exact Formulas, Charts &amp; Live GPS Tracking
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
