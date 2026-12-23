import {
  ArrowRight,
  BadgeCheck,
  Bell,
  CircleCheck,
  FileSearch,
  Forward,
  Inbox,
  KeyRound,
  Link2,
  Mail,
  MailCheck,
  Paperclip,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { Card, SectionHeading } from "@/components/ui";
import {
  BILLS_BY_EMAIL_PATH,
  billsByEmailFaqs,
  billsByEmailSummary,
  draftPoints,
  linkAndForward,
  readingPoints,
  redFlags,
  reviewPoints,
  senderChecks,
  stayInformed,
  steps,
} from "@/content/bills-by-email";
import { SIGN_IN_URL, SIGN_UP_URL, SITE_URL } from "@/content/site";
import { socialMeta } from "@/lib/seo";

const title = "Bills by email: vendors email bills, AI reads them, you post";

export const metadata: Metadata = {
  title: "Bills by email",
  description: billsByEmailSummary,
  alternates: { canonical: BILLS_BY_EMAIL_PATH },
  ...socialMeta({ title, description: billsByEmailSummary, path: BILLS_BY_EMAIL_PATH }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: `${SITE_URL}${BILLS_BY_EMAIL_PATH}`,
    description: billsByEmailSummary,
    isPartOf: { "@type": "WebSite", name: "Ailegr", url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: billsByEmailFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

/** The hero picture: an email from a vendor, and the bill Ailegr drafted from it. */
function EmailToBill() {
  return (
    <div className="relative mx-auto grid max-w-4xl grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
      <Card className="p-4 text-left">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <span className="grid size-8 place-items-center rounded-full bg-sky-100 text-[11px] font-semibold text-sky-800">NS</span>
          <div className="min-w-0 text-xs">
            <p className="font-semibold">Northwind Supply</p>
            <p className="truncate text-muted">to yourcompany-7k2p@bills.ailegr.com</p>
          </div>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand">
            <BadgeCheck className="size-3" aria-hidden /> Verified
          </span>
        </div>
        <p className="mt-3 text-xs font-semibold">Invoice NW-10412</p>
        <p className="mt-1 text-xs text-muted">Hello, please find invoice NW-10412 attached. Thank you!</p>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2 text-xs">
          <Paperclip className="size-3.5 text-muted" aria-hidden /> NW-10412.pdf
          <span className="ml-auto text-[10px] text-muted">Invoice</span>
        </div>
      </Card>

      <div className="flex justify-center md:flex-col" aria-hidden>
        <span className="grid size-10 place-items-center rounded-full bg-brand text-white shadow-[0_8px_20px_-8px_var(--brand)]">
          <Sparkles className="size-4" />
        </span>
      </div>

      <Card className="p-4 text-left">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <Sparkles className="size-3.5 text-brand" aria-hidden /> Draft bill · Northwind Supply
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-brand">Ready to post</span>
        </div>
        <dl className="mt-3 divide-y divide-border text-xs">
          {[
            ["Invoice no.", "NW-10412"],
            ["Due", "14 Jan 2027"],
            ["Copy paper · Office supplies", "$212.50"],
            ["Toner · Office supplies", "$269.97"],
            ["Tax", "$50.28"],
            ["Total", "$532.75"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-1.5">
              <dt className="text-muted">{k}</dt>
              <dd className="font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 flex items-center gap-1 text-[10px] text-brand">
          <CircleCheck className="size-3" aria-hidden /> Adds up · not a duplicate · vendor matched
        </p>
        <div className="mt-3 flex gap-2 text-xs">
          <span className="flex flex-1 items-center justify-center rounded-lg border border-border py-1.5">Reject</span>
          <span className="flex flex-1 items-center justify-center rounded-lg bg-brand py-1.5 font-medium text-white">Post</span>
        </div>
      </Card>
    </div>
  );
}

function IconCard({ icon: I, title, body, tone = "brand" }: { icon: typeof Mail; title: string; body: string; tone?: "brand" | "amber" }) {
  return (
    <div className="group h-full rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_40px_-24px_rgba(5,150,105,0.5)]">
      <span className={`grid size-9 place-items-center rounded-lg text-white ${tone === "amber" ? "bg-amber-500" : "bg-brand"}`}>
        <I className="size-4" aria-hidden />
      </span>
      <h3 className="mt-5 font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed">
          <CircleCheck className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const senderIcons = [MailCheck, ShieldAlert, Inbox, ShieldCheck, FileSearch, Paperclip];
const linkIcons = [Link2, Forward, Mail];
const informIcons = [Bell, Inbox, Mail];

export default function BillsByEmailPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className="flex-1">
        {/* Hero */}
        <section className="p-3 sm:p-4">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-white">
            <div className="px-5 sm:px-8 lg:px-10">
              <Navbar />
            </div>
            <div className="mx-auto max-w-3xl px-5 pt-12 pb-12 text-center sm:pt-16">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium shadow-sm">
                  <Mail className="size-3.5 text-brand" aria-hidden /> Bills by email
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-6 text-[38px] leading-[1.08] font-bold tracking-tight text-balance sm:text-[56px]">
                  Vendors email the bills. <span className="text-brand">AI reads them. You post.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  Every company gets its own address for bills. Ailegr checks who sent each email, reads every invoice and credit note,
                  checks the numbers and drafts the bill in your books, ready for a person to review and post.
                </p>
              </Reveal>
              <Reveal delay={240} className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={SIGN_UP_URL}
                  className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_var(--brand)] transition-all hover:-translate-y-0.5 hover:bg-brand-strong"
                >
                  Start free trial
                </a>
                <a
                  href="#how"
                  className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-foreground/25"
                >
                  See how it works
                </a>
              </Reveal>
            </div>
            <div className="sky px-4 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
              <Reveal delay={200}>
                <EmailToBill />
              </Reveal>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-28">
          <SectionHeading eyebrow="How it works" title="From inbox to books in four steps" body="No more downloading attachments and typing bills in by hand." />
          <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <li className="h-full rounded-2xl border border-border bg-white p-5">
                  <span className="grid size-9 place-items-center rounded-full bg-brand-soft text-sm font-bold text-brand">{i + 1}</span>
                  <h3 className="mt-5 font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Sender checks */}
        <section className="px-3 pb-24 sm:px-4 lg:pb-28">
          <div className="mx-auto max-w-6xl rounded-[28px] bg-white px-4 py-20 sm:px-10">
            <SectionHeading
              eyebrow="Safe by design"
              title="Only real bills from real vendors get through"
              body="Fake invoices are one of the most common frauds against small businesses. Every email is checked before anything in it is read."
            />
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {senderChecks.map((c, i) => (
                <Reveal key={c.title} delay={(i % 3) * 80}>
                  <IconCard icon={senderIcons[i] ?? ShieldCheck} title={c.title} body={c.body} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Reading */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-28">
          <div>
            <SectionHeading
              align="left"
              eyebrow="AI reading"
              title="Every invoice read, every number checked"
              body="Ailegr reads the file the way an accountant would, and tells you when something does not add up."
            />
            <Reveal delay={120} className="mt-8">
              <Ticks items={readingPoints} />
            </Reveal>
          </div>
          <div className="space-y-4">
            {draftPoints.map((d, i) => (
              <Reveal key={d.title} delay={i * 80}>
                <Card className="p-5">
                  <h3 className="font-semibold">{d.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{d.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Red flags */}
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:pb-28">
          <SectionHeading eyebrow="Red flags" title="The risky ones always go to a person" body="These bills are never marked ready to post, however cleanly they were read." />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {redFlags.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <IconCard icon={TriangleAlert} tone="amber" title={f.title} body={f.body} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Review */}
        <section className="px-3 pb-24 sm:px-4 lg:pb-28">
          <div
            className="mx-auto grid max-w-6xl grid-cols-1 gap-12 overflow-hidden rounded-[28px] bg-brand-ink px-6 py-20 text-white sm:px-10 lg:grid-cols-2 lg:gap-16"
            style={{ backgroundImage: "radial-gradient(120% 80% at 100% 0%, rgb(16 185 129 / 0.3), transparent 60%)" }}
          >
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium">
                <Inbox className="size-3.5 text-emerald-300" aria-hidden /> Bill inbox
              </span>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-[42px] sm:leading-[1.15]">You stay in control of every bill</h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
                Nothing reaches your books until a person posts it. Review one at a time, or post everything that is ready in one go.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="space-y-3">
                {reviewPoints.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed text-white/90">
                    <CircleCheck className="mt-1 size-4 shrink-0 text-emerald-300" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Links and forwards */}
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:pb-28">
          <SectionHeading eyebrow="However bills arrive" title="Links, forwards and shared mailboxes too" />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {linkAndForward.map((l, i) => (
              <Reveal key={l.title} delay={i * 80}>
                <IconCard icon={linkIcons[i] ?? Mail} title={l.title} body={l.body} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Stay informed + API */}
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:pb-28">
          <SectionHeading eyebrow="Never miss a bill" title="Know what is waiting" />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stayInformed.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <IconCard icon={informIcons[i] ?? Bell} title={s.title} body={s.body} />
              </Reveal>
            ))}
            <Reveal delay={240}>
              <IconCard
                icon={KeyRound}
                title="Connect your own system"
                body="A company owner can make an API key so your ERP reads the bills that came by email. One company per key, only what you allow, revoked at once."
              />
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:pb-28">
          <SectionHeading eyebrow="Questions" title="Bills by email FAQ" />
          <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-white">
            {billsByEmailFaqs.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q}
                  <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-open:rotate-90" aria-hidden />
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-3 pb-16 sm:px-4">
          <Reveal className="sky relative mx-auto max-w-6xl overflow-hidden rounded-[28px] px-6 py-20 text-center sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl sm:leading-[1.1]">
              Stop typing in bills.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/90">Bills by email is included in every plan. Reading a bill uses AI credits from your plan.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={SIGN_UP_URL} className="rounded-full bg-foreground px-7 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:opacity-90">
                Start free trial
              </a>
              <a href={SIGN_IN_URL} className="rounded-full bg-white px-7 py-3 text-sm font-medium transition-all hover:-translate-y-0.5">
                Sign in
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
