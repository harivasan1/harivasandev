// Optional, privacy-friendly Google Analytics 4 integration.
// Disabled automatically unless VITE_GA_MEASUREMENT_ID is configured.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const GA_ID_PATTERN = /^G-[A-Z0-9]{6,12}$/i;
const CONSENT_KEY = 'hk_analytics_consent';

let initialized = false;

function isDoNotTrackEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const dnt =
    navigator.doNotTrack ||
    (window as unknown as { doNotTrack?: string }).doNotTrack ||
    (navigator as unknown as { msDoNotTrack?: string }).msDoNotTrack;
  return dnt === '1' || dnt === 'yes';
}

export function isAnalyticsConfigured(): boolean {
  return GA_ID_PATTERN.test(GA_MEASUREMENT_ID);
}

export function getStoredAnalyticsConsent(): 'granted' | 'denied' | null {
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === 'granted' || val === 'denied') return val;
  } catch {
    // Ignore storage access failures in restricted environments.
  }
  return null;
}

export function setAnalyticsConsent(granted: boolean): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
  } catch {
    // Ignore storage access failures.
  }

  if (typeof window === 'undefined') return;

  if (granted) {
    initAnalytics();
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
    });
  } else {
    window.gtag?.('consent', 'update', {
      analytics_storage: 'denied',
    });
  }
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  if (!isAnalyticsConfigured() || isDoNotTrackEnabled()) return;
  if (getStoredAnalyticsConsent() === 'denied') return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };

  window.gtag('consent', 'default', {
    analytics_storage: getStoredAnalyticsConsent() === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title?: string): void {
  if (!isAnalyticsConfigured() || isDoNotTrackEnabled()) return;
  if (getStoredAnalyticsConsent() === 'denied') return;
  if (!initialized) initAnalytics();

  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}
