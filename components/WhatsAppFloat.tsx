'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={SITE.whatsappCta}
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#C6F36B] text-[#092D25] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#d5f78e] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
