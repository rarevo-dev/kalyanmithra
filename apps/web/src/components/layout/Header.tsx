"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, LogIn, Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/ui/Brand";
import { navItems } from "@/data/home";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock body scroll while it is open
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-header text-ink transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_18px_rgba(120,30,60,0.14)]" : ""
      }`}
    >
      <div className="site-container flex h-16 items-center justify-between lg:h-[68px] 2xl:h-[76px]">
        <Logo variant="dark" />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 whitespace-nowrap xl:flex 2xl:gap-2">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-card px-3 py-2 text-[14px] font-medium text-ink/85 transition hover:bg-white/60 hover:text-brand-dark"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="min-w-[210px] rounded-card border border-line bg-white py-2 shadow-[0_12px_32px_rgba(41,41,41,0.16)]">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <Link
                          href={c.href}
                          className="block px-4 py-2 text-sm text-ink transition hover:bg-brand-light hover:pl-5 hover:text-brand"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="rounded-card px-3 py-2 text-[14px] font-medium text-ink/85 transition hover:bg-white/60 hover:text-brand-dark aria-[current=page]:text-brand-dark aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[22px]"
              >
                {item.label}
              </Link>
            ),
          )}

          <Link
            href="/#find-match"
            className="flex items-center gap-1.5 rounded-card px-3 py-2 text-[14px] font-medium text-ink/85 transition hover:bg-white/60 hover:text-brand-dark"
          >
            <Search className="h-4 w-4" /> Search
          </Link>

          <span className="mx-2 h-5 w-px bg-brand/30" aria-hidden="true" />

          <Link
            href="/login"
            className="flex items-center gap-1.5 rounded-card px-3 py-2 text-[14px] font-medium text-ink/85 transition hover:bg-white/60 hover:text-brand-dark"
          >
            <LogIn className="h-4 w-4" /> Login
          </Link>
          <Link
            href="/register"
            className="ml-1 inline-flex items-center gap-1.5 rounded-card bg-brand px-4 py-2 text-[13.5px] font-bold text-white shadow-sm transition hover:-translate-y-px hover:bg-brand-dark hover:shadow-md"
          >
            <Heart className="h-3.5 w-3.5 fill-current" /> Register Free
          </Link>
        </nav>

        {/* Mobile actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 xl:hidden">
          <Link
            href="/register"
            className="whitespace-nowrap rounded-card bg-brand px-2.5 py-1.5 text-xs font-bold text-white sm:px-3 sm:text-[13px]"
          >
            Register Free
          </Link>
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-card transition text-ink hover:bg-white/60"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-x-0 bottom-0 top-16 z-40 bg-black/30 transition-opacity xl:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <nav
        aria-label="Mobile"
        className={`fixed bottom-0 right-0 top-16 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white text-ink shadow-2xl transition-transform duration-300 xl:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex-1 py-2">
          {navItems.map((item) => (
            <li key={item.label} className="border-b border-line">
              {item.children ? (
                <>
                  <button
                    onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                    aria-expanded={expanded === item.label}
                    className="flex w-full items-center justify-between px-5 py-3.5 text-[15px] font-semibold"
                  >
                    {item.label}
                    <ChevronDown className={`h-4 w-4 text-muted transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                  </button>
                  {expanded === item.label && (
                    <ul className="animate-fade-up bg-canvas pb-2">
                      <li>
                        <Link href={item.href} className="block px-8 py-2.5 text-sm font-medium text-brand">
                          View all
                        </Link>
                      </li>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link href={c.href} className="block px-8 py-2.5 text-sm text-ink/80">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link href={item.href} className="block px-5 py-3.5 text-[15px] font-semibold">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
          <li className="border-b border-line">
            <Link href="/#find-match" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-5 py-3.5 text-[15px] font-semibold">
              <Search className="h-4 w-4 text-brand" /> Search
            </Link>
          </li>
        </ul>
        <div className="grid gap-3 border-t border-line p-5">
          <Link href="/login" className="rounded-card border border-brand py-2.5 text-center text-sm font-semibold text-brand">
            Login
          </Link>
          <Link href="/register" className="rounded-card bg-brand py-2.5 text-center text-sm font-semibold text-white">
            Register Free
          </Link>
        </div>
      </nav>
    </header>
  );
}
