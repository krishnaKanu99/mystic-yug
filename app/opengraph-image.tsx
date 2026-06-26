import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'MysticYug — Digital Marketing Consultant, Mumbai';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0A0705 0%, #1A1612 100%)',
          color: '#F5EFE0',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 8, color: '#C9A84C', marginBottom: 28 }}>
          MUMBAI · INDIA · GLOBAL
        </div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 600, color: '#C9A84C' }}>
          MysticYug
        </div>
        <div style={{ display: 'flex', fontSize: 42, lineHeight: 1.3, marginTop: 24, color: '#F5EFE0' }}>
          Ancient Wisdom, AI Precision
        </div>
        <div style={{ display: 'flex', fontSize: 36, lineHeight: 1.3, marginTop: 8, color: '#A2917E' }}>
          Meta Ads · Google Ads · SEO · AI Automation
        </div>
        <div style={{ display: 'flex', gap: 48, marginTop: 56, fontSize: 30, color: '#C9A84C' }}>
          <span>1.125 Cr pipeline</span>
          <span>3.7x ROAS</span>
          <span>4+ years</span>
        </div>
      </div>
    ),
    size
  );
}
