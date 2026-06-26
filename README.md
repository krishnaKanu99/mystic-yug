# MysticYug — Next.js

Marketing site for **MysticYug** (Krishna Kanu — digital marketing consultant, Mumbai),
rebuilt from a static HTML export into an editable **Next.js 15 (App Router) + TypeScript** project.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — fill in keys to enable integrations
npm run dev                  # http://localhost:3000
npm run build                # production build -> static export in ./out
```

The site is configured for static export (`output: 'export'` in `next.config.mjs`),
so `npm run build` produces a fully static `out/` directory you can host anywhere.
Remove that option if you want server features (API routes, ISR, etc.).

## Configuration

Business details (email, phone, socials, address) live in one place:
[`lib/site.ts`](lib/site.ts). Integrations are read from env vars (see
[`.env.example`](.env.example)) and stay dormant until set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata / sitemap / JSON-LD |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Contact + newsletter delivery on a static site ([web3forms.com](https://web3forms.com)) |
| `NEXT_PUBLIC_ADMIN_EMAIL` | Inbox that receives form submissions (default `mysticyugcontact@gmail.com`) |
| `NEXT_PUBLIC_CALENDAR_URL` | Calendly / Cal.com booking link (falls back to `/contact/`) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel |

### Sending the contact form to the admin inbox

Submissions are delivered to **`NEXT_PUBLIC_ADMIN_EMAIL`** (the visitor's email is
set as reply-to, so you can reply to the lead directly). To turn it on for the
live static site:

1. Sign up at **[web3forms.com](https://web3forms.com)** using **`mysticyugcontact@gmail.com`**
   — that's the address the submissions get sent to.
2. Copy the **access key** into `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
   NEXT_PUBLIC_ADMIN_EMAIL=mysticyugcontact@gmail.com
   ```
3. Rebuild / redeploy. Done — contact + newsletter both deliver to that inbox.

> Until the key is set, the forms fall back to opening the visitor's email client
> pre-addressed to the admin inbox, so a lead is never lost. The same address
> (`mysticyugcontact@gmail.com`) is shown publicly on the site — change either in
> [`lib/site.ts`](lib/site.ts).

## Project structure

```
app/
  layout.tsx            Root layout — next/font, metadata, JSON-LD, analytics, chrome
  globals.css           Tokens, reset, animations, nav, footer, cursor, a11y, marquee
  page.tsx + home.css   Home (+ Testimonials section)
  services/             Services page (page.tsx + scoped services.css)
  case-studies/         Case Studies page
  about/                About page
  pricing/              Pricing page (3 tiers)
  blog/                 Blog page (server) — filters + newsletter are client islands
  contact/
    page.tsx            Server wrapper (page metadata)
    ContactClient.tsx   Form (real submit + states) + accessible FAQ accordion
  sitemap.ts robots.ts manifest.ts          SEO / PWA route files
  opengraph-image.tsx   Generated OG share image
  not-found.tsx         On-brand 404
components/
  Nav, Footer, Cursor, Reveal               shared chrome
  WhatsAppButton, Analytics, JsonLd         integrations
  NewsletterForm, BlogFilters, Testimonials interactive / content
lib/
  site.ts               Central business config
  submitForm.ts         Web3Forms submit + mailto fallback
  testimonials.ts       ⚠️ placeholder quotes — replace with real ones
public/favicon.ico
```

## How the styles are organised

The original export shipped every page's CSS inline, with the **same class names
redefined differently per page** (e.g. `.btn-g`, `.eyebrow`). To avoid collisions
while keeping each page pixel-faithful:

- Global styles (reset, `:root` tokens, keyframes, nav, footer, cursor, marquee,
  `.rv`, accessibility) live once in `app/globals.css`.
- Each page's remaining styles are **scoped under a `.page-<name>` wrapper**
  (e.g. `.page-services .btn-g`), so pages can't bleed into each other.
- Fonts load via **`next/font`** (self-hosted, no render-blocking request),
  exposed as `--fd` (Cormorant Garamond), `--fu` (Syne), `--fb` (DM Sans).

## Still to do (content, not code)

- Replace the **placeholder testimonials** in `lib/testimonials.ts` with real,
  permissioned client quotes (ideally name + photo).
- Confirm `hello@mystcyug.com` mailbox exists (set in `lib/site.ts`).
- Write the actual **blog articles** (currently "coming soon" cards).
- Add **Privacy Policy / Terms** pages once you run ads/pixels (DPDP Act).
