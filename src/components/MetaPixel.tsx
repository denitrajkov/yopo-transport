"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { META_PIXEL_ID, trackEvent } from "@/lib/fbq";
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from "./CookieConsent";

// Only digits are valid; anything else is ignored so it can't be injected
// into the inline script below.
const PIXEL_ID = /^\d+$/.test(META_PIXEL_ID) ? META_PIXEL_ID : "";

/**
 * Meta (Facebook) Pixel. Like Google Analytics, it only loads after the
 * visitor clicks "Accept" on the cookie banner, and not at all if
 * NEXT_PUBLIC_META_PIXEL_ID is missing.
 */
export function MetaPixel() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!PIXEL_ID) return;
    // One-time read of localStorage on mount — can't be a lazy useState
    // initializer since localStorage isn't available during SSR.
    try {
      if (localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEnabled(true);
      }
    } catch {
      // Storage unavailable — wait for an explicit consent event.
    }

    function handleConsentChange(event: Event) {
      setEnabled((event as CustomEvent<string>).detail === "accepted");
    }

    window.addEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
  }, []);

  // "Contact" when someone taps a phone (tel:) link anywhere on the site.
  useEffect(() => {
    if (!enabled) return;
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (target instanceof Element && target.closest('a[href^="tel:"]')) {
        trackEvent("Contact");
      }
    }
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [enabled]);

  if (!PIXEL_ID || !enabled) return null;

  return (
    <>
      {/* Meta Pixel base code. init + the first PageView run here, once. */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
      <Suspense fallback={null}>
        <RouteChangeTracker />
      </Suspense>
    </>
  );
}

/** PageView on every client-side (App Router) navigation after the first. */
function RouteChangeTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const url = `${pathname}?${searchParams.toString()}`;
  const previousUrl = useRef(url);

  useEffect(() => {
    // The first page view is sent by the base code above.
    if (previousUrl.current === url) return;
    previousUrl.current = url;
    trackEvent("PageView");
  }, [url]);

  return null;
}
