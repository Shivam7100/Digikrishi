export type AnalyticsConsent = 'granted' | 'denied' | 'unset';

const CONSENT_KEY = 'digikrishi_analytics_consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getAnalyticsConsent(): AnalyticsConsent {
  if (typeof window === 'undefined') return 'unset';
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === 'granted' || val === 'denied') return val;
  } catch {
    // Ignore storage access errors in restricted iframes.
  }
  return 'unset';
}

export function setAnalyticsConsent(value: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Ignore storage errors.
  }
}

export function trackEvent(name: string, params: Record<string, string> = {}): void {
  if (typeof window === 'undefined') return;
  if (getAnalyticsConsent() !== 'granted') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  }
}
