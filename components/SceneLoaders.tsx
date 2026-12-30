'use client';

import dynamic from 'next/dynamic';

export const DynamicHeroEcosystem = dynamic(
  () => import('./three/HeroGrowthEcosystem'),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full rounded-2xl border border-white/10 bg-[#07241e]/60" />
    ),
  }
);

export const DynamicAboutOrb = dynamic(
  () => import('./three/AboutIntelligenceOrb'),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full rounded-2xl border border-white/10 bg-[#07241e]/60" />
    ),
  }
);

export const DynamicConversionGraph = dynamic(
  () => import('./three/ConversionGrowthGraph'),
  {
    ssr: false,
    loading: () => <div className="h-full w-full" />,
  }
);
