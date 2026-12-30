import { z } from 'zod';

export const SERVICE_SLUGS = [
  'seo-services',
  'social-media-marketing',
  'search-engine-marketing',
  'content-writing',
  'website-designing',
  'general-strategy',
] as const;

export const SERVICE_QUERY_ALIASES: Record<string, (typeof SERVICE_SLUGS)[number]> = {
  seo: 'seo-services',
  'seo-services': 'seo-services',
  smm: 'social-media-marketing',
  social: 'social-media-marketing',
  'social-media-marketing': 'social-media-marketing',
  sem: 'search-engine-marketing',
  ads: 'search-engine-marketing',
  'google-ads': 'search-engine-marketing',
  'search-engine-marketing': 'search-engine-marketing',
  content: 'content-writing',
  'content-writing': 'content-writing',
  web: 'website-designing',
  website: 'website-designing',
  'website-designing': 'website-designing',
  general: 'general-strategy',
  strategy: 'general-strategy',
  'general-strategy': 'general-strategy',
};

export function resolveServiceParam(raw?: string | null): (typeof SERVICE_SLUGS)[number] {
  if (!raw) return 'general-strategy';
  const cleaned = raw.trim().toLowerCase();
  return SERVICE_QUERY_ALIASES[cleaned] ?? 'general-strategy';
}

export function normalizeWebsiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export const contactEnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(24, 'Phone number must be 24 characters or fewer.')
    .regex(/^[+\d\s()-]+$/, 'Phone number may only contain digits, spaces, +, -, and parentheses.'),
  businessName: z
    .string()
    .trim()
    .max(140, 'Business name must be 140 characters or fewer.')
    .optional()
    .default(''),
  website: z
    .string()
    .trim()
    .max(240, 'Website URL must be 240 characters or fewer.')
    .optional()
    .default('')
    .transform((val) => (val ? normalizeWebsiteUrl(val) : ''))
    .refine((val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.includes('.');
      } catch {
        return false;
      }
    }, 'Please enter a valid website URL (e.g. yourbusiness.com).'),
  service: z.enum(SERVICE_SLUGS).default('general-strategy'),
  budget: z
    .enum(['under-15k', '15k-35k', '35k-75k', '75k-plus', 'undecided'])
    .optional()
    .default('undecided'),
  message: z
    .string()
    .trim()
    .min(15, 'Please share a brief note about your business goals (at least 15 characters).')
    .max(2000, 'Message must be 2000 characters or fewer.'),
  consent: z
    .boolean()
    .refine((v) => v === true, 'Please confirm we may contact you regarding your enquiry.'),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

export interface ContactEnquiryRecord extends ContactEnquiryInput {
  referenceId: string;
  createdAt: string;
}

export function generateReferenceId(date = new Date()): string {
  const yy = String(date.getUTCFullYear()).slice(-2);
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(4);
  globalThis.crypto.getRandomValues(bytes);
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `DK-${yy}${mm}${dd}-${suffix}`;
}
