import {
  BRAND_INFO,
  CASE_STUDIES,
  PRODUCTS,
  SERVICES,
  type CaseStudyArticle,
  type ProductCategory,
  type ProductItem,
  type ServiceItem,
} from './tatvium-data';

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  interest: string;
  company?: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface NewsletterValidationResult {
  valid: boolean;
  error?: string;
}

export interface ConciergeSelection {
  solutionTitle: string;
  solutionType: 'service' | 'product';
  selectedFeatures: string[];
  businessScale: string;
  targetTimeline: string;
  visitorName?: string;
  brandName?: string;
}

export interface ConciergeBlueprint {
  estimatedLaunch: string;
  recommendedTier: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips non-digit characters and normalizes a 10-digit Indian mobile number
 * to international format (91XXXXXXXXXX) for wa.me links.
 */
export function normalizeWhatsAppPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

/**
 * Validates newsletter email input cleanly without substituting defaults.
 */
export function validateNewsletterEmail(email: string): NewsletterValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address (e.g. name@company.com).' };
  }
  return { valid: true };
}

/**
 * Validates contact form fields with explicit field-level messages.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailTrimmed = input.email.trim();
  if (!emailTrimmed || !EMAIL_PATTERN.test(emailTrimmed)) {
    errors.email = 'Please enter a valid work or personal email address.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (10–15 digits).';
  }

  if (!input.interest.trim()) {
    errors.interest = 'Please select a service or product you are interested in.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please share a brief overview of your requirements (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats a clean, structured WhatsApp inquiry message ready to send to Tatvium.
 */
export function formatWhatsAppInquiryMessage(input: ContactFormInput): string {
  const lines = [
    `Hello Tatvium Team,`,
    ``,
    `Can we connect so I can know more about starting a project via tatvium.com?`,
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Phone: ${input.phone.trim()}`,
    ...(input.company && input.company.trim() ? [`Company: ${input.company.trim()}`] : []),
    `Interested In: ${input.interest.trim()}`,
    ``,
    `Project Details:`,
    input.message.trim(),
  ];
  return lines.join('\n');
}

/**
 * Builds an official https://wa.me/ deep link for Tatvium WhatsApp conversations.
 */
export function buildWhatsAppUrl(
  message: string,
  targetPhone: string = BRAND_INFO.whatsappNumber,
): string {
  const normalizedPhone = normalizeWhatsAppPhone(targetPhone);
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a warm, conversational WhatsApp link inviting the visitor to connect and know more.
 */
export function buildQuickConnectWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Hello Tatvium Team, I explored ${topic} on tatvium.com — can we connect so I can know more?`
    : `Hello Tatvium Team, I visited tatvium.com — can we connect so I can know more about your services and products?`;
  return buildWhatsAppUrl(text);
}

/**
 * Backward-compatible alias for quick WhatsApp connection links.
 */
export const buildQuickSupportWhatsAppUrl = buildQuickConnectWhatsAppUrl;

/**
 * Builds an instant personalized blueprint and pre-composed WhatsApp brief
 * from the visitor's interactive concierge taps without requiring a traditional form.
 */
export function buildConciergeBlueprint(selection: ConciergeSelection): ConciergeBlueprint {
  const featureCount = selection.selectedFeatures.length;
  const isProduct = selection.solutionType === 'product';

  let estimatedLaunch = isProduct ? '7–14 Days' : '3–5 Weeks';
  if (selection.businessScale.toLowerCase().includes('enterprise') || featureCount >= 4) {
    estimatedLaunch = isProduct ? '2–3 Weeks' : '5–8 Weeks';
  } else if (selection.businessScale.toLowerCase().includes('multi') || featureCount >= 3) {
    estimatedLaunch = isProduct ? '10–18 Days' : '4–6 Weeks';
  }

  const recommendedTier = selection.businessScale.toLowerCase().includes('enterprise')
    ? 'Enterprise Custom Architecture'
    : selection.businessScale.toLowerCase().includes('multi')
      ? 'Multi-Branch Growth Suite'
      : isProduct
        ? 'Branded Turnkey Launch'
        : 'Core Studio Build';

  const featuresList =
    selection.selectedFeatures.length > 0
      ? selection.selectedFeatures.map((f) => `• ${f}`).join('\n')
      : '• Full tailored consultation';

  const greetingLine = selection.visitorName?.trim()
    ? `Hi Tatvium Team, I'm ${selection.visitorName.trim()}${
        selection.brandName?.trim() ? ` from ${selection.brandName.trim()}` : ''
      }.`
    : `Hi Tatvium Team,`;

  const whatsappMessage = [
    greetingLine,
    `Can we connect so I can know more about my tailored ${selection.solutionTitle} blueprint from tatvium.com?`,
    ``,
    `Selected Solution: ${selection.solutionTitle}`,
    `Business Scale: ${selection.businessScale}`,
    `Preferred Timeline: ${selection.targetTimeline}`,
    `Estimated Launch Window: ${estimatedLaunch}`,
    ``,
    `Key Capabilities Chosen:`,
    featuresList,
  ].join('\n');

  return {
    estimatedLaunch,
    recommendedTier,
    whatsappMessage,
    whatsappUrl: buildWhatsAppUrl(whatsappMessage),
  };
}

/**
 * Builds the direct Google Business Profile (GMB) write-review URL.
 * Supports NEXT_PUBLIC_GMB_PLACE_ID, NEXT_PUBLIC_GMB_REVIEW_URL, or clean Google review search fallback.
 */
export function buildGoogleReviewUrl(env: {
  placeId?: string;
  directUrl?: string;
} = {}): string {
  const direct = env.directUrl?.trim();
  if (direct && /^https?:\/\//i.test(direct)) {
    return direct;
  }

  const placeId = env.placeId?.trim();
  if (placeId) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
  }

  return `https://www.google.com/search?q=${encodeURIComponent('Tatvium tatvium.com Google Reviews')}`;
}

