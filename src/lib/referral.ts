/**
 * A referral partner's link to ailegr.com: https://ailegr.com/?ref=CODE.
 *
 * The code and a random visitor id are kept in this browser for 90 days, the
 * click is counted through /api/partner/click (which forwards it to the
 * Ailegr API), and every sign-up link carries ref and visit on to the app, so
 * the company made there is credited to the partner. The app does not count
 * the click again when visit is present.
 */

export const REFERRAL_WINDOW_DAYS = 90;
const REFERRAL_KEY = "ailegr-referral";
const VISITOR_KEY = "ailegr-visitor";
const DAY_MS = 24 * 60 * 60 * 1000;

export interface Recommender {
  code: string;
  name: string | null;
  businessName: string | null;
}

export interface Referral {
  code: string;
  visitorId: string;
  savedAt: number;
  recommender: Recommender | null;
}

export const isPartnerCode = (value: string) => /^[A-Z0-9]{3,20}$/.test(value);
const isVisitorId = (value: string) => /^[A-Za-z0-9_-]{8,64}$/.test(value);

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function visitorId(): string {
  const store = storage();
  const kept = store?.getItem(VISITOR_KEY);
  if (kept && isVisitorId(kept)) return kept;
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  store?.setItem(VISITOR_KEY, id);
  return id;
}

/** The kept referral, while it is inside its window. */
export function savedReferral(now = Date.now()): Referral | null {
  const text = storage()?.getItem(REFERRAL_KEY);
  if (!text) return null;
  try {
    const saved = JSON.parse(text) as Partial<Referral>;
    if (!saved.code || !isPartnerCode(saved.code) || !saved.visitorId || !isVisitorId(saved.visitorId)) return null;
    if (typeof saved.savedAt !== "number" || now - saved.savedAt > REFERRAL_WINDOW_DAYS * DAY_MS) return null;
    return { code: saved.code, visitorId: saved.visitorId, savedAt: saved.savedAt, recommender: saved.recommender ?? null };
  } catch {
    return null;
  }
}

function save(referral: Referral) {
  storage()?.setItem(REFERRAL_KEY, JSON.stringify(referral));
}

/** Reads ?ref= from the address; keeps it and counts the click. The latest partner's link wins. */
export async function captureReferral(location: Pick<Location, "search" | "pathname">, referrer: string): Promise<Referral | null> {
  const code = (new URLSearchParams(location.search).get("ref") ?? "").trim().toUpperCase();
  if (!isPartnerCode(code)) return savedReferral();
  const before = savedReferral();
  const referral: Referral = {
    code,
    visitorId: visitorId(),
    savedAt: Date.now(),
    recommender: before?.code === code ? before.recommender : null,
  };
  save(referral);
  try {
    const response = await fetch("/api/partner/click", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code, visitorId: referral.visitorId, landing: location.pathname, referrer: referrer || undefined }),
    });
    if (response.status === 404) {
      // No partner has this code: forget it.
      storage()?.removeItem(REFERRAL_KEY);
      return null;
    }
    if (response.ok) {
      const body = (await response.json()) as { recommender?: Recommender };
      if (body.recommender) {
        referral.recommender = body.recommender;
        save(referral);
      }
    }
  } catch {
    // Counting is best effort; the code is kept either way.
  }
  return referral;
}

/** A sign-up link with the partner's code and this visitor, for the app to credit the partner. */
export function withReferral(href: string, referral: Referral): string {
  try {
    const url = new URL(href);
    url.searchParams.set("ref", referral.code);
    url.searchParams.set("visit", referral.visitorId);
    return url.toString();
  } catch {
    return href;
  }
}

/**
 * The partner's code and this visitor for a demo booking: from the address
 * (/demo?ref=CODE) or the kept referral. cal.com keeps them on the booking as
 * metadata, and the Ailegr API credits the demo to the partner.
 */
export function bookingReferral(search: string): { code: string; visitorId: string } | null {
  const fromAddress = (new URLSearchParams(search).get("ref") ?? "").trim().toUpperCase();
  if (isPartnerCode(fromAddress)) return { code: fromAddress, visitorId: visitorId() };
  const saved = savedReferral();
  return saved ? { code: saved.code, visitorId: saved.visitorId } : null;
}

/** Ailegr's cal.com booking page with the partner's code and visitor as booking metadata. */
export function calBookingUrl(base: string, referral: { code: string; visitorId: string } | null): string {
  try {
    const url = new URL(base);
    if (referral) {
      url.searchParams.set("metadata[ref]", referral.code);
      url.searchParams.set("metadata[visit]", referral.visitorId);
    }
    return url.toString();
  } catch {
    return base;
  }
}
