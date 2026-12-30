import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { absoluteUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing use of the Digikrishi website and informational marketing guides.',
  alternates: { canonical: absoluteUrl('/terms') },
};

export default function TermsPage() {
  return (
    <div className="bg-[#092D25]">
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of Use' }]} />
        <h1 className="font-heading text-3xl font-bold text-[#F5F7EF] sm:text-4xl">
          Terms of Use
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A5B3AC]">
          <p>
            By accessing this website, you agree to use its content and tools responsibly and for lawful purposes.
          </p>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Informational content
            </h2>
            <p className="mt-2">
              Articles, service descriptions, and search-grounded market briefs on this site are provided for general educational guidance and do not constitute guaranteed performance outcomes.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Service engagements
            </h2>
            <p className="mt-2">
              Specific deliverables, timelines, and commercial fees are confirmed in writing before any project begins.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Contact
            </h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{' '}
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
