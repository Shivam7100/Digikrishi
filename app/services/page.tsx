import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import TiltServiceCard from '@/components/TiltServiceCard';
import ConversionBanner from '@/components/ConversionBanner';
import JsonLd from '@/components/JsonLd';
import { SERVICES } from '@/lib/services';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Digital Marketing Services | SEO, Social, Ads, Content & Web',
  description:
    'Explore affordable digital marketing services from Digikrishi: SEO, social media marketing, Google Ads management, content writing, and website designing.',
  alternates: { canonical: absoluteUrl('/services') },
};

export default function ServicesIndexPage() {
  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#8EE3B5]">Services</p>
          <h1 className="font-heading mt-3 text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
            Connected Digital Marketing Services for Steady Growth
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A5B3AC] sm:text-lg">
            Whether you need stronger organic rankings, consistent social presence, high-intent Google Ads, clearer website copy, or a fast modern site, each service plugs into one coherent strategy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, idx) => (
            <TiltServiceCard
              key={service.slug}
              service={service}
              className={idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
            />
          ))}
        </div>
      </section>

      <ConversionBanner />
    </div>
  );
}
