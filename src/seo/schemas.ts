import { COMPANY_LEGAL, contact, SITE_NAME, SITE_URL } from '@/data/company';

const jaipurOfficeAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'CP4-213, Apparel Park, Sitapura',
  addressLocality: 'Jaipur',
  addressRegion: 'Rajasthan',
  postalCode: '302022',
  addressCountry: 'IN',
};

export function homepageJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'MyCloudPulse Technology Pvt. Ltd.',
      image: `${SITE_URL}/assets/images/logo.png`,
      url: `${SITE_URL}/`,
      telephone: '+91-8905817413',
      priceRange: '$15-$25',
      address: jaipurOfficeAddress,
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:30',
        closes: '19:30',
      },
      sameAs: [
        'https://www.instagram.com/mycloudpulse/',
        'https://www.youtube.com/@MyCloudPulse',
        'https://www.linkedin.com/company/cloudpulse09/',
        'https://www.pinterest.com/mycloudpulse/',
        `${SITE_URL}/`,
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'MyCloudPulse Technology Pvt. Ltd.',
      alternateName: 'CloudPulse',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/assets/images/logo.png`,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91 8905817413',
        contactType: 'sales',
        areaServed: [
          'US',
          'GB',
          'CA',
          'AU',
          'AT',
          'BH',
          'BW',
          'BR',
          'KH',
          'CM',
          'CO',
          'HR',
          'CZ',
          'DK',
          'DM',
          'FI',
          'FR',
          'DE',
          'GT',
          'HK',
          'HU',
          'IS',
          'IN',
          'ID',
          'IE',
          'IT',
          'JP',
          'JO',
          'KW',
          'MY',
          'MV',
          'ML',
          'MT',
          'MU',
          'MX',
          'MC',
          'NL',
          'NZ',
          'NO',
          'OM',
          'PY',
          'PL',
          'PT',
          'QA',
          'WS',
          'SA',
          'SG',
          'ZA',
          'KR',
          'ES',
          'SZ',
          'SE',
          'TR',
          'UA',
          'AE',
        ],
        availableLanguage: 'en',
      },
      sameAs: [
        'https://www.instagram.com/cloudpulsejaipur/',
        'https://www.linkedin.com/company/cloudpulse09/',
        'https://www.pinterest.com/mycloudpulse/',
      ],
    },
  ];
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    legalName: COMPANY_LEGAL,
    url: SITE_URL,
    email: contact.email,
    telephone: contact.phone,
    address: jaipurOfficeAddress,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

export function serviceJsonLd(name: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    areaServed: ['IN', 'US'],
  };
}
