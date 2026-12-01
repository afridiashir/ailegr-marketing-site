import { HelpSidebar } from "@/components/help/help-sidebar";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

export default function HelpLayout({ children }: LayoutProps<"/resources/help-demos">) {
  return (
    <>
      <header className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="mx-auto max-w-[1400px] rounded-[28px] bg-white px-5 sm:px-8 lg:px-10">
          <Navbar />
        </div>
      </header>

      <main className="flex-1 px-4 pt-8 pb-20 sm:px-6 lg:pt-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <HelpSidebar />
          <div className="min-w-0">{children}</div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
