import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'First 12 by New World Kids — Seattle Lowrider Bike Build';
export const size = { width: 1200, height: 630 };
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
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #070b14 0%, #0d1729 55%, #08204a 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        }}
      >
        {/* Top Wordmark Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.04em' }}>FIRST</span>
            <span
              style={{
                background: '#0b5cff',
                color: '#ffffff',
                fontSize: 32,
                fontWeight: 800,
                padding: '6px 22px',
                borderRadius: '999px',
              }}
            >
              12
            </span>
            <span style={{ fontSize: 22, color: '#94a3b8', marginLeft: '12px' }}>
              New World Kids · nwkids.org
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#93c5fd',
              border: '1px solid rgba(147,197,253,0.35)',
              padding: '8px 20px',
              borderRadius: '999px',
            }}
          >
            Seattle Fundraiser
          </span>
        </div>

        {/* Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            One Seattle bike, rebuilt as a lowrider for the First 12 project.
          </div>
          <div style={{ fontSize: 26, color: '#cbd5e1', lineHeight: 1.4 }}>
            Candy paint, bolt-on custom sidecar, interactive 360° 3D teardown, and a 0%-fee Zeffy collector auction raising $50,000 for New World Kids.
          </div>
        </div>

        {/* Footer Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148,163,184,0.25)',
            paddingTop: '24px',
            fontSize: 20,
            color: '#94a3b8',
          }}
        >
          <span>Donate: fundrazr.com/d2dea1</span>
          <span>501(c)(3) Fiscal Sponsor: Humanitarian Social Innovations (EIN 46-4779591)</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
