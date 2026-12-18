"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from "./CookieConsent";

const GA_MEASUREMENT_ID = "G-WCEF3QM8K2";

type AnalyticsEvent = "quote_submit" | "contact_submit" | "driver_application_submit" |
  "dispatch_application_submit" | "phone_click" | "email_click" | "quote_click" |
  "driver_apply_click" | "driver_form_start" | "driver_form_error";

export function conversion(name: AnalyticsEvent) {
  try {
    if (localStorage.getItem(COOKIE_CONSENT_KEY) !== "accepted") return;
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", name, { page_location: location.origin + location.pathname });
  } catch {
    // Tracking must never interrupt form completion.
  }
}

export function GoogleAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // One-time read of localStorage on mount — can't be a lazy useState
    // initializer since localStorage isn't available during SSR.
    try {
      if (localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEnabled(true);
      }
    } catch {
      // Storage unavailable — fall back to waiting for an explicit consent event.
    }

    function handleConsentChange(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      setEnabled(detail === "accepted");
    }

    window.addEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
    return () =>
      window.removeEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
  }, []);

  useEffect(() => {
    Object.assign(window, { ["ga-disable-" + GA_MEASUREMENT_ID]: !enabled });
    if (!enabled) return;
    function click(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.protocol === "tel:") conversion("phone_click");
      else if (link.protocol === "mailto:") conversion("email_click");
      else if (
        link.origin === location.origin &&
        link.pathname === "/become-a-driver" &&
        (location.pathname !== link.pathname || link.hash === "#application")
      ) {
        conversion("driver_apply_click");
      } else if (link.pathname === "/contact" && /quote/i.test(link.textContent)) conversion("quote_click");
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {allow_google_signals: false});
        `}
      </Script>
    </>
  );
}
