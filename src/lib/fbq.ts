/**
 * Safe helpers for the Meta (Facebook) Pixel.
 *
 * Only standard event names are sent — never names, emails, phone numbers,
 * CDL details or any other personal data.
 */

import { COOKIE_CONSENT_KEY } from "@/components/CookieConsent";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

export type MetaPixelEvent = "PageView" | "Lead" | "Contact";

type Fbq = (command: "init" | "track", value: string) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

/**
 * Sends a standard event to the Meta Pixel. Does nothing if the pixel isn't
 * loaded (no cookie consent, ad blocker, missing env variable) — never throws.
 */
export function trackEvent(event: MetaPixelEvent): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  try {
    // The pixel script stays in memory until reload, so re-check consent in
    // case the visitor withdrew it via "Cookie Preferences".
    if (localStorage.getItem(COOKIE_CONSENT_KEY) !== "accepted") return;
    window.fbq("track", event);
  } catch {
    // Pixel blocked or broken — tracking must never break the site.
  }
}
