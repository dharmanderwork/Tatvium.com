'use client';

import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { BRAND_INFO, INQUIRY_INTEREST_OPTIONS } from '@/lib/tatvium-data';
import {
  buildWhatsAppUrl,
  formatWhatsAppInquiryMessage,
  validateContactForm,
  type ContactFormInput,
} from '@/lib/tatvium-utils';

interface WhatsAppContactFormProps {
  defaultInterest?: string;
}

export function WhatsAppContactForm({ defaultInterest = '' }: WhatsAppContactFormProps) {
  const initialInterest = INQUIRY_INTEREST_OPTIONS.includes(
    defaultInterest as (typeof INQUIRY_INTEREST_OPTIONS)[number],
  )
    ? defaultInterest
    : INQUIRY_INTEREST_OPTIONS[0];

  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: initialInterest,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    formattedMessage: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField<K extends keyof ContactFormInput>(key: K, value: ContactFormInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateContactForm(form);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setSubmitting(false);
        return;
      }

      setSubmittedPayload({
        whatsappUrl: data.whatsappUrl,
        formattedMessage: data.formattedMessage,
      });
    } catch {
      const formattedMessage = formatWhatsAppInquiryMessage(form);
      setSubmittedPayload({
        whatsappUrl: buildWhatsAppUrl(formattedMessage),
        formattedMessage,
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopy() {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    setSubmittedPayload(null);
    setForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      interest: initialInterest,
      message: '',
    });
    setErrors({});
  }

  if (submittedPayload) {
    return (
      <div
        className="rounded-xl border border-[#DFCBB0] bg-[#FFFDF8] p-6 sm:p-8 space-y-6"
        role="region"
        aria-label="WhatsApp inquiry ready"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="h-6 w-6 text-[#2E6B47] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#171411]">
              Your WhatsApp Inquiry Is Ready
            </h3>
            <p className="mt-1 text-sm text-[#574D42]">
              Click below to send your structured project brief directly to Tatvium on
              WhatsApp ({BRAND_INFO.phoneDisplay}).
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-[#E7D8C2] bg-[#FAF3E6] p-4">
          <p className="text-xs font-medium text-[#7B6E60] mb-2">Prepared WhatsApp Message</p>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#262019]">
            {submittedPayload.formattedMessage}
          </pre>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={submittedPayload.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-6 py-3 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
          >
            <MessageCircle className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
            <span>Send Directly on WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#D4C0A4] bg-transparent px-4 py-2.5 text-sm font-medium text-[#2A241E] whitespace-nowrap transition-colors hover:bg-[#F3E7D3]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#2E6B47]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Message</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#6B5F52] whitespace-nowrap transition-colors hover:text-[#171411]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>New Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#DFCBB0] bg-[#FFFDF8] p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171411]">
          Send a Direct WhatsApp Brief
        </h2>
        <p className="mt-1.5 text-sm text-[#574D42]">
          Fill in your project details below. We format your brief and connect you straight to
          our engineering desk on WhatsApp ({BRAND_INFO.phoneDisplay}).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#262019] mb-1.5">
            Full Name <span className="text-[#A86A3A]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="min-h-[44px] w-full rounded-lg border border-[#D8C6AC] bg-[#FAF3E6]/45 px-3.5 py-2.5 text-sm text-[#171411] placeholder:text-[#8E8172] transition-colors focus:border-[#A86A3A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]/30"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93815]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#262019] mb-1.5">
            Email Address <span className="text-[#A86A3A]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="min-h-[44px] w-full rounded-lg border border-[#D8C6AC] bg-[#FAF3E6]/45 px-3.5 py-2.5 text-sm text-[#171411] placeholder:text-[#8E8172] transition-colors focus:border-[#A86A3A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]/30"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93815]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#262019] mb-1.5">
            Phone / WhatsApp Number <span className="text-[#A86A3A]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className="min-h-[44px] w-full rounded-lg border border-[#D8C6AC] bg-[#FAF3E6]/45 px-3.5 py-2.5 text-sm text-[#171411] placeholder:text-[#8E8172] transition-colors focus:border-[#A86A3A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]/30"
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93815]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-[#262019] mb-1.5">
            Company / Business Name
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company || ''}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Optional"
            className="min-h-[44px] w-full rounded-lg border border-[#D8C6AC] bg-[#FAF3E6]/45 px-3.5 py-2.5 text-sm text-[#171411] placeholder:text-[#8E8172] transition-colors focus:border-[#A86A3A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-interest" className="block text-sm font-medium text-[#262019] mb-1.5">
          Service or Product Needed <span className="text-[#A86A3A]">*</span>
        </label>
        <select
          id="contact-interest"
          name="interest"
          value={form.interest}
          onChange={(e) => updateField('interest', e.target.value)}
          aria-invalid={Boolean(errors.interest)}
          className="min-h-[44px] w-full rounded-lg border border-[#D8C6AC] bg-[#FAF3E6]/45 px-3.5 py-2.5 text-sm text-[#171411] transition-colors focus:border-[#A86A3A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]/30"
        >
          {INQUIRY_INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.interest && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93815]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.interest}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#262019] mb-1.5">
          Project Brief <span className="text-[#A86A3A]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tell us about your goals, preferred timeline, or product demo request..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="w-full rounded-lg border border-[#D8C6AC] bg-[#FAF3E6]/45 px-3.5 py-2.5 text-sm text-[#171411] placeholder:text-[#8E8172] transition-colors focus:border-[#A86A3A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]/30"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93815]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#12100E] px-7 py-3 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-all duration-200 hover:bg-[#29231D] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
        >
          <MessageCircle className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
          <span>{submitting ? 'Preparing Message...' : 'Prepare & Send on WhatsApp'}</span>
        </button>

        <p className="text-xs text-[#6B5F52]">
          Typical response time: under 2 business hours.
        </p>
      </div>
    </form>
  );
}
