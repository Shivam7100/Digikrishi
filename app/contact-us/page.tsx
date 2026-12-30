import type { Metadata } from 'next';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { absoluteUrl, buildWhatsAppUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us | Start Your Digital Growth Strategy',
  description:
    'Get in touch with Digikrishi for affordable SEO, social media marketing, Google Ads, content writing, or website designing services.',
  alternates: { canonical: absoluteUrl('/contact-us') },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact-us' },
        ])}
      />

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#8EE3B5]">Contact Digikrishi</p>
            <h1 className="font-heading mt-3 text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
              Let&apos;s Build Your Digital Growth Strategy
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A5B3AC]">
              Tell us about your business, website, and priorities. We will review your enquiry carefully and reply with practical next steps—no pushy sales scripts.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-8">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#07241e] p-4 transition-colors hover:border-[#C6F36B]/50"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#8EE3B5]" />
                <div>
                  <p className="text-xs text-[#A5B3AC]">Email</p>
                  <p className="text-sm font-medium text-[#F5F7EF]">{SITE.email}</p>
                </div>
              </a>

              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#07241e] p-4 transition-colors hover:border-[#C6F36B]/50"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#8EE3B5]" />
                <div>
                  <p className="text-xs text-[#A5B3AC]">Phone</p>
                  <p className="font-mono text-sm font-medium tabular-nums text-[#F5F7EF]">
                    {SITE.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#C6F36B]/30 bg-[#0b382d] p-4 transition-colors hover:border-[#C6F36B]"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-[#C6F36B]" />
                <div>
                  <p className="text-xs text-[#8EE3B5]">Direct Chat</p>
                  <p className="text-sm font-semibold text-[#F5F7EF]">
                    {SITE.whatsappCta}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialService={service} />
          </div>
        </div>
      </section>
    </div>
  );
}
