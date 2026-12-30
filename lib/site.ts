export const SITE = {
  name: 'Digikrishi',
  wordmark: 'DIGIKRISHI',
  tagline: 'Growing Businesses. Digitally.',
  positioning: 'Affordable Digital Marketing Services & Small Business Growth Partner',
  defaultTitle: 'Digikrishi | Affordable Digital Marketing Services for Business Growth',
  defaultDescription:
    'Grow your business with Digikrishi. Explore affordable SEO, social media marketing, Google Ads, content writing and professional website designing services.',
  email: 'gourkrish768@gmail.com',
  phoneDisplay: '+91 9211669520',
  phoneHref: 'tel:+919211669520',
  whatsappDigits: '919211669520',
  primaryCta: "Let's Grow Your Business",
  secondaryCta: 'Explore Our Services',
  whatsappCta: 'Chat With Our Experts',
  closingStatement: 'Your Business Has Potential. We Have the Strategy to Unlock It.',
} as const;

export function getSiteUrl(): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured.startsWith('http')) {
    return configured.replace(/\/+$/, '');
  }
  return 'http://localhost:3000';
}

export function absoluteUrl(path = '/'): string {
  const base = getSiteUrl();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? base : `${base}${normalized}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message?.trim() ||
    "Hello Digikrishi, I'd like to discuss a digital marketing strategy for my business.";
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export const NAV_LINKS = [
  { label: 'About Us', href: '/about-us' },
  { label: 'Services', href: '/services' },
  { label: 'Approach', href: '/approach' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact-us' },
] as const;
