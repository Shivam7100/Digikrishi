'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  type AnalyticsConsent,
} from '@/lib/analytics';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || '';
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || '';

export default function AnalyticsManager() {
  const [consent, setConsent] = useState<AnalyticsConsent>('unset');
  const [ready, setReady] = useState(false);

  const hasAnalyticsConfigured = Boolean(GA_ID || GTM_ID);

  useEffect(() => {
    if (!hasAnalyticsConfigured) return;
    const id = window.setTimeout(() => {
      setConsent(getAnalyticsConsent());
      setReady(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [hasAnalyticsConfigured]);

  if (!hasAnalyticsConfigured || !ready) return null;

  const choose = (value: 'granted' | 'denied') => {
    setAnalyticsConsent(value);
    setConsent(value);
  };

  return (
    <>
      {consent === 'granted' && GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      ) : null}

      {consent === 'granted' && GTM_ID ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      ) : null}

      {consent === 'unset' ? (
        <div
          role="dialog"
          aria-label="Analytics consent preference"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-2xl flex-col gap-3 rounded-xl border border-white/15 bg-[#061f1a] p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-[#F5F7EF]">
            We use optional analytics to understand page visits and improve our services.
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => choose('denied')}
              className="rounded-lg border border-white/20 px-3.5 py-2 text-xs font-medium text-[#F5F7EF] transition-colors hover:bg-white/10"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose('granted')}
              className="rounded-lg bg-[#C6F36B] px-3.5 py-2 text-xs font-semibold text-[#092D25] transition-colors hover:bg-[#d6f88d]"
            >
              Accept
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
