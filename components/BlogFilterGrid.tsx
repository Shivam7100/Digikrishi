'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '@/lib/blog';
import { cn } from '@/lib/utils';

interface BlogFilterGridProps {
  posts: BlogPost[];
  categories: string[];
}

export default function BlogFilterGrid({ posts, categories }: BlogFilterGridProps) {
  const [selected, setSelected] = useState<string>('All');
  const filtered =
    selected === 'All' ? posts : posts.filter((p) => p.category === selected);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {['All', ...categories].map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={cn(
                'rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors',
                active
                  ? 'bg-[#C6F36B] text-[#092D25]'
                  : 'bg-white/[0.06] text-[#A5B3AC] hover:bg-white/[0.12] hover:text-[#F5F7EF]'
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#07241e] p-6 transition-colors hover:border-[#C6F36B]/50"
          >
            <div>
              <p className="text-xs text-[#8EE3B5]">
                <span>{post.category}</span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span>{post.readTime}</span>
              </p>
              <h2 className="font-heading mt-4 text-lg font-semibold leading-snug text-[#F5F7EF] transition-colors group-hover:text-[#C6F36B]">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5B3AC]">
                {post.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A5B3AC]">
              <time dateTime={post.publishedAt} className="font-mono tabular-nums">
                {post.publishedAt}
              </time>
              <span className="inline-flex items-center gap-1 font-medium text-[#C6F36B]">
                Read guide
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
