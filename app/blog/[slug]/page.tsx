import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ConversionBanner from '@/components/ConversionBanner';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blog';
import { getServiceBySlug } from '@/lib/services';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    alternates: { canonical: absoluteUrl(`/blog/${post.slug}`) },
    openGraph: {
      type: 'article',
      title: post.seoTitle,
      description: post.description,
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedServices = post.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          buildArticleSchema(post),
        ]}
      />

      <article className="mx-auto max-w-4xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: post.category },
          ]}
        />

        <header>
          <p className="text-xs text-[#8EE3B5]">
            <span>{post.category}</span>
            <span aria-hidden="true" className="mx-2 text-white/30">
              ·
            </span>
            <span>{post.readTime}</span>
            <span aria-hidden="true" className="mx-2 text-white/30">
              ·
            </span>
            <time dateTime={post.publishedAt} className="font-mono tabular-nums">
              {post.publishedAt}
            </time>
          </p>
          <h1 className="font-heading mt-4 text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A5B3AC]">
            {post.description}
          </p>
          <p className="mt-4 text-xs text-[#A5B3AC]">By {post.author}</p>
        </header>

        <div className="prose prose-invert prose-base mt-10 max-w-none border-t border-white/10 pt-10 prose-headings:font-heading prose-headings:text-[#F5F7EF] prose-p:text-[#DCE5DF] prose-li:text-[#DCE5DF] prose-strong:text-[#F5F7EF] prose-a:text-[#C6F36B] prose-code:text-[#8EE3B5]">
          <Markdown>{post.content}</Markdown>
        </div>

        {post.references.length > 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#07241e] p-6">
            <h2 className="font-heading text-sm font-semibold text-[#F5F7EF]">
              Further Reading &amp; Official References
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {post.references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#8EE3B5] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#C6F36B]"
                  >
                    <span>{ref.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {relatedServices.length > 0 ? (
          <div className="mt-10 border-t border-white/10 pt-8">
            <h2 className="font-heading text-lg font-semibold text-[#F5F7EF]">
              Related Services
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="rounded-xl border border-white/10 bg-[#07241e] p-4 transition-colors hover:border-[#C6F36B]/50"
                >
                  <p className="font-mono text-xs text-[#8EE3B5]">{service.shortName}</p>
                  <p className="font-heading mt-1 text-sm font-semibold text-[#F5F7EF]">
                    {service.name.replace(/\s*\([^)]*\)/, '')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </article>

      <ConversionBanner />
    </div>
  );
}
