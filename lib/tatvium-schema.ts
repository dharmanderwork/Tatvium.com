import {
  BRAND_INFO,
  CASE_STUDIES,
  PRODUCTS,
  SERVICES,
  type CaseStudyArticle,
  type FaqItem,
  type ProductItem,
  type ServiceItem,
} from './tatvium-data';

/**
 * Pure Schema.org JSON-LD graph builders for Rich Results validation.
 * Every builder accepts a resolved `baseUrl` and produces deterministic,
 * crawler-safe structured data with zero empty strings.
 */

export function buildOrganizationGraph(baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const orgId = `${cleanBase}/#organization`;
  const localBusinessId = `${cleanBase}/#localbusiness`;
  const websiteId = `${cleanBase}/#website`;
  const ogImageUrl = `${cleanBase}/opengraph-image`;
  const logoUrl = `${cleanBase}/assets/aistudio/6_20261205_003104_0005_34eb6368.png`;

  const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: BRAND_INFO.streetAddress,
    addressLocality: BRAND_INFO.city,
    addressRegion: BRAND_INFO.region,
    postalCode: BRAND_INFO.postalCode,
    addressCountry: BRAND_INFO.countryCode,
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: BRAND_INFO.legalName,
        alternateName: BRAND_INFO.name,
        url: cleanBase,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 1536,
          height: 1024,
        },
        image: ogImageUrl,
        description:
          'Independent software solutions studio in Noida, India crafting bespoke web platforms, mobile apps, UI/UX design, and turnkey Restaurant, E-Commerce, and Gym Management software.',
        foundingDate: BRAND_INFO.foundingDate,
        founder: {
          '@type': 'Person',
          name: BRAND_INFO.founderName,
          jobTitle: BRAND_INFO.founderRole,
        },
        email: BRAND_INFO.email,
        telephone: `+91-${BRAND_INFO.phoneRaw}`,
        address: postalAddress,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: `+91-${BRAND_INFO.phoneRaw}`,
            contactType: 'sales',
            areaServed: ['IN', 'US', 'GB', 'AE', 'Worldwide'],
            availableLanguage: ['English', 'Hindi'],
          },
        ],
        sameAs: [BRAND_INFO.instagramUrl, BRAND_INFO.linkedinUrl, BRAND_INFO.twitterUrl],
        knowsAbout: [
          'Custom Software Development',
          'Mobile App Creation',
          'Custom UI/UX Design',
          'Restaurant Management Software India',
          'Custom E-Commerce Store Development',
          'Gym Management Software',
          'Core Web Vitals Optimization',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': localBusinessId,
        name: BRAND_INFO.legalName,
        url: cleanBase,
        image: ogImageUrl,
        telephone: `+91-${BRAND_INFO.phoneRaw}`,
        email: BRAND_INFO.email,
        priceRange: '₹₹–₹₹₹',
        address: postalAddress,
        areaServed: [
          { '@type': 'City', name: 'Noida' },
          { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:30',
            closes: '19:30',
          },
        ],
        parentOrganization: { '@id': orgId },
        sameAs: [BRAND_INFO.instagramUrl, BRAND_INFO.linkedinUrl],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: cleanBase,
        name: BRAND_INFO.name,
        description:
          'Custom software development, mobile apps, UI/UX design, and ready business products by Tatvium.',
        inLanguage: 'en-IN',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'ItemList',
        '@id': `${cleanBase}/#catalog`,
        name: 'Tatvium Software Services & Business Products',
        itemListElement: [
          ...SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${cleanBase}/services/${service.slug}`,
            item: {
              '@type': 'Service',
              name: service.title,
              serviceType: service.title,
              url: `${cleanBase}/services/${service.slug}`,
              description: service.shortDesc,
              areaServed: ['India', 'Worldwide'],
              provider: { '@id': orgId },
            },
          })),
          ...PRODUCTS.map((product, index) => ({
            '@type': 'ListItem',
            position: SERVICES.length + index + 1,
            url: `${cleanBase}/products/${product.slug}`,
            item: {
              '@type': 'SoftwareApplication',
              name: product.name,
              url: `${cleanBase}/products/${product.slug}`,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web, iOS, Android',
              description: product.summary,
              featureList: product.highlights.join(', '),
              publisher: { '@id': orgId },
            },
          })),
        ],
      },
    ],
  };
}

export function buildHomePageGraph(baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const orgId = `${cleanBase}/#organization`;
  const websiteId = `${cleanBase}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${cleanBase}/#webpage`,
        url: `${cleanBase}/`,
        name: 'Tatvium — Software Development, Mobile Apps & Business Products',
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ItemList',
        name: 'Tatvium Case Studies & Engineering Guides',
        itemListElement: CASE_STUDIES.map((study, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${cleanBase}/insights/${study.slug}`,
          name: study.title,
        })),
      },
    ],
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  baseUrl: string,
  crumbs: { name: string; path: string }[],
) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${cleanBase}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`,
    })),
  };
}

export function buildServicePageGraph(baseUrl: string, service: ServiceItem) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${cleanBase}/services/${service.slug}#service`,
        name: service.title,
        serviceType: service.seoAnchorLabel,
        url: `${cleanBase}/services/${service.slug}`,
        description: service.fullDesc,
        provider: {
          '@type': 'Organization',
          '@id': `${cleanBase}/#organization`,
          name: BRAND_INFO.legalName,
          url: cleanBase,
        },
        areaServed: ['India', 'Worldwide'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} Deliverables`,
          itemListElement: service.deliverables.map((deliverable) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: deliverable,
            },
          })),
        },
      },
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.title, path: `/services/${service.slug}` },
      ]),
    ],
  };
}

export function buildProductPageGraph(baseUrl: string, product: ProductItem) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${cleanBase}/products/${product.slug}#software`,
        name: product.name,
        url: `${cleanBase}/products/${product.slug}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        description: product.description,
        featureList: product.highlights.join(', '),
        publisher: {
          '@type': 'Organization',
          '@id': `${cleanBase}/#organization`,
          name: BRAND_INFO.legalName,
          url: cleanBase,
        },
      },
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: product.name, path: `/products/${product.slug}` },
      ]),
    ],
  };
}

export function buildCaseStudyGraph(baseUrl: string, article: CaseStudyArticle) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const articleUrl = `${cleanBase}/insights/${article.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        url: articleUrl,
        image: `${cleanBase}/opengraph-image`,
        inLanguage: 'en-IN',
        author: {
          '@type': 'Person',
          name: article.authorName,
          jobTitle: article.authorRole,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${cleanBase}/#organization`,
          name: BRAND_INFO.legalName,
          logo: {
            '@type': 'ImageObject',
            url: `${cleanBase}/assets/aistudio/6_20261205_003104_0005_34eb6368.png`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
      },
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Case Studies & Guides', path: '/insights' },
        { name: article.title, path: `/insights/${article.slug}` },
      ]),
    ],
  };
}
