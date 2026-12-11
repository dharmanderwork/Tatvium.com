import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_STUDIES, HOME_FAQS, PRODUCTS, SERVICES } from './tatvium-data';
import {
  buildCaseStudyGraph,
  buildFaqSchema,
  buildHomePageGraph,
  buildOrganizationGraph,
  buildProductPageGraph,
  buildServicePageGraph,
} from './tatvium-schema';
import {
  buildConciergeBlueprint,
  buildGoogleReviewUrl,
  buildQuickConnectWhatsAppUrl,
  buildWhatsAppUrl,
  computeTrishulaHorizonMetrics,
  filterProductsByCategory,
  formatWhatsAppInquiryMessage,
  getCaseStudyBySlug,
  getProductBySlug,
  getServiceBySlug,
  normalizeWhatsAppPhone,
  resolveSiteUrl,
  validateContactForm,
  validateNewsletterEmail,
} from './tatvium-utils';

test('resolveSiteUrl normalizes Vercel hostnames and falls back cleanly to tatvium.com', () => {
  assert.equal(resolveSiteUrl({}), 'https://tatvium.com');
  assert.equal(
    resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'tatvium.com/' }),
    'https://tatvium.com',
  );
  assert.equal(
    resolveSiteUrl({ VERCEL_URL: 'tatvium-preview.vercel.app' }),
    'https://tatvium-preview.vercel.app',
  );
  assert.equal(
    resolveSiteUrl({ APP_URL: 'https://tatvium.com/' }),
    'https://tatvium.com',
  );
});

test('normalizeWhatsAppPhone normalizes 10-digit Indian phone numbers with country code', () => {
  assert.equal(normalizeWhatsAppPhone('93553 24174'), '919355324174');
  assert.equal(normalizeWhatsAppPhone('+91 93553-24174'), '919355324174');
});

test('validateNewsletterEmail rejects empty or malformed emails and accepts valid emails', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('founder@tatvium.com').valid, true);
});

test('validateContactForm catches missing required fields and accepts complete valid submissions', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'bad-email',
    phone: '123',
    interest: '',
    message: 'hi',
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.interest);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Aarav Verma',
    email: 'aarav@example.com',
    phone: '9876543210',
    interest: 'Restaurant Management System',
    company: 'Spice Atelier',
    message: 'We need table booking and live kitchen order tracking for two outlets.',
  });

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppUrl encodes inquiry text cleanly against Tatvium number 93553 24174', () => {
  const msg = formatWhatsAppInquiryMessage({
    name: 'Priya Nair',
    email: 'priya@studio.in',
    phone: '9811122233',
    interest: 'Gym Management Software',
    message: 'Looking for workout plans and QR attendance tracking.',
  });
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/919355324174?text='));
  assert.ok(decodeURIComponent(url).includes('Gym Management Software'));
  assert.ok(decodeURIComponent(url).includes('Priya Nair'));
});

test('buildQuickConnectWhatsAppUrl uses conversational connect copy without support jargon', () => {
  const url = buildQuickConnectWhatsAppUrl('Custom E-Commerce Store');
  const decoded = decodeURIComponent(url);
  assert.ok(url.startsWith('https://wa.me/919355324174?text='));
  assert.ok(decoded.includes('can we connect so I can know more'));
  assert.ok(decoded.includes('Custom E-Commerce Store'));
});

test('buildConciergeBlueprint produces estimated launch window and structured WhatsApp deep link', () => {
  const blueprint = buildConciergeBlueprint({
    solutionTitle: 'Restaurant Management System',
    solutionType: 'product',
    selectedFeatures: ['Interactive Floor-Plan Table Booking', 'Live Kitchen Order Tracking (KOT)'],
    businessScale: 'Multi-Outlet / Growing',
    targetTimeline: 'Within 2–3 Weeks',
    visitorName: 'Rohan',
    brandName: 'Saffron House',
  });

  assert.equal(blueprint.estimatedLaunch, '10–18 Days');
  assert.equal(blueprint.recommendedTier, 'Multi-Branch Growth Suite');
  assert.ok(blueprint.whatsappUrl.startsWith('https://wa.me/919355324174?text='));
  assert.ok(blueprint.whatsappMessage.includes('Rohan'));
  assert.ok(blueprint.whatsappMessage.includes('Saffron House'));
  assert.ok(blueprint.whatsappMessage.includes('Live Kitchen Order Tracking (KOT)'));
});

