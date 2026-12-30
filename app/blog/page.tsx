import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogFilterGrid from '@/components/BlogFilterGrid';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS, getBlogCategories } from '@/lib/blog';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Digital Marketing Blog & SEO Guides',
  description:
    'Practical digital marketing guides covering technical SEO, local search, Google Ads vs SEO, content strategy, and small business website conversion.',
  alternates: { canonical: absoluteUrl('/blog') },
};

export default function BlogIndexPage() {
  const categories = getBlogCategories();

  return (
    <div className="bg-[#092D25]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#8EE3B5]">Knowledge Library</p>
          <h1 className="font-heading mt-3 text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-tight tracking-tight text-[#F5F7EF]">
            Practical Digital Marketing Guides
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A5B3AC] sm:text-lg">
            Plain-language playbooks on SEO, social media strategy, Google Ads management, helpful content, and conversion-focused website design.
          </p>
        </div>

        <div className="mt-10">
          <BlogFilterGrid posts={BLOG_POSTS} categories={categories} />
        </div>
      </section>
    </div>
  );
}
