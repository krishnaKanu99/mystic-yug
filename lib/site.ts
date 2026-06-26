/**
 * Single source of truth for business / contact / integration details.
 * Change things here once instead of hunting through components.
 *
 * Values that depend on third-party accounts are read from environment
 * variables (set them in `.env.local`) so nothing secret is hard-coded and
 * features light up automatically once configured:
 *
 *   NEXT_PUBLIC_SITE_URL          e.g. https://mystcyug.com
 *   NEXT_PUBLIC_WEB3FORMS_KEY     contact + newsletter delivery (web3forms.com)
 *   NEXT_PUBLIC_ADMIN_EMAIL       inbox that receives form submissions
 *   NEXT_PUBLIC_CALENDAR_URL      Calendly / Cal.com booking link
 *   NEXT_PUBLIC_GA_ID             Google Analytics 4 measurement id (G-XXXX)
 *   NEXT_PUBLIC_META_PIXEL_ID     Meta (Facebook) Pixel id
 */

export const SITE = {
  name: 'MysticYug',
  person: 'Krishna Kanu',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mystcyug.com',

  // Public-facing address shown on the site (contact page + footer).
  email: 'mysticyugcontact@gmail.com',

  // Where contact/newsletter submissions are delivered (the admin inbox).
  // For Web3Forms, the access key must be registered with THIS address.
  adminEmail: process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? 'mysticyugcontact@gmail.com',

  phone: '+91 9819115264',
  phoneE164: '+919819115264', // for tel: / wa.me
  whatsapp: '919819115264',

  address: {
    locality: 'Mumbai',
    region: 'Maharashtra',
    country: 'IN',
    label: 'Mumbai, India · Serving clients globally',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mumbai%2C+India',

  social: {
    linkedin: 'https://www.linkedin.com/in/krishnakanu/',
  },

  // Booking link — falls back to the contact page if not configured.
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL ?? '/contact/',

  // Integrations (empty = feature stays dormant, no errors)
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? '',
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '',
} as const;

export const waLink = (text = "Hi Krishna, I'd like a free marketing audit.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
