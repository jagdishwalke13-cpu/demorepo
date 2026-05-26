export const SITE_NAME = 'Aditya Motor Insurance Services';
export const SITE_URL = 'https://adityamotor.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`;

export type SeoSchema = Record<string, unknown>;

export const toPublicUrl = (path: string): string => {
  if (path === '/') {
    return SITE_URL;
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}/#${normalizedPath}`;
};

export const organizationSchema: SeoSchema = {
  '@context': 'https://schema.org',
  '@type': 'InsuranceAgency',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: DEFAULT_OG_IMAGE,
  image: DEFAULT_OG_IMAGE,
  email: 'support@adityamotor.in',
  telephone: '1800-XXX-XXXX',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Fifth Floor, Baner Biz Bay, Baner Main Road',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411045',
    addressCountry: 'IN'
  },
  areaServed: 'IN',
  sameAs: [
    'https://facebook.com',
    'https://instagram.com',
    'https://twitter.com',
    'https://linkedin.com',
    'https://youtube.com'
  ]
};

export const websiteSchema: SeoSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'en-IN',
  publisher: {
    '@id': `${SITE_URL}/#organization`
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/#/blog?search={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
};

export const createWebPageSchema = ({
  name,
  path,
  description,
  type = 'WebPage'
}: {
  name: string;
  path: string;
  description: string;
  type?: string;
}): SeoSchema => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${toPublicUrl(path)}#webpage`,
  url: toPublicUrl(path),
  name,
  description,
  isPartOf: {
    '@id': `${SITE_URL}/#website`
  },
  about: {
    '@id': `${SITE_URL}/#organization`
  },
  inLanguage: 'en-IN'
});

export const createBreadcrumbSchema = (
  items: Array<{ name: string; path: string }>
): SeoSchema => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: toPublicUrl(item.path)
  }))
});

export const createServiceSchema = ({
  name,
  description,
  path
}: {
  name: string;
  description: string;
  path: string;
}): SeoSchema => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: name,
  name,
  description,
  provider: {
    '@id': `${SITE_URL}/#organization`
  },
  areaServed: 'IN',
  url: toPublicUrl(path)
});

export const createFaqSchema = (
  questions: Array<{ question: string; answer: string }>
): SeoSchema => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
});
