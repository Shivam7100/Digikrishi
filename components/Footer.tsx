import Link from 'next/link';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, NAV_LINKS, SITE } from '@/lib/site';
import { SERVICES } from '@/lib/services';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#061f1a]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="font-heading text-xl font-bold tracking-tight text-[#F5F7EF]"
            >
              {SITE.wordmark}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A5B3AC]">
              {SITE.tagline} Practical, strategy-first digital marketing built for small businesses and growing brands.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold text-[#F5F7EF]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5B3AC]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-[#C6F36B]"
                  >
                    {service.shortName} · {service.name.replace(/\s*\([^)]*\)/, '')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold text-[#F5F7EF]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5B3AC]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#C6F36B]">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#C6F36B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold text-[#F5F7EF]">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#A5B3AC]">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#C6F36B]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#8EE3B5]" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 font-mono tabular-nums transition-colors hover:text-[#C6F36B]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#8EE3B5]" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#C6F36B]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <span>{SITE.whatsappCta}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#A5B3AC] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getUTCFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#F5F7EF]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#F5F7EF]">
              Terms of Use
            </Link>
            <Link href="/sitemap.xml" className="transition-colors hover:text-[#F5F7EF]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
