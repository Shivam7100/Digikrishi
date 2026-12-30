import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqAccordion from '@/components/FaqAccordion';
import ConversionBanner from '@/components/ConversionBanner';
import JsonLd from '@/components/JsonLd';
import { getServiceBySlug, SERVICES } from '@/lib/services';
import { getBlogPostBySlug } from '@/lib/blog';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: { absolute: service.seoTitle },
    description: service.seoDescription,
    alternates: { canonical: absoluteUrl(service.href) },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: absoluteUrl(service.href),
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedPosts = service.relatedBlogSlugs
    .map((bs) => getBlogPostBySlug(bs))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.shortName, path: service.href },
          ]),
          buildServiceSchema(service),
          buildFaqSchema(service.faqs),
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.shortName },
          ]}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tabular-nums text-[#8EE3B5]">
              Service {service.index} · {service.name}
            </p>
            <h1 className="font-heading mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
              {service.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A5B3AC] sm:text-lg">
              {service.overview}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact-us?service=${service.slug}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#C6F36B] px-6 py-3 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88f]"
              >
                <span>Request {service.shortName} Strategy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/approach"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-[#F5F7EF] transition-colors hover:bg-white/5"
              >
                See Our Process
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-[#07241e] p-6 lg:col-span-4">
            <h2 className="font-heading text-base font-semibold text-[#F5F7EF]">
              Ideal for
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#A5B3AC]">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101817] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
            What Is Included
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.deliverables.map((d) => (
              <div
                key={d.title}
                className="rounded-2xl border border-white/10 bg-[#092D25]/45 p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-[#F5F7EF]">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5B3AC]">
                  {d.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#061f1a] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
            How We Execute {service.shortName}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.methodology.map((m) => (
              <div
                key={m.step}
                className="rounded-2xl border border-white/10 bg-[#092D25]/45 p-6"
              >
                <p className="font-mono text-xs tabular-nums text-[#C6F36B]">
                  Step {m.step}
                </p>
                <h3 className="font-heading mt-2 text-base font-semibold text-[#F5F7EF]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5B3AC]">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#092D25] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion faqs={service.faqs} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl font-bold text-[#F5F7EF] sm:text-3xl">
              Related Guides
            </h2>
            <div className="mt-6 space-y-4">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block rounded-xl border border-white/10 bg-[#07241e] p-5 transition-colors hover:border-[#C6F36B]/50"
                >
                  <p className="text-xs text-[#8EE3B5]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="font-heading mt-2 text-base font-semibold text-[#F5F7EF]">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium text-[#8EE3B5]">Explore other services</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#A5B3AC]">
                {otherServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#C6F36B]"
                  >
                    {s.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConversionBanner />
    </div>
  );
}
