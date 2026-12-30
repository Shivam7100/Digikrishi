'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE } from '@/lib/site';

const SEEN_KEY = 'digikrishi_preloader_seen';

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SEEN_KEY) === '1') return;
    } catch {
      return;
    }

    let rafId = 0;
    let hideId = 0;
    const durationMs = 1500;
    let start = 0;

    rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      start = performance.now();
      const step = (now: number) => {
        const pct = Math.min(100, Math.round(((now - start) / durationMs) * 100));
        setProgress(pct);
        if (pct < 100) {
          rafId = window.requestAnimationFrame(step);
        } else {
          try {
            window.sessionStorage.setItem(SEEN_KEY, '1');
          } catch {
            // ignore
          }
          hideId = window.setTimeout(() => setVisible(false), 260);
        }
      };
      rafId = window.requestAnimationFrame(step);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hideId);
    };
  }, []);

  const skip = () => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#061f1a] px-6"
          aria-label="Loading Digikrishi"
        >
          <div className="w-full max-w-sm">
            <div className="flex items-end justify-between">
              <span className="font-heading text-2xl font-semibold tracking-tight text-[#F5F7EF]">
                {SITE.wordmark}
              </span>
              <span className="font-mono text-sm tabular-nums text-[#C6F36B]">
                {progress}%
              </span>
            </div>
            <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#C6F36B] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#A5B3AC]">
              <span>{SITE.tagline}</span>
              <button
                type="button"
                onClick={skip}
                className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#F5F7EF]"
              >
                Skip
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
