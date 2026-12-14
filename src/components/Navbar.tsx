"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/studio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#08090B]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Clean Typographic Logo */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2 focus:outline-none"
          aria-label="HES.DEV Home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#101216] font-mono text-xs font-semibold text-[#4F8CFF] transition-colors group-hover:border-[#4F8CFF]/40">
            H/
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-[#F5F5F5]">
            HES<span className="text-[#4F8CFF]">.DEV</span>
          </span>
        </a>

        {/* Right: Desktop Navigation + CTA */}
        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#9298A3] transition-colors hover:text-[#F5F5F5]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#4F8CFF]/40 bg-[#4F8CFF]/10 px-3.5 py-1.5 text-sm font-medium text-[#F5F5F5] transition-all hover:border-[#4F8CFF] hover:bg-[#4F8CFF] hover:text-[#08090B]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#101216] text-[#F5F5F5] transition-colors hover:border-white/20 md:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-b border-white/[0.08] bg-[#08090B]/95 backdrop-blur-md md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#9298A3] transition-colors hover:bg-[#101216] hover:text-[#F5F5F5]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#4F8CFF] px-4 py-2.5 text-sm font-medium text-[#08090B] transition-opacity hover:opacity-90"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
