import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { absoluteUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Digikrishi handles contact enquiry information and optional analytics consent.',
  alternates: { canonical: absoluteUrl('/privacy-policy') },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#092D25]">
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
        <h1 className="font-heading text-3xl font-bold text-[#F5F7EF] sm:text-4xl">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A5B3AC]">
          <p>
            {SITE.name} respects your privacy. This policy explains what information we collect when you submit an enquiry or use this website.
          </p>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Enquiry details
            </h2>
            <p className="mt-2">
              When you complete our contact form, we collect your name, email address, phone or WhatsApp number, optional business details, service interest, and message solely to respond to your request.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Optional analytics
            </h2>
            <p className="mt-2">
              Analytics scripts (when configured) load only after you explicitly accept the consent prompt. You may decline without affecting any website feature.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Market research tool
            </h2>
            <p className="mt-2">
              Queries entered into the Quick Market &amp; Channel Brief are processed server-side without retaining personal profiles.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Contact
            </h2>
            <p className="mt-2">
              To update or request deletion of your enquiry details, email{' '}
              <a href={`mailto:${SITE.email}`} className="text-[#C6F36B] underline underline-offset-2">
                {SITE.email}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
