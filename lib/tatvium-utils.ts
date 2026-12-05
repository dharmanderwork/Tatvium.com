import { BRAND_INFO, type ProductCategory, type ProductItem } from './tatvium-data';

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
    `I would like to discuss a project via tatvium.com:`,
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
 * Builds an official https://wa.me/ deep link for Tatvium customer support or form submissions.
 */
export function buildWhatsAppUrl(
  message: string,
  targetPhone: string = BRAND_INFO.whatsappNumber,
): string {
  const normalizedPhone = normalizeWhatsAppPhone(targetPhone);
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a pre-filled WhatsApp support link for quick product/service inquiries.
 */
export function buildQuickSupportWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Hello Tatvium Team, I'd like to request details and a demo for ${topic}.`
    : `Hello Tatvium Team, I visited tatvium.com and would like to connect with customer support.`;
  return buildWhatsAppUrl(text);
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
