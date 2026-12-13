'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { validateNewsletterEmail } from '@/lib/tatvium-utils';

interface NewsletterFormProps {
  variant?: 'dark' | 'light';
}

export function NewsletterForm({ variant = 'light' }: NewsletterFormProps) {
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
            className={`h-[44px] w-full rounded-full border px-5 text-[15px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
              isDark
                ? 'border-white/25 bg-[#1D1D1F] text-[#FFFFFF] placeholder:text-[#A1A1A6]'
                : 'border-[#00000029] bg-[#FFFFFF] text-[#1D1D1F] placeholder:text-[#444445]'
            }`}
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group relative inline-flex h-[44px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#0076DF] active:scale-[0.98] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
        >
          <span>{status === 'submitting' ? 'Subscribing...' : 'Subscribe'}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </form>

      <div
        id={`newsletter-feedback-${variant}`}
        role="status"
        aria-live="polite"
        className="mt-3 min-h-[20px]"
      >
        {status === 'error' && (
          <p className="inline-flex items-center gap-2 text-[12px] font-medium text-[#D93025]">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </p>
        )}
        {status === 'success' && (
          <p
            className={`inline-flex items-center gap-2 text-[12px] font-medium ${
              isDark ? 'text-[#66B2FF]' : 'text-[#0066CC]'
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
