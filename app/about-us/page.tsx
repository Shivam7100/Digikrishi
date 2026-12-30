import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ConversionBanner from '@/components/ConversionBanner';
import { DynamicAboutOrb } from '@/components/SceneLoaders';
import { CORE_PRINCIPLES, DIFFERENTIATORS } from '@/lib/services';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us | Small Business Digital Marketing Partner',
  description:
    'Learn how Digikrishi helps startups and small businesses grow online with analysis-first SEO, social media marketing, Google Ads, content, and web design.',
  alternates: { canonical: absoluteUrl('/about-us') },
};

export default function AboutPage() {
  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about-us' },
        ])}
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#8EE3B5]">About Digikrishi</p>
            <h1 className="font-heading mt-3 text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
              Focused Digital Marketing Built Around Real Business Growth
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A5B3AC] sm:text-lg">
              Digikrishi exists to give small businesses, local service providers, and startups access to disciplined, strategic digital marketing without enterprise overhead or empty agency promises.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5B3AC]">
              We believe random marketing wastes modest budgets. Every website update, search campaign, content guide, and social calendar we ship starts with an honest audit of buyer intent, technical readiness, and realistic priorities.
            </p>
          </div>

          <div className="h-[340px] w-full sm:h-[380px] lg:col-span-5">
            <DynamicAboutOrb />
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101817] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
            How We Think About Growth
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CORE_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#092D25]/45 p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-[#F5F7EF]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5B3AC]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#061f1a] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
            Why Small Businesses Choose Digikrishi
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((d) => (
              <div
                key={d.index}
                className="rounded-2xl border border-white/10 bg-[#092D25]/50 p-6"
              >
                <p className="font-mono text-xs tabular-nums text-[#C6F36B]">{d.index}</p>
                <h3 className="font-heading mt-3 text-lg font-semibold text-[#F5F7EF]">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5B3AC]">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConversionBanner />
    </div>
  );
}
