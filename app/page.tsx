import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import TiltServiceCard from '@/components/TiltServiceCard';
import ApproachTimeline from '@/components/ApproachTimeline';
import IndustriesSection from '@/components/IndustriesSection';
import MarketBriefPanel from '@/components/MarketBriefPanel';
import ConversionBanner from '@/components/ConversionBanner';
import { DIFFERENTIATORS, SERVICES } from '@/lib/services';
import { BLOG_POSTS } from '@/lib/blog';
import { absoluteUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: SITE.defaultTitle,
  description: SITE.defaultDescription,
  alternates: {
    canonical: absoluteUrl('/'),
  },
  openGraph: {
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    url: absoluteUrl('/'),
  },
};

export default function HomePage() {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Section 2: Small Business Growth Partner positioning */}
      <section className="border-t border-white/10 bg-[#101817] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#8EE3B5]">Why Digikrishi</p>
            <h2 className="font-heading mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F5F7EF] sm:text-4xl">
              Your Small Business Growth Partner
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A5B3AC]">
              Too many small businesses pay for scattered social posts, unmonitored ads, or template websites that never generate genuine enquiries. Digikrishi takes an analysis-first approach—aligning every campaign, page, and keyword to clear commercial outcomes within an affordable scope.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DIFFERENTIATORS.slice(0, 4).map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-white/10 bg-[#092D25]/45 p-4"
                >
                  <p className="font-mono text-xs tabular-nums text-[#C6F36B]">
                    {item.index}
                  </p>
                  <h3 className="font-heading mt-2 text-base font-semibold text-[#F5F7EF]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A5B3AC]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#092D25]">
              <Image
                src="/images/digital-marketing-strategy-digikrishi.jpg"
                alt="Digikrishi digital marketing strategy planning session around an oak table with analytics wireframes"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Services asymmetric bento grid */}
      <section
        id="services"
        className="scroll-mt-20 border-t border-white/10 bg-[#092D25] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8EE3B5]">Core Capabilities</p>
              <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#F5F7EF] sm:text-4xl">
                Our Digital Marketing Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A5B3AC]">
                Five connected disciplines engineered to strengthen search visibility, build audience credibility, and turn traffic into enquiries.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[#C6F36B] transition-colors hover:text-[#d8fa94]"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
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
        </div>
      </section>

      {/* Section 4: Data-Driven Approach Timeline */}
      <section
        id="approach"
        className="scroll-mt-20 border-t border-white/10 bg-[#061f1a] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium text-[#8EE3B5]">How We Work</p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#F5F7EF] sm:text-4xl">
              Data-Driven Digital Marketing Strategies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A5B3AC]">
              Every campaign follows a structured six-stage cycle so decisions stay grounded in real search demand, user clarity, and measurable enquiry tracking.
            </p>
          </div>

          <ApproachTimeline />
        </div>
      </section>

      {/* Section 5: Industries */}
      <IndustriesSection />

      {/* Section 6: Live Google Search-grounded research panel */}
      <MarketBriefPanel />

      {/* Section 7: Latest SEO & Growth Guides */}
      <section className="border-t border-white/10 bg-[#101817] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8EE3B5]">Practical Reading</p>
              <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#F5F7EF] sm:text-4xl">
                Latest Digital Growth Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[#C6F36B] transition-colors hover:text-[#d8fa94]"
            >
              <span>Browse all guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#092D25]/45 p-6 transition-colors hover:border-[#C6F36B]/50"
              >
                <div>
                  <p className="text-xs text-[#8EE3B5]">
                    {post.category}
                    <span aria-hidden="true" className="mx-2 text-white/30">
                      ·
                    </span>
                    {post.readTime}
                  </p>
                  <h3 className="font-heading mt-3 text-lg font-semibold leading-snug text-[#F5F7EF] transition-colors group-hover:text-[#C6F36B]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A5B3AC]">
                    {post.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs tabular-nums text-[#A5B3AC]">
                  {post.publishedAt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Closing CTA + 3D Conversion Graph */}
      <ConversionBanner />
    </>
  );
}
