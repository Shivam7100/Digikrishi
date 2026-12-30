import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';
import {
  extractGroundedSources,
  marketBriefRequestSchema,
  type InteractionLike,
} from '@/lib/insights';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const parsed = marketBriefRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.flatten().fieldErrors.topic?.[0] ||
          'Please enter a valid business category or marketing question.',
      },
      { status: 400 }
    );
  }

  const { topic, focus } = parsed.data;
  const focusLabel =
    focus === 'seo'
      ? 'SEO and organic search visibility'
      : focus === 'social'
        ? 'social media marketing and content pillars'
        : focus === 'ads'
          ? 'Google Ads and search engine marketing'
          : 'overall digital marketing strategy for a small business';

  try {
    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'You are a pragmatic digital marketing strategist writing for Digikrishi. Provide concise, accurate, grounded Markdown advice (under 220 words) with clear bullet points. Focus strictly on actionable steps, avoid hype or unverified statistics, and never guarantee #1 search rankings.',
      input: `Research current best practices and actionable advice about "${topic}" with primary focus on ${focusLabel}.`,
      tools: [{ type: 'google_search' }],
      store: false,
    });

    const brief = interaction.output_text?.trim();
    if (!brief) {
      return NextResponse.json(
        { error: 'The research service returned an empty response. Please try a slightly different query.' },
        { status: 502 }
      );
    }

    const sources = extractGroundedSources(interaction as InteractionLike);

    return NextResponse.json({
      brief,
      sources,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to complete search-grounded research.';
    const isMissingKey = /GEMINI_API_KEY/i.test(message);
    return NextResponse.json(
      {
        error: isMissingKey
          ? 'Live search research requires GEMINI_API_KEY to be configured in Settings > Secrets.'
          : 'Unable to fetch live search-grounded insights right now. Please try again shortly.',
      },
      { status: isMissingKey ? 503 : 502 }
    );
  }
}
