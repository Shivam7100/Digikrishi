import Image from 'next/image';
import { Briefcase, Compass, Dumbbell, Home } from 'lucide-react';
import { INDUSTRIES, type IndustryItem } from '@/lib/services';

function MotifVisual({ motif }: { motif: NonNullable<IndustryItem['motif']> }) {
  const map = {
    startups: { icon: Compass, label: 'Launch Architecture' },
    consulting: { icon: Briefcase, label: 'Authority Systems' },
    fitness: { icon: Dumbbell, label: 'Local Discovery' },
    local: { icon: Home, label: 'Service Areas' },
  } as const;
  const { icon: Icon, label } = map[motif];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b332a] p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-[#8EE3B5]">{label}</span>
        <Icon className="h-5 w-5 text-[#C6F36B]" />
      </div>
      <div className="flex items-end gap-1.5" aria-hidden="true">
        {[28, 44, 38, 60, 52, 74].map((h, i) => (
          <span
            key={i}
            className="w-full rounded-sm bg-[#8EE3B5]/20"
            style={{ height: `${h}px` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="scroll-mt-20 border-t border-white/10 bg-[#101817] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8EE3B5]">Industries We Support</p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#F5F7EF] sm:text-4xl">
            Tailored Strategies Across Growing Sectors
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A5B3AC]">
            Search intent and buying cycles differ sharply by industry. We shape channel priorities around how customers actually research and choose your business.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#092D25]/45"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b332a]">
                {ind.image ? (
                  <Image
                    src={ind.image}
                    alt={ind.alt || ind.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <MotifVisual motif={ind.motif || 'startups'} />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-[#8EE3B5]">{ind.focus}</p>
                <h3 className="font-heading mt-2 text-lg font-semibold text-[#F5F7EF]">
                  {ind.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5B3AC]">
                  {ind.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
