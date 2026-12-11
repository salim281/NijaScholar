const DEFAULT_MEASUREMENT_ID = "G-LKD1PG81KL";
const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __naijaScholarGa4Initialized?: boolean;
  }
}

export function initializeGoogleAnalytics(): void {
  if (typeof window === "undefined" || window.__naijaScholarGa4Initialized) {
    return;
  }

  const configuredId = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim();
  const measurementId = configuredId ?? (import.meta.env.PROD ? DEFAULT_MEASUREMENT_ID : "");

  if (!measurementId || !MEASUREMENT_ID_PATTERN.test(measurementId)) {
    return;
  }

  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  window.gtag = function (...args: unknown[]) {
    dataLayer.push(args);
  };

  if (!document.getElementById("naijascholar-ga4-tag")) {
    const script = document.createElement("script");
    script.id = "naijascholar-ga4-tag";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  window.gtag("js", new Date());
  // GA4 Enhanced Measurement handles initial and History API pageviews.
  // Do not add manual Wouter page_view events; that could double-count routes.
  window.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  window.__naijaScholarGa4Initialized = true;
}
