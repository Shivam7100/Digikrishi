import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DynamicHeroEcosystem } from './SceneLoaders';
import { SITE } from '@/lib/site';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#092D25] pb-16 pt-24 lg:pb-20 lg:pt-28">
      {/* Subtle top-right radial atmosphere without loud neon gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#8EE3B5]/[0.06] blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="relative z-10 lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.08em] text-[#8EE3B5]">
            {SITE.name}
            <span aria-hidden="true" className="mx-2 text-white/30">
              ·
            </span>
            Digital Marketing Agency
          </p>

          <h1 className="font-heading mt-5 max-w-2xl text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-[#F5F7EF]">
            Affordable Digital Marketing Services That Help Businesses Grow
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A5B3AC] sm:text-lg">
            We are a strategy-first growth partner for small businesses and startups—combining SEO, social media marketing, Google Ads, clear content writing, and fast websites around real enquiry goals.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/contact-us"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C6F36B] px-6 py-3 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88f]"
            >
              <span>{SITE.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-[#F5F7EF] transition-colors hover:border-[#8EE3B5] hover:bg-white/5"
            >
              {SITE.secondaryCta}
            </Link>
          </div>

          {/* Unboxed trust metadata row — no dangling dots on wrapped mobile lines */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="flex flex-col gap-2 text-xs text-[#A5B3AC] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1.5">
              <span className="whitespace-nowrap">Analysis-First Strategy</span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>
              <span className="whitespace-nowrap">Built for Small Business Budgets</span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>
              <span className="whitespace-nowrap">Direct Specialist Support</span>
            </div>
          </div>
        </div>

        <div className="relative h-[360px] w-full sm:h-[430px] lg:col-span-6 lg:h-[520px]">
          <DynamicHeroEcosystem />
        </div>
      </div>
    </section>
  );
}
