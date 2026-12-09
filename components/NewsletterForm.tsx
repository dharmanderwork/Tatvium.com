'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { validateNewsletterEmail } from '@/lib/tatvium-utils';

interface NewsletterFormProps {
  variant?: 'dark' | 'light';
}

export function NewsletterForm({ variant = 'dark' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateNewsletterEmail(email);

    if (!validation.valid) {
      setStatus('error');
      setFeedback(validation.error || 'Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not subscribe right now. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Subscribed to Tatvium insights.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network issue while subscribing. Please try again.');
    }
  }

  const isDark = variant === 'dark';

  return (
    <div className="w-full max-w-lg">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor={`newsletter-email-${variant}`} className="sr-only">
            Email address for Tatvium newsletter
          </label>
          <input
            id={`newsletter-email-${variant}`}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') {
                setStatus('idle');
                setFeedback('');
              }
            }}
            placeholder="Enter your work email"
            aria-invalid={status === 'error'}
            aria-describedby={`newsletter-feedback-${variant}`}
            className={`min-h-[46px] w-full rounded-lg border px-4 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] ${
              isDark
                ? 'border-[#332B23] bg-[#1A1612] text-[#FAF3E6] placeholder:text-[#8E8173]'
                : 'border-[#D9C7AE] bg-[#FFFDF8] text-[#171411] placeholder:text-[#8A7D6F]'
            }`}
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] ${
            isDark
              ? 'bg-[#C98A55] text-[#12100E] hover:bg-[#D89B67]'
              : 'bg-[#12100E] text-[#FAF3E6] hover:bg-[#29231D]'
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <span className="relative z-10">
            {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
          </span>
          <span
            aria-hidden="true"
            className="relative z-10 inline-flex h-4 w-4 overflow-hidden items-center justify-center"
          >
            <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-5" />
            <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-200 ease-out group-hover:translate-x-0" />
          </span>
        </button>
      </form>

      <div
        id={`newsletter-feedback-${variant}`}
        role="status"
        aria-live="polite"
        className="mt-3 min-h-[20px]"
      >
        {status === 'error' && (
          <p className="inline-flex items-center gap-2 text-xs font-medium text-[#D97757]">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </p>
        )}
        {status === 'success' && (
          <p
            className={`inline-flex items-center gap-2 text-xs font-medium ${
              isDark ? 'text-[#E3B88C]' : 'text-[#2E6B47]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </p>
        )}
      </div>
    </div>
  );
}
