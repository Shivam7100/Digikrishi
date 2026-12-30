import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { DynamicConversionGraph } from './SceneLoaders';
import { buildWhatsAppUrl, SITE } from '@/lib/site';

export default function ConversionBanner() {
  return (
    <section className="border-t border-white/10 bg-[#092D25] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-white/10 bg-[#07241e] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#8EE3B5]">Ready When You Are</p>
            <h2 className="font-heading mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F5F7EF] sm:text-4xl">
              {SITE.closingStatement}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A5B3AC]">
              Share your website or current marketing challenge. We will respond with practical, honest next steps tailored to your business goals and budget.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact-us"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C6F36B] px-6 py-3 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88f]"
              >
                <span>{SITE.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-[#F5F7EF] transition-colors hover:border-[#8EE3B5] hover:bg-white/5"
              >
                <MessageCircle className="h-4 w-4 text-[#C6F36B]" />
                <span>{SITE.whatsappCta}</span>
              </a>
            </div>
          </div>

          <div className="h-[240px] w-full sm:h-[260px] lg:col-span-5">
            <DynamicConversionGraph />
          </div>
        </div>
      </div>
    </section>
  );
}
