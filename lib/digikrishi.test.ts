import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contactEnquirySchema,
  generateReferenceId,
  normalizeWebsiteUrl,
  resolveServiceParam,
} from './validation';
import { extractGroundedSources, marketBriefRequestSchema } from './insights';
import { buildWhatsAppUrl, absoluteUrl } from './site';
import { SERVICES, getServiceBySlug } from './services';
import { BLOG_POSTS, getBlogPostBySlug } from './blog';

test('normalizeWebsiteUrl adds https scheme when missing', () => {
  assert.equal(normalizeWebsiteUrl('digikrishi.com'), 'https://digikrishi.com');
  assert.equal(normalizeWebsiteUrl('http://example.org'), 'http://example.org');
  assert.equal(normalizeWebsiteUrl('  '), '');
});

test('resolveServiceParam maps aliases accurately', () => {
  assert.equal(resolveServiceParam('seo'), 'seo-services');
  assert.equal(resolveServiceParam('SMM'), 'social-media-marketing');
  assert.equal(resolveServiceParam('google-ads'), 'search-engine-marketing');
  assert.equal(resolveServiceParam('web'), 'website-designing');
  assert.equal(resolveServiceParam('unknown-slug'), 'general-strategy');
});

test('generateReferenceId follows DK-YYMMDD-XXXX format', () => {
  const ref = generateReferenceId(new Date('2026-12-30T08:00:00Z'));
  assert.match(ref, /^DK-261230-[A-Z2-9]{4}$/);
});

test('contactEnquirySchema accepts valid enquiry and normalizes website', () => {
  const parsed = contactEnquirySchema.parse({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    phone: '+91 98765 43210',
    businessName: 'Sharma Dental Care',
    website: 'sharmadental.in',
    service: 'seo-services',
    budget: '15k-35k',
    message: 'We want to improve local search visibility and steady patient enquiries.',
    consent: true,
  });
  assert.equal(parsed.website, 'https://sharmadental.in');
  assert.equal(parsed.service, 'seo-services');
});

test('contactEnquirySchema rejects invalid email, short message, and unchecked consent', () => {
  const result = contactEnquirySchema.safeParse({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    website: 'invalidurl',
    message: 'Too short',
    consent: false,
  });
  assert.equal(result.success, false);
  if (!result.success) {
    const fields = result.error.flatten().fieldErrors;
    assert.ok(fields.name);
    assert.ok(fields.email);
    assert.ok(fields.phone);
    assert.ok(fields.website);
    assert.ok(fields.message);
    assert.ok(fields.consent);
  }
});

test('marketBriefRequestSchema validates topic bounds', () => {
  assert.equal(marketBriefRequestSchema.safeParse({ topic: 'hi' }).success, false);
  const ok = marketBriefRequestSchema.safeParse({
    topic: 'SEO tips for local boutique hotels',
    focus: 'seo',
  });
  assert.equal(ok.success, true);
});

test('extractGroundedSources deduplicates and filters unsafe URLs', () => {
  const sources = extractGroundedSources({
    steps: [
      {
        type: 'model_output',
        content: [
          {
            type: 'text',
            text: 'Summary',
            annotations: [
              { type: 'url_citation', url: 'https://developers.google.com/search', title: 'Google Search Central' },
              { type: 'url_citation', url: 'https://developers.google.com/search', title: 'Duplicate' },
              { type: 'url_citation', url: 'javascript:alert(1)', title: 'Unsafe' },
              { type: 'url_citation', url: 'https://web.dev/articles/vitals' },
            ],
          },
        ],
      },
    ],
  });
  assert.equal(sources.length, 2);
  assert.equal(sources[0].title, 'Google Search Central');
  assert.equal(sources[1].title, 'web.dev');
});

test('buildWhatsAppUrl encodes verified digits and message', () => {
  const url = buildWhatsAppUrl('Hello team');
  assert.ok(url.startsWith('https://wa.me/919211669520?text='));
  assert.ok(url.includes('Hello%20team'));
});

test('absoluteUrl handles root and nested paths', () => {
  assert.ok(absoluteUrl('/services/seo-services').endsWith('/services/seo-services'));
});

test('all 5 core services exist with unique slugs and FAQs', () => {
  assert.equal(SERVICES.length, 5);
  assert.equal(new Set(SERVICES.map((s) => s.slug)).size, 5);
  assert.ok(getServiceBySlug('seo-services'));
  assert.ok(getServiceBySlug('website-designing'));
  for (const s of SERVICES) {
    assert.ok(s.faqs.length >= 2);
    assert.ok(s.seoTitle.length <= 70);
  }
});

test('all blog posts have unique slugs, content, and valid references', () => {
  assert.ok(BLOG_POSTS.length >= 7);
  assert.equal(new Set(BLOG_POSTS.map((p) => p.slug)).size, BLOG_POSTS.length);
  assert.ok(getBlogPostBySlug('what-is-digital-marketing-small-business'));
  for (const p of BLOG_POSTS) {
    assert.ok(p.references.length >= 1);
  }
});
