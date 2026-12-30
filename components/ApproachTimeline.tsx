'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { APPROACH_STAGES } from '@/lib/services';
import { cn } from '@/lib/utils';

export default function ApproachTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = APPROACH_STAGES[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div
        role="tablist"
        aria-label="Six-stage digital marketing process"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1"
      >
        {APPROACH_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`approach-panel-${stage.step}`}
              id={`approach-tab-${stage.step}`}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'flex min-h-[48px] items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors',
                isActive
                  ? 'border-[#C6F36B]/60 bg-[#0d3c31] text-[#F5F7EF]'
                  : 'border-white/10 bg-white/[0.02] text-[#A5B3AC] hover:border-white/25 hover:text-[#F5F7EF]'
              )}
            >
              <span
                className={cn(
                  'font-mono text-xs tabular-nums',
                  isActive ? 'text-[#C6F36B]' : 'text-[#8EE3B5]'
                )}
              >
                {stage.step}
              </span>
              <span className="font-heading text-sm font-semibold whitespace-nowrap">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#07241e] p-6 sm:p-8 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            id={`approach-panel-${current.step}`}
            role="tabpanel"
            aria-labelledby={`approach-tab-${current.step}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs tabular-nums text-[#C6F36B]">
              Stage {current.step} of 06 · {current.title}
            </p>
            <h3 className="font-heading mt-3 text-2xl font-semibold leading-snug text-[#F5F7EF]">
              {current.headline}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5B3AC]">
              {current.summary}
            </p>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-[#8EE3B5]">Typical Outputs</p>
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {current.outputs.map((output) => (
                  <li
                    key={output}
                    className="rounded-lg bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F5F7EF]"
                  >
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
