'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaq } from '@/lib/services';
import { cn } from '@/lib/utils';

export default function FaqAccordion({ faqs }: { faqs: ServiceFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#07241e]">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.03]"
            >
              <span className="font-heading text-base font-medium text-[#F5F7EF]">
                {faq.question}
              </span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 text-[#8EE3B5] transition-transform duration-200',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            {isOpen ? (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#A5B3AC]">
                {faq.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