test('buildGoogleReviewUrl resolves Place ID, direct GMB URL, and fallback cleanly', () => {
  assert.equal(
    buildGoogleReviewUrl({ placeId: 'ChIJ_TEST_PLACE_ID' }),
    'https://search.google.com/local/writereview?placeid=ChIJ_TEST_PLACE_ID',
  );
  assert.equal(
    buildGoogleReviewUrl({ directUrl: 'https://g.page/r/tatvium/review' }),
    'https://g.page/r/tatvium/review',
  );
  assert.ok(buildGoogleReviewUrl({}).startsWith('https://www.google.com/search?q='));
});

test('slug lookup helpers return matching services and products', () => {
  assert.equal(getServiceBySlug('software-development')?.title, 'Software Development');
  assert.equal(getServiceBySlug('unknown-service'), undefined);
  assert.equal(getProductBySlug('gym-management-software')?.name, 'Gym Management Software');
  assert.equal(getProductBySlug('unknown-product'), undefined);
});

test('filterProductsByCategory returns all or matching products', () => {
  assert.equal(filterProductsByCategory(PRODUCTS, 'all').length, 3);
  assert.equal(filterProductsByCategory(PRODUCTS, 'hospitality').length, 1);
  assert.equal(filterProductsByCategory(PRODUCTS, 'commerce')[0].id, 'custom-ecommerce');
  assert.equal(filterProductsByCategory(PRODUCTS, 'fitness')[0].id, 'gym-management');
});

test('computeTrishulaHorizonMetrics maps continuous scroll progress smoothly and clamps bounds', () => {
  const start = computeTrishulaHorizonMetrics(0);
  const mid = computeTrishulaHorizonMetrics(0.5);
  const full = computeTrishulaHorizonMetrics(1);

  assert.equal(start.emblemY, 120);
  assert.equal(mid.emblemY, 60);
  assert.equal(full.emblemY, 0);
  assert.ok(start.glowOpacity < mid.glowOpacity && mid.glowOpacity < full.glowOpacity);
  assert.ok(start.backWaveX < full.backWaveX);
  assert.ok(start.midWaveX > full.midWaveX);

  assert.deepEqual(computeTrishulaHorizonMetrics(-0.5), start);
  assert.deepEqual(computeTrishulaHorizonMetrics(2.5), full);
});

test('Schema.org JSON-LD graphs emit valid Organization, LocalBusiness, FAQPage, Service, SoftwareApplication, and Article schemas', () => {
  const orgGraph = buildOrganizationGraph('https://tatvium.com');
  assert.equal(orgGraph['@context'], 'https://schema.org');
  const types = orgGraph['@graph'].map((node) => node['@type']);
  assert.ok(types.includes('Organization'));
  assert.ok(types.includes('ProfessionalService'));
  assert.ok(types.includes('WebSite'));
  assert.ok(types.includes('ItemList'));

  const localBusiness = orgGraph['@graph'].find((n) => n['@type'] === 'ProfessionalService') as {
    address?: { addressLocality?: string; addressCountry?: string };
  };
  assert.equal(localBusiness?.address?.addressLocality, 'Noida');
  assert.equal(localBusiness?.address?.addressCountry, 'IN');

  const homeGraph = buildHomePageGraph('https://tatvium.com');
  assert.equal(homeGraph['@graph'].length, 2);

  const faqSchema = buildFaqSchema(HOME_FAQS);
  assert.equal(faqSchema['@type'], 'FAQPage');
  assert.equal(faqSchema.mainEntity.length, HOME_FAQS.length);
  for (const item of faqSchema.mainEntity) {
    assert.ok(item.acceptedAnswer.text.trim().length > 20);
  }

  const serviceGraph = buildServicePageGraph('https://tatvium.com', SERVICES[0]);
  assert.ok(serviceGraph['@graph'].some((n) => n['@type'] === 'Service'));
  assert.ok(serviceGraph['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));

  const productGraph = buildProductPageGraph('https://tatvium.com', PRODUCTS[0]);
  assert.ok(productGraph['@graph'].some((n) => n['@type'] === 'SoftwareApplication'));
  assert.ok(productGraph['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));

  const study = getCaseStudyBySlug('restaurant-management-software-india');
  assert.ok(study);
  assert.equal(CASE_STUDIES.length, 4);
  const articleGraph = buildCaseStudyGraph('https://tatvium.com', study);
  assert.ok(articleGraph['@graph'].some((n) => n['@type'] === 'Article'));
  assert.ok(articleGraph['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));
});


