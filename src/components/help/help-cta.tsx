import { MessageSquareText } from "lucide-react";
import Link from "next/link";
import { SIGN_UP_URL } from "@/content/site";

export function HelpCta() {
  return (
    <div className="sky relative overflow-hidden rounded-2xl px-6 py-8 sm:px-8">
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Ready to try it yourself?</h2>
          <p className="mt-1 text-sm text-white/90">Start a free trial, or ask us anything about getting set up.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={SIGN_UP_URL} className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
            Start free trial
          </a>
          <Link href="/#contact" className="flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/90">
            <MessageSquareText className="size-4" aria-hidden /> Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