/**
 * Deterministic filter for Tatvium's product catalog.
 */
export function filterProductsByCategory(
  products: ProductItem[],
  category: ProductCategory,
): ProductItem[] {
  if (category === 'all') {
    return products;
  }
  return products.filter((item) => item.category === category);
}

/**
 * Finds a service by its URL slug.
 */
export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/**
 * Finds a product by its URL slug.
 */
export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

/**
 * Finds a case study or engineering guide by its URL slug.
 */
export function getCaseStudyBySlug(slug: string): CaseStudyArticle | undefined {
  return CASE_STUDIES.find((article) => article.slug === slug);
}

/**
 * Resolves a valid canonical site URL across Vercel, Cloud Run, and custom domains.
 */
export function resolveSiteUrl(env: {
  APP_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  VERCEL_URL?: string;
} = {}): string {
  const raw =
    env.APP_URL?.trim() ||
    env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    env.VERCEL_URL?.trim() ||
    BRAND_INFO.url;

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, '');
}

export interface TrishulaHorizonMetrics {
  emblemY: number;
  emblemScale: number;
  glowOpacity: number;
  glowScale: number;
  backWaveX: number;
  midWaveX: number;
  rimOpacity: number;
}

/**
 * Pure scroll-progress curve for the cinematic Liquid Mountain + Trishula horizon.
 * Clamps progress to [0, 1] so scroll-linked transforms remain deterministic in both directions.
 */
export function computeTrishulaHorizonMetrics(progress: number): TrishulaHorizonMetrics {
  const t = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  return {
    emblemY: Number((120 * (1 - t)).toFixed(2)),
    emblemScale: Number((0.86 + 0.14 * t).toFixed(3)),
    glowOpacity: Number((0.2 + 0.8 * t).toFixed(3)),
    glowScale: Number((0.76 + 0.36 * t).toFixed(3)),
    backWaveX: Number((-42 + 76 * t).toFixed(2)),
    midWaveX: Number((36 - 70 * t).toFixed(2)),
    rimOpacity: Number((0.3 + 0.7 * t).toFixed(3)),
  };
}

