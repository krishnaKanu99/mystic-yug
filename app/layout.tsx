import type { Metadata } from 'next';
import { Cormorant_Garamond, Syne, DM_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';
import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});
const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dmsans',
  display: 'swap',
});

const TITLE =
  'MysticYug — Digital Marketing Consultant Mumbai | Meta Ads · Google Ads · SEO · AI Automation';
const DESCRIPTION =
  'Performance marketing consultant Mumbai. ₹1.125 Cr B2B pipeline. 3.7× ROAS. ₹22–25L healthcare bookings.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: '%s — MysticYug' },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'MysticYug',
    locale: 'en_IN',
    type: 'website',
    url: SITE.url,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${syne.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* mark JS-capable before paint so scroll-reveal can hide-then-reveal
            without ever hiding content for no-JS users */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <JsonLd />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Cursor />
        <Nav />
        <div id="main">{children}</div>
        <Footer />
        <WhatsAppButton />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
