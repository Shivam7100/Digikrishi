import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ApproachTimeline from '@/components/ApproachTimeline';
import ConversionBanner from '@/components/ConversionBanner';
import JsonLd from '@/components/JsonLd';
import { APPROACH_STAGES } from '@/lib/services';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Our Approach | Analysis-First Digital Marketing Process',
  description:
    'Discover Digikrishi’s six-stage digital marketing process: Discover, Analyse, Strategise, Execute, Measure, and Optimise.',
  alternates: { canonical: absoluteUrl('/approach') },
};

export default function ApproachPage() {
  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Approach', path: '/approach' },
        ])}
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our Approach' }]} />
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#8EE3B5]">Methodology</p>
          <h1 className="font-heading mt-3 text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
            An Analysis-First Approach to Digital Growth
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A5B3AC] sm:text-lg">
            No random posting, no guesswork ad spend. Every engagement follows a transparent six-stage loop designed to make small business marketing measurable and sustainable.
          </p>
        </div>

        <div className="mt-12">
          <ApproachTimeline />
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101817] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
            Stage-by-Stage Summary
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {APPROACH_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-white/10 bg-[#092D25]/45 p-6"
              >
                <p className="font-mono text-xs tabular-nums text-[#C6F36B]">
                  {stage.step}. {stage.title}
                </p>
                <h3 className="font-heading mt-2 text-lg font-semibold text-[#F5F7EF]">
                  {stage.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5B3AC]">
                  {stage.summary}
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
