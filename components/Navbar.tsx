'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200',
        scrolled
          ? 'border-white/10 bg-[#061f1a]/98'
          : 'border-white/5 bg-[#092D25]/92'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href="/"
          onClick={closeMobile}
          className="font-heading shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#F5F7EF] transition-colors hover:text-[#C6F36B]"
        >
          {SITE.wordmark}
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'shrink-0 whitespace-nowrap border-b pb-0.5 text-sm font-medium transition-colors',
                  active
                    ? 'border-[#C6F36B] text-[#F5F7EF]'
                    : 'border-transparent text-[#A5B3AC] hover:border-white/30 hover:text-[#F5F7EF]'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact-us"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#C6F36B] px-4 py-2 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d5f78e] md:inline-flex"
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#F5F7EF] transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#061f1a] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className={cn(
                    'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                    active
                      ? 'bg-white/10 text-[#C6F36B]'
                      : 'text-[#F5F7EF] hover:bg-white/5'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact-us"
              onClick={closeMobile}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#C6F36B] px-4 py-2.5 text-sm font-semibold text-[#092D25] transition-colors hover:bg-[#d5f78e]"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
