import { SITE } from '@/lib/site';

/** Structured data so search engines understand the business & person. */
export default function JsonLd() {
  const graph = [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
      description:
        'Performance marketing consultant in Mumbai — Meta Ads, Google Ads, SEO and AI automation for healthcare, D2C and B2B brands.',
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.phoneE164,
      areaServed: 'Worldwide',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        addressCountry: SITE.address.country,
      },
      founder: { '@id': `${SITE.url}/#person` },
      sameAs: [SITE.social.linkedin],
    },
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.person,
      jobTitle: 'Digital Marketing Consultant',
      worksFor: { '@id': `${SITE.url}/#business` },
      url: `${SITE.url}/about/`,
      sameAs: [SITE.social.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      publisher: { '@id': `${SITE.url}/#business` },
    },
  ];

  const json = { '@context': 'https://schema.org', '@graph': graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
