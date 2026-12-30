'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  LayoutTemplate,
  PenLine,
  Search,
  Share2,
  Target,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/services';
import { cn } from '@/lib/utils';

const ICONS = {
  search: Search,
  share2: Share2,
  target: Target,
  penLine: PenLine,
  layoutTemplate: LayoutTemplate,
} as const;

interface TiltServiceCardProps {
  service: ServiceItem;
  className?: string;
}

export default function TiltServiceCard({ service, className }: TiltServiceCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const Icon = ICONS[service.iconName];

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg) translateY(-2px)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <Link
      ref={cardRef}
      href={service.href}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        'group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d352c]/60 p-6 transition-[transform,border-color,background-color] duration-200 hover:border-[#C6F36B]/50 hover:bg-[#0f3d32]/80 sm:p-7',
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs tabular-nums text-[#8EE3B5]">
            {service.index}. {service.shortName}
          </span>
          <Icon className="h-5 w-5 text-[#A5B3AC] transition-colors group-hover:text-[#C6F36B]" />
        </div>
        <h3 className="font-heading mt-5 text-xl font-semibold leading-snug text-[#F5F7EF]">
          {service.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#A5B3AC]">
          {service.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-medium text-[#C6F36B]">
        <span>Explore service</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
