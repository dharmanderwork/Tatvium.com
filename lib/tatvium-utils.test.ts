import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from './tatvium-data';
import {
  buildQuickSupportWhatsAppUrl,
  buildWhatsAppUrl,
  filterProductsByCategory,
  formatWhatsAppInquiryMessage,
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

test('buildQuickSupportWhatsAppUrl builds topic-aware support deep link', () => {
  const url = buildQuickSupportWhatsAppUrl('Custom E-Commerce Store');
  assert.ok(url.startsWith('https://wa.me/919355324174?text='));
  assert.ok(decodeURIComponent(url).includes('Custom E-Commerce Store'));
});

test('filterProductsByCategory returns all or matching products', () => {
  assert.equal(filterProductsByCategory(PRODUCTS, 'all').length, 3);
  assert.equal(filterProductsByCategory(PRODUCTS, 'hospitality').length, 1);
  assert.equal(filterProductsByCategory(PRODUCTS, 'commerce')[0].id, 'custom-ecommerce');
  assert.equal(filterProductsByCategory(PRODUCTS, 'fitness')[0].id, 'gym-management');
});
