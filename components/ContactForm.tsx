'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE } from '@/lib/site';
import { resolveServiceParam } from '@/lib/validation';
import { trackEvent } from '@/lib/analytics';

const SERVICE_OPTIONS = [
  { value: 'seo-services', label: 'Search Engine Optimization (SEO)' },
  { value: 'social-media-marketing', label: 'Social Media Marketing (SMM)' },
  { value: 'search-engine-marketing', label: 'Search Engine Marketing (Google Ads)' },
  { value: 'content-writing', label: 'Professional Content Writing' },
  { value: 'website-designing', label: 'Website Designing & Development' },
  { value: 'general-strategy', label: 'General Digital Growth Strategy' },
] as const;

const BUDGET_OPTIONS = [
  { value: 'undecided', label: 'Not sure yet' },
  { value: 'under-15k', label: 'Under ₹15,000 / month' },
  { value: '15k-35k', label: '₹15,000 – ₹35,000 / month' },
  { value: '35k-75k', label: '₹35,000 – ₹75,000 / month' },
  { value: '75k-plus', label: '₹75,000+ / month' },
] as const;

interface ContactFormProps {
  initialService?: string;
}

export default function ContactForm({ initialService }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [website, setWebsite] = useState('');
  const [service, setService] = useState<string>(resolveServiceParam(initialService));
  const [budget, setBudget] = useState('undecided');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setServerError(null);
    setFieldErrors({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          businessName,
          website,
          service,
          budget,
          message,
          consent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(data?.error || 'Please review the highlighted fields and try again.');
        return;
      }
      setReferenceId(data.referenceId);
      trackEvent('generate_lead', { service });
    } catch {
      setServerError('We could not send your enquiry right now. Please try WhatsApp or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#C6F36B]/40 bg-[#07241e] p-8"
      >
        <CheckCircle2 className="h-9 w-9 text-[#C6F36B]" />
        <h3 className="font-heading mt-4 text-2xl font-semibold text-[#F5F7EF]">
          Enquiry received
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#A5B3AC]">
          Thank you, {name}. Your request has been recorded under reference{' '}
          <span className="font-mono tabular-nums text-[#C6F36B]">{referenceId}</span>. We will respond using the email or phone number provided.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(
              `Hello Digikrishi, I just submitted enquiry ${referenceId} regarding ${service}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C6F36B] px-5 py-2.5 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88f]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{SITE.whatsappCta}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setReferenceId(null);
              setName('');
              setEmail('');
              setPhone('');
              setBusinessName('');
              setWebsite('');
              setMessage('');
              setConsent(false);
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-[#F5F7EF] transition-colors hover:bg-white/5"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-white/10 bg-[#07241e] p-6 sm:p-8"
    >
      {serverError ? (
        <div
          role="alert"
          className="rounded-xl border border-amber-300/30 bg-amber-950/30 p-3.5 text-sm text-amber-100"
        >
          {serverError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#F5F7EF]">
            Full name <span className="text-[#C6F36B]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
          />
          {fieldErrors.name?.[0] ? (
            <p className="mt-1.5 text-xs text-amber-200">{fieldErrors.name[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#F5F7EF]">
            Email address <span className="text-[#C6F36B]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@business.com"
            className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
          />
          {fieldErrors.email?.[0] ? (
            <p className="mt-1.5 text-xs text-amber-200">{fieldErrors.email[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#F5F7EF]">
            Phone or WhatsApp <span className="text-[#C6F36B]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
          />
          {fieldErrors.phone?.[0] ? (
            <p className="mt-1.5 text-xs text-amber-200">{fieldErrors.phone[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-business" className="block text-sm font-medium text-[#F5F7EF]">
            Business name
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Optional"
            className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-service" className="block text-sm font-medium text-[#F5F7EF]">
            Service of interest
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] focus:border-[#C6F36B] focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-budget" className="block text-sm font-medium text-[#F5F7EF]">
            Estimated monthly budget
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] focus:border-[#C6F36B] focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-website" className="block text-sm font-medium text-[#F5F7EF]">
          Current website URL
        </label>
        <input
          id="contact-website"
          name="website"
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder="yourbusiness.com (optional)"
          className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
        />
        {fieldErrors.website?.[0] ? (
          <p className="mt-1.5 text-xs text-amber-200">{fieldErrors.website[0]}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#F5F7EF]">
          Project goals &amp; challenge <span className="text-[#C6F36B]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you offer, who your target customers are, and what growth outcome matters most."
          className="mt-2 w-full rounded-lg border border-white/15 bg-[#101817] px-3.5 py-2.5 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
        />
        {fieldErrors.message?.[0] ? (
          <p className="mt-1.5 text-xs text-amber-200">{fieldErrors.message[0]}</p>
        ) : null}
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#A5B3AC]">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#101817] accent-[#C6F36B]"
          />
          <span>
            I agree that Digikrishi may store and use these details to respond to my enquiry in accordance with the{' '}
            <Link href="/privacy-policy" className="text-[#8EE3B5] underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent?.[0] ? (
          <p className="mt-1.5 text-xs text-amber-200">{fieldErrors.consent[0]}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C6F36B] px-6 py-3 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88f] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting enquiry...</span>
          </>
        ) : (
          <span>Send Strategy Enquiry</span>
        )}
      </button>
    </form>
  );
}
