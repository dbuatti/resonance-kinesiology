import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;
const isConfigured = Boolean(MEASUREMENT_ID) && MEASUREMENT_ID !== 'G-XXXXXXXXXX';

let loaded = false;

/** Loads gtag.js once. Automatic page views are off; the tracker sends them per route. */
const loadGtag = () => {
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  // Keep an existing gtag: a consent snippet in index.html may define it first.
  window.gtag = window.gtag || function gtag() {
    // gtag.js only understands the raw `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

/**
 * Google Analytics 4 page view tracking for the SPA.
 * Does nothing (and requests nothing) until VITE_GA4_MEASUREMENT_ID is set.
 */
export const GA4PageViewTracker = () => {
  const location = useLocation();

  useEffect(() => {
    if (!isConfigured) return;
    loadGtag();
    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [location.pathname, location.search]);

  return null;
};

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}
