import Link from "next/link";
import { navLinks, resourceLinks, SIGN_IN_URL } from "@/content/site";
import { Logo } from "./icons";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 rounded-[28px] bg-white px-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <Logo />
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-foreground">
              {l.label}
            </Link>
          ))}
          {resourceLinks.map((l) =>
            "external" in l && l.external ? (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className="hover:text-foreground">
                {l.label}
              </Link>
            ),
          )}
          <a href={SIGN_IN_URL} className="hover:text-foreground">
            Sign in
          </a>
        </nav>
        <p>
          © <CopyrightYear /> Ailegr
        </p>
      </div>
    </footer>
  );
}
