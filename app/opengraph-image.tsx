import { ImageResponse } from 'next/og';

export const alt = 'GraceGate — Francis Amoako · Design, Development, Motion & Cybersecurity';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Branded social-share card (Open Graph + Twitter). Text-based for reliable rendering.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#05030a',
          backgroundImage:
            'radial-gradient(1200px 600px at 15% 0%, rgba(116,20,224,0.45), transparent 55%), radial-gradient(900px 500px at 100% 100%, rgba(90,15,184,0.35), transparent 50%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 9999,
              background: 'linear-gradient(135deg, #a970ff, #5a0fb8)',
            }}
          />
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>GraceGate</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            <div style={{ display: 'flex' }}>Design it. Build it.</div>
            <div style={{ display: 'flex' }}>
              Animate it.&nbsp;<span style={{ color: '#c9a6ff' }}>Secure it.</span>
            </div>
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: 'rgba(255,255,255,0.72)', maxWidth: 900 }}>
            Francis Amoako — UI/UX, websites &amp; mobile apps, motion graphics and cybersecurity.
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 26, color: 'rgba(255,255,255,0.6)' }}>
          gracegateportfolio.vercel.app · Accra, Ghana
        </div>
      </div>
    ),
    { ...size },
  );
}
