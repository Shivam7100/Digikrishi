'use client';

import { useState } from 'react';
import Markdown from 'react-markdown';
import { ArrowUpRight, Loader2, Search } from 'lucide-react';
import type { GroundedSource } from '@/lib/insights';
import { cn } from '@/lib/utils';

const FOCUS_OPTIONS = [
  { id: 'overall', label: 'Overall' },
  { id: 'seo', label: 'SEO' },
  { id: 'social', label: 'Social' },
  { id: 'ads', label: 'Google Ads' },
] as const;

const SUGGESTIONS = [
  'Local SEO priorities for dental clinics',
  'Instagram content ideas for boutique cafes',
  'Google Ads basics for home renovation services',
];

export default function MarketBriefPanel() {
  const [topic, setTopic] = useState('');
  const [focus, setFocus] = useState<'overall' | 'seo' | 'social' | 'ads'>('overall');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<string | null>(null);
  const [sources, setSources] = useState<GroundedSource[]>([]);

  const submitTopic = async (rawTopic: string) => {
    const trimmed = rawTopic.trim();
    if (trimmed.length < 3) {
      setError('Please enter at least 3 characters describing your business or question.');
      return;
    }

    setLoading(true);
    setError(null);
    setBrief(null);
    setSources([]);

    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: trimmed, focus }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Unable to generate a live search brief right now.');
        return;
      }
      setBrief(data.brief);
      setSources(Array.isArray(data.sources) ? data.sources : []);
    } catch {
      setError('Network issue while requesting the search brief. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="insights"
      className="scroll-mt-20 border-t border-white/10 bg-[#092D25] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8EE3B5]">Live Search Research</p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#F5F7EF] sm:text-4xl">
            Quick Market &amp; Channel Brief
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A5B3AC]">
            Explore current search visibility trends or channel fundamentals for your industry using live Google Search-grounded research.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#07241e] p-6 sm:p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submitTopic(topic);
            }}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="market-brief-topic"
                className="block text-sm font-medium text-[#F5F7EF]"
              >
                Business category or marketing question
              </label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input
                  id="market-brief-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Local SEO strategy for independent gyms"
                  maxLength={180}
                  className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#101817] px-4 py-2.5 text-sm text-[#F5F7EF] placeholder:text-[#A5B3AC]/60 focus:border-[#C6F36B] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C6F36B] px-6 py-2.5 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88f] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Researching...</span>
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      <span>Get Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-xs text-[#A5B3AC]">Focus:</span>
              {FOCUS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFocus(opt.id)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                    focus === opt.id
                      ? 'bg-[#C6F36B] text-[#092D25]'
                      : 'bg-white/[0.06] text-[#A5B3AC] hover:bg-white/[0.12] hover:text-[#F5F7EF]'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-[#A5B3AC]">
              <span>Try:</span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setTopic(s);
                    void submitTopic(s);
                  }}
                  className="text-left text-[#8EE3B5] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#C6F36B]"
                >
                  {s}
                </button>
              ))}
            </div>
          </form>

          {error ? (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-amber-300/30 bg-amber-950/30 p-4 text-sm text-amber-100"
            >
              {error}
            </div>
          ) : null}

          {brief ? (
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="prose prose-invert prose-sm max-w-none prose-headings:font-heading prose-a:text-[#C6F36B] prose-strong:text-[#F5F7EF] prose-p:text-[#DCE5DF] prose-li:text-[#DCE5DF]">
                <Markdown>{brief}</Markdown>
              </div>

              {sources.length > 0 ? (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-medium text-[#8EE3B5]">Grounded Web Sources</p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {sources.map((src) => (
                      <li key={src.url}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#F5F7EF] transition-colors hover:border-[#C6F36B]/50 hover:text-[#C6F36B]"
                        >
                          <span className="truncate">{src.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8EE3B5] group-hover:text-[#C6F36B]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
