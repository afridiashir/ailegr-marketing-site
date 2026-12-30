"use client";

/**
 * Ailegr's cal.com booking page, inside /demo. A visitor who came through a
 * partner's link books with the partner's code as booking metadata
 * (lib/referral.ts), so the demo shows up in the partner's portal.
 *
 * The booking page is Ailegr's cal.com event, https://cal.com/myailegr/demo;
 * NEXT_PUBLIC_CALCOM_URL changes it, and set to "off" the page offers the
 * contact form instead.
 */

import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";

import { bookingReferral, calBookingUrl } from "@/lib/referral";

const configured = process.env.NEXT_PUBLIC_CALCOM_URL?.trim();
const CAL_URL = configured === "off" ? "" : configured || "https://cal.com/myailegr/demo";

const noChanges = () => () => {};
const bookingSrc = () => (CAL_URL ? calBookingUrl(CAL_URL, bookingReferral(window.location.search)) : null);

export function DemoBooking() {
  // Null on the server and while hydrating: the code is in this browser, not in the page's markup.
  const src = useSyncExternalStore(noChanges, bookingSrc, () => null);

  if (!CAL_URL) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-white p-8 text-center">
        <CalendarDays className="mx-auto size-8 text-brand" aria-hidden />
        <p className="mt-4 font-semibold">Online booking is coming soon.</p>
        <p className="mt-1.5 text-sm text-muted">Tell us a little about your business and we will set up a time with you.</p>
        <Link href="/#contact" className="mt-5 inline-flex items-center rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">
          Contact us
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        {src ? (
          <iframe src={src} title="Book a demo of Ailegr" className="block h-[760px] w-full" loading="lazy" />
        ) : (
          <div className="h-[760px]" aria-hidden />
        )}
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        Calendar not showing?{" "}
        <a href={src ?? CAL_URL} target="_blank" rel="noreferrer" className="font-medium text-brand underline-offset-2 hover:underline">
          Open the booking page
        </a>
      </p>
    </div>
  );
}
