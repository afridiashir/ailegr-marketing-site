import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

import { DemoBooking } from "@/components/demo-booking";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { socialMeta } from "@/lib/seo";

const DEMO_PATH = "/demo";
const description = "Book a free 30-minute walk-through of Ailegr with our team: AI bookkeeping, bills by email, bank reconciliation and reports, on your own questions.";

export const metadata: Metadata = {
  title: "Book a demo",
  description,
  alternates: { canonical: DEMO_PATH },
  ...socialMeta({ title: "Book a demo of Ailegr", description, path: DEMO_PATH }),
};

export default function DemoPage() {
  return (
    <>
      <main className="flex-1">
        <section className="p-3 sm:p-4">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-white">
            <div className="px-5 sm:px-8 lg:px-10">
              <Navbar />
            </div>
            <div className="mx-auto max-w-3xl px-5 pt-12 pb-10 text-center sm:pt-16">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium shadow-sm">
                  <CalendarDays className="size-3.5 text-brand" aria-hidden /> Book a demo
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-6 text-[38px] leading-[1.08] font-bold tracking-tight text-balance sm:text-[52px]">
                  See Ailegr on <span className="text-brand">your own books.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  Pick a time for a free walk-through with our team. Bring your questions: bills, receipts, bank reconciliation, reports, or moving
                  over from your current software.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
        <section className="px-3 pb-16 sm:px-4">
          <DemoBooking />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
