"use client";

import { ChevronDown, CircleHelp, ExternalLink, Mail, Menu, MonitorPlay, ShieldCheck, Video, X, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, resourceLinks, SIGN_IN_URL, SIGN_UP_URL } from "@/content/site";
import { Logo } from "./icons";

const resourceIcons: Record<(typeof resourceLinks)[number]["icon"], LucideIcon> = {
  mail: Mail,
  video: Video,
  help: CircleHelp,
  shield: ShieldCheck,
  youtube: MonitorPlay,
};

/** "/#pricing" → "#pricing" */
const hashOf = (href: string) => (href.includes("#") ? href.slice(href.indexOf("#")) : "");

function ResourceItem({ item, onNavigate, compact }: { item: (typeof resourceLinks)[number]; onNavigate?: () => void; compact?: boolean }) {
  const Icon = resourceIcons[item.icon];
  const external = "external" in item && item.external;
  const inner = (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
        <Icon className="size-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-sm font-medium text-foreground">
          {item.label}
          {external && <ExternalLink className="size-3 text-muted" aria-label="(opens in a new tab)" />}
        </span>
        {!compact && <span className="block text-xs text-muted">{item.description}</span>}
      </span>
    </>
  );
  const cls = "group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-surface-2";
  return external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onNavigate} role="menuitem">
      {inner}
    </a>
  ) : (
    <Link href={item.href} className={cls} onClick={onNavigate} role="menuitem">
      {inner}
    </Link>
  );
}

function ResourcesMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center gap-1 rounded-full px-3 py-1.5 transition-colors hover:bg-surface-2 hover:text-foreground ${
          active || open ? "bg-surface-2 text-foreground" : "text-muted"
        }`}
      >
        Resources
        <ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <div
        role="menu"
        aria-label="Resources"
        className={`absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-2 transition-all duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-border bg-white p-2 shadow-[0_24px_60px_-20px_rgba(10,40,30,0.35)]">
          {resourceLinks.map((item) => (
            <ResourceItem key={item.href} item={item} onNavigate={() => setOpen(false)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function NavInner({ open, setOpen, active }: { open: boolean; setOpen: (v: boolean) => void; active: string }) {
  const pathname = usePathname();
  const onResources = pathname.startsWith("/resources") || pathname.startsWith("/features") || resourceLinks.some((r) => hashOf(r.href) && hashOf(r.href) === active);
  const [mobileResources, setMobileResources] = useState(true);
  const linkCls = (href: string) =>
    `rounded-full px-3 py-1.5 transition-colors hover:bg-surface-2 hover:text-foreground ${
      pathname === "/" && active === hashOf(href) ? "bg-surface-2 text-foreground" : "text-muted"
    }`;

  return (
    <>
      <div className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-0.5 text-sm md:flex" aria-label="Main">
          {navLinks.slice(0, -1).map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>
              {l.label}
            </Link>
          ))}
          <ResourcesMenu active={onResources} />
          {navLinks.slice(-1).map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={SIGN_IN_URL}
            className="hidden rounded-full bg-surface-2 px-5 py-2 text-sm font-medium transition-colors hover:bg-border sm:inline-block"
          >
            Sign in
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full bg-surface-2 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <div className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0">
          <nav className="flex flex-col gap-1 pb-4" aria-label="Mobile">
            {navLinks.slice(0, -1).map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-[15px] hover:bg-surface-2">
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setMobileResources((v) => !v)}
              aria-expanded={mobileResources}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-[15px] hover:bg-surface-2"
            >
              Resources
              <ChevronDown className={`size-4 text-muted transition-transform ${mobileResources ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {mobileResources && (
              <div className="ml-2 border-l border-border pl-2">
                {resourceLinks.map((item) => (
                  <ResourceItem key={item.href} item={item} compact onNavigate={() => setOpen(false)} />
                ))}
              </div>
            )}
            {navLinks.slice(-1).map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-[15px] hover:bg-surface-2">
                {l.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={SIGN_IN_URL} className="rounded-full bg-surface-2 px-4 py-2.5 text-center text-sm font-medium">
                Sign in
              </a>
              <a href={SIGN_UP_URL} className="rounded-full bg-brand px-4 py-2.5 text-center text-sm font-medium text-white">
                Start free trial
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuckOpen, setStuckOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the menu item for the section in view (home page only; other pages have none of these ids).
    const hashes = [...navLinks, ...resourceLinks].map((l) => hashOf(l.href)).filter(Boolean);
    const sections = hashes.map((h) => document.getElementById(h.slice(1))).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div className="relative z-30">
        <NavInner open={open} setOpen={setOpen} active={active} />
      </div>

      <div
        className={`fixed inset-x-0 top-3 z-50 px-3 transition-all duration-300 ${
          scrolled ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"
        }`}
        aria-hidden={!scrolled}
        inert={!scrolled}
      >
        <div className="mx-auto flex max-w-5xl items-start gap-3 rounded-2xl border border-border bg-white/85 px-4 shadow-[0_10px_40px_-15px_rgba(10,40,30,0.25)] backdrop-blur-md sm:px-5">
          <div className="flex-1">
            <NavInner open={stuckOpen} setOpen={setStuckOpen} active={active} />
          </div>
          <a
            href={SIGN_UP_URL}
            className="mt-3 hidden rounded-full bg-brand px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-strong lg:inline-block"
          >
            Start free trial
          </a>
        </div>
      </div>
    </>
  );
}
