import { canTrack } from "@/lib/consent";

/** Meta Pixel "Pixel Termosol Iberia" (portfolio Optimum Energie, ad account 1434819904636893). */
export const META_PIXEL_ID = "3103997609948105";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let loaded = false;
let revoked = false;

function loadPixel() {
  if (loaded || typeof window === "undefined") return;
  // Official Meta base code, run only after advertising consent.
  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as Fbq;
    window.fbq = n;
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
  loaded = true;
}

/** Starts, resumes or pauses the pixel according to the visitor's advertising choice. */
export async function syncMetaPixel() {
  const allowed = await canTrack("advertising");
  if (allowed) {
    if (!loaded) loadPixel();
    else if (revoked) window.fbq?.("consent", "grant");
    revoked = false;
  } else if (loaded && !revoked) {
    window.fbq?.("consent", "revoke");
    revoked = true;
  }
}

/** Conversion used by the Meta campaign: one per form submission. */
export function trackLead(eventId?: string) {
  if (loaded && !revoked) {
    window.fbq?.("track", "Lead", {}, eventId ? { eventID: eventId } : undefined);
  }
}

/** Unique id shared by the pixel and the Conversions API so Meta counts a lead only once. */
export function newLeadEventId() {
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Meta click id (fbc), built from the fbclid in the landing URL. No cookie is read or written. */
export function currentFbc() {
  if (typeof window === "undefined") return undefined;
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined;
}
