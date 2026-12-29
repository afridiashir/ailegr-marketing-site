"use client";

/**
 * For a visitor who came through a referral partner's link (?ref=CODE):
 * counts the click, shows "Recommended by <partner>", and makes every sign-up
 * link carry the code to the app when followed (lib/referral.ts).
 */

import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { APP_URL, SIGN_UP_URL } from "@/content/site";
import { captureReferral, withReferral, type Referral } from "@/lib/referral";

const DISMISSED_KEY = "ailegr-referral-banner-dismissed";

function recommenderLine(referral: Referral): string | null {
  const who = referral.recommender;
  if (!who) return null;
  const name = who.name?.trim();
  const business = who.businessName?.trim();
  if (name && business) return `${name}, ${business}`;
  return name || business || null;
}

export function PartnerReferral() {
  const [referral, setReferral] = useState<Referral | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let live = true;
    void captureReferral(window.location, document.referrer).then((found) => {
      if (!live) return;
      setReferral(found);
      try {
        setDismissed(found !== null && window.sessionStorage.getItem(DISMISSED_KEY) === found.code);
      } catch {
        // No storage: the banner shows.
      }
    });
    return () => {
      live = false;
    };
  }, []);

  // A sign-up link anywhere on the page carries the code to the app. Set as
  // it is followed rather than on load, so React's markup is never changed
  // under it while it hydrates.
  useEffect(() => {
    if (!referral) return;
    const tag = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(`a[href^="${APP_URL}/sign-up"]`);
      if (link) link.href = withReferral(link.href, referral);
    };
    document.addEventListener("click", tag, true);
    document.addEventListener("auxclick", tag, true);
    return () => {
      document.removeEventListener("click", tag, true);
      document.removeEventListener("auxclick", tag, true);
    };
  }, [referral]);

  const line = referral ? recommenderLine(referral) : null;
  if (!referral || !line || dismissed) return null;

  return (
    <div role="region" aria-label="Recommended by" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <div className="flex max-w-xl items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-sm shadow-lg ring-1 ring-black/10">
        <p className="min-w-0 truncate text-neutral-700">
          Recommended by <strong className="font-semibold text-neutral-900">{line}</strong>
        </p>
        <a href={withReferral(SIGN_UP_URL, referral)} className="shrink-0 rounded-full bg-brand px-4 py-2 font-medium text-white">
          Start free trial
        </a>
        <button
          type="button"
          aria-label="Hide"
          className="shrink-0 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"
          onClick={() => {
            setDismissed(true);
            try {
              window.sessionStorage.setItem(DISMISSED_KEY, referral.code);
            } catch {
              // As above.
            }
          }}
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
