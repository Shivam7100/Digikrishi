import { z } from 'zod';

export const marketBriefRequestSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, 'Enter a business category or marketing question (at least 3 characters).')
    .max(180, 'Keep your query concise (under 180 characters).'),
  focus: z.enum(['seo', 'social', 'ads', 'overall']).optional().default('overall'),
});

export type MarketBriefRequest = z.infer<typeof marketBriefRequestSchema>;

export interface GroundedSource {
  url: string;
  title: string;
}

export interface InteractionLike {
  output_text?: string;
  steps?: Array<{
    type?: string;
    content?: Array<{
      type?: string;
      text?: string;
      annotations?: Array<{
        type?: string;
        url?: string;
        title?: string;
      }>;
    }>;
  }>;
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function extractGroundedSources(interaction: InteractionLike): GroundedSource[] {
  const seen = new Set<string>();
  const sources: GroundedSource[] = [];

  for (const step of interaction.steps ?? []) {
    if (step.type !== 'model_output') continue;
    for (const block of step.content ?? []) {
      if (block.type !== 'text') continue;
      for (const ann of block.annotations ?? []) {
        if (ann.type !== 'url_citation' || !ann.url) continue;
        const cleanUrl = ann.url.trim();
        if (!isSafeHttpUrl(cleanUrl) || seen.has(cleanUrl)) continue;
        seen.add(cleanUrl);
        let fallbackTitle = cleanUrl;
        try {
          fallbackTitle = new URL(cleanUrl).hostname.replace(/^www\./, '');
        } catch {
          fallbackTitle = cleanUrl;
        }
        sources.push({
          url: cleanUrl,
          title: ann.title?.trim() || fallbackTitle,
        });
      }
    }
  }

  return sources;
}
