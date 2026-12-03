import { ArrowRight, ClipboardList, Lightbulb, ListOrdered, Plus } from "lucide-react";
import Link from "next/link";
import type { HelpArticle } from "@/content/help-articles";
import { SeekButton } from "./youtube-player";

export const stepId = (n: number) => `step-${n + 1}`;

/** The written, step-by-step guide shown under a help video. */
export function HelpArticleBody({ article, next }: { article: HelpArticle; next?: { href: string; title: string } }) {
  return (
    <div className="space-y-10">
      <section>
        <p className="text-[17px] leading-relaxed text-foreground/85">{article.intro}</p>

        <div className="mt-6 rounded-2xl border border-border bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <ClipboardList className="size-4 text-brand" aria-hidden /> Before you start
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] text-muted">
            {article.beforeYouStart.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="text-2xl font-bold tracking-tight">
          Step by step
        </h2>
        <ol className="mt-6 space-y-8">
          {article.steps.map((step, n) => (
            <li key={step.title} id={stepId(n)} className="relative scroll-mt-28 pl-12">
              <span className="absolute top-0 left-0 grid size-8 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white tabular-nums">
                {n + 1}
              </span>
              {n < article.steps.length - 1 && <span className="absolute top-10 bottom-[-24px] left-[15px] w-px bg-border" aria-hidden />}

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                {step.start !== undefined && <SeekButton at={step.start} label={step.title} />}
              </div>
              <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-muted">
                {step.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {step.fields && (
                <dl className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-white">
                  {step.fields.map((f) => (
                    <div key={f.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-4">
                      <dt className="flex items-center gap-2 text-sm font-medium">
                        {f.label}
                        {f.required && <span className="rounded bg-brand-soft px-1.5 py-px text-[10px] font-semibold text-brand-ink uppercase">Required</span>}
                      </dt>
                      <dd className="text-sm text-muted">{f.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {step.tip && (
                <p className="mt-4 flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                  <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden />
                  <span>{step.tip}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-brand/25 bg-brand-soft/60 p-5">
        <h2 className="font-semibold text-brand-ink">What&apos;s next</h2>
        <p className="mt-1 text-[15px] text-foreground/80">{article.afterwards}</p>
        {next && (
          <Link href={next.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            {next.title} <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </section>

      <section id="common-questions" aria-labelledby="faq-heading" className="scroll-mt-28">
        <h2 id="faq-heading" className="text-2xl font-bold tracking-tight">
          Common questions
        </h2>
        <div className="mt-4 space-y-2">
          {article.faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-white open:border-brand/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 text-muted transition-transform group-open:rotate-45 group-open:bg-brand group-open:text-white">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="px-4 pb-4 text-[15px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

/** Sticky "On this page" list of steps (desktop). */
export function HelpArticleToc({ article }: { article: HelpArticle }) {
  return (
    <nav aria-label="On this page" className="rounded-2xl border border-border bg-white p-5 lg:sticky lg:top-24">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <ListOrdered className="size-4 text-brand" aria-hidden /> On this page
      </h2>
      <ol className="mt-3 space-y-1">
        {article.steps.map((step, n) => (
          <li key={step.title}>
            <a href={`#${stepId(n)}`} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-foreground/80 transition-colors hover:bg-surface-2 hover:text-foreground">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand tabular-nums">{n + 1}</span>
              {step.title}
            </a>
          </li>
        ))}
        <li>
          <a href="#common-questions" className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-foreground/80 transition-colors hover:bg-surface-2 hover:text-foreground">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-surface-2 text-[11px] font-semibold text-muted">?</span>
            Common questions
          </a>
        </li>
      </ol>
    </nav>
  );
}
