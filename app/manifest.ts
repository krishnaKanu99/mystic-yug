import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MysticYug — Digital Marketing Consultant',
    short_name: 'MysticYug',
    description:
      'Performance marketing consultant Mumbai — Meta Ads, Google Ads, SEO, AI Automation.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0705',
    theme_color: '#0A0705',
    icons: [{ src: '/favicon.ico', sizes: '256x256', type: 'image/x-icon' }],
  };
}
