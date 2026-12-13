import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt =
  'Tatvium — Custom Software Development, Mobile Apps, Restaurant, E-Commerce & Gym Software';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export function renderTatviumSocialCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F5F5F7',
          color: '#1D1D1F',
          padding: '56px 64px',
          fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
          position: 'relative',
        }}
      >
        {/* Flat tonal White surface frame */}
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            background: '#FFFFFF',
            border: '1px solid rgba(0, 0, 0, 0.16)',
            borderRadius: '24px',
            display: 'flex',
          }}
        />

        {/* Top Brand Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '9999px',
                background: '#00224D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: '24px',
                fontWeight: 600,
              }}
            >
              T
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  color: '#00224D',
                }}
              >
                TATVIUM
              </span>
              <span
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.12em',
                  color: '#444445',
                  marginTop: '3px',
                }}
              >
                THE CORE ELEMENT OF FUTURE TECH
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '16px',
              color: '#FFFFFF',
              background: '#0071E3',
              borderRadius: '9999px',
              padding: '10px 22px',
              fontWeight: 500,
            }}
          >
            tatvium.com
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '960px',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '60px',
              lineHeight: 1.07,
              fontWeight: 600,
              color: '#1D1D1F',
              letterSpacing: '-0.02em',
            }}
          >
            <span>Software engineered around</span>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span>the core of your</span>
              <span style={{ color: '#0071E3' }}>vision.</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              marginTop: '24px',
              fontSize: '22px',
              lineHeight: 1.4,
              color: '#313131',
            }}
          >
            Custom Software · Mobile Apps · UI/UX Design · Restaurant OS · Custom E-Commerce ·
            Gym Software
          </div>
        </div>

        {/* Bottom Local Authority Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(0, 0, 0, 0.16)',
            paddingTop: '20px',
            fontSize: '17px',
            color: '#444445',
            position: 'relative',
          }}
        >
          <span>Noida, Uttar Pradesh, India · Serving Clients Globally</span>
          <span style={{ color: '#0066CC', fontWeight: 600 }}>+91 93553 24174</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

export default function OpenGraphImage() {
  return renderTatviumSocialCard();
}
