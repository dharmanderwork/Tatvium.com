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
          background:
            'radial-gradient(circle at 80% 20%, rgba(201,138,85,0.28) 0%, rgba(18,16,14,1) 58%, rgba(10,8,6,1) 100%)',
          color: '#FAF3E6',
          padding: '64px 72px',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        }}
      >
        {/* Subtle copper architectural frame */}
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            border: '1px solid rgba(201, 138, 85, 0.34)',
            borderRadius: '18px',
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
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #D89B67 0%, #8A5226 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#12100E',
                fontSize: '26px',
                fontWeight: 700,
              }}
            >
              T
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  letterSpacing: '0.24em',
                  color: '#FAF3E6',
                }}
              >
                TATVIUM
              </span>
              <span
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.16em',
                  color: '#D89B67',
                  fontFamily: 'sans-serif',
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
              color: '#D8B088',
              fontFamily: 'sans-serif',
              letterSpacing: '0.06em',
              border: '1px solid rgba(201,138,85,0.42)',
              borderRadius: '8px',
              padding: '8px 18px',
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
              fontSize: '64px',
              lineHeight: 1.08,
              fontWeight: 700,
              color: '#FAF3E6',
              letterSpacing: '-0.02em',
            }}
          >
            <span>Software engineered around</span>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span>the core of your</span>
              <span style={{ color: '#D89B67' }}>vision.</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              marginTop: '24px',
              fontSize: '22px',
              lineHeight: 1.45,
              color: '#C7BBA9',
              fontFamily: 'sans-serif',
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
            borderTop: '1px solid rgba(201,138,85,0.24)',
            paddingTop: '22px',
            fontFamily: 'sans-serif',
            fontSize: '17px',
            color: '#AFA394',
            position: 'relative',
          }}
        >
          <span>Noida, Uttar Pradesh, India · Serving Clients Globally</span>
          <span style={{ color: '#E2B484', fontWeight: 600 }}>+91 93553 24174</span>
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
