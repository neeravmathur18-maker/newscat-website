"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, Phone, ShieldCheck } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SITE_CONFIG } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const toggleMobile = () => setOpenPath((prev) => (prev === pathname ? null : pathname));

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      {/* Subtle top utility bar on desktop */}
      <div className="hidden border-b border-[#F3F4F6] bg-[#080B10] text-xs text-[#D1D5DB] md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 font-medium">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D74C3B]" />
            <span>{SITE_CONFIG.tagline}</span>
            <span className="text-[#6B7280]">•</span>
            <span className="text-[#9CA3AF]">English · हिंदी · ગુજરાતી</span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.emailHref}
              className="inline-flex items-center gap-1.5 text-[#D1D5DB] transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#D74C3B]" />
              <span>{SITE_CONFIG.email}</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#D1D5DB] transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#D74C3B]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D74C3B] focus-visible:ring-offset-2 rounded-md"
          aria-label="NEWS CAT Home"
        >
          <img
            src="/images/brand/news-cat-card-logo.png"
            alt="NEWS CAT official logo"
            className="h-7 w-auto sm:h-8 transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#FDE8E5] text-[#B83A2B]"
                    : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/privacy-policy/"
            className="hidden items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#D74C3B]/40 hover:bg-[#FDE8E5]/50 sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D74C3B]" />
            <span>Privacy &amp; Legal</span>
          </Link>

          <button
            type="button"
            onClick={toggleMobile}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F3F4F6] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#FDE8E5] text-[#B83A2B]"
                      : "text-[#111827] hover:bg-[#F3F4F6]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="my-2 border-t border-[#F3F4F6] pt-2">
              <p className="px-3.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                Policies &amp; Compliance
              </p>
              <Link
                href="/privacy-policy/"
                className="block rounded-lg px-3.5 py-2 text-sm font-medium text-[#374151] hover:bg-[#F3F4F6]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms/"
                className="block rounded-lg px-3.5 py-2 text-sm font-medium text-[#374151] hover:bg-[#F3F4F6]"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/disclaimer/"
                className="block rounded-lg px-3.5 py-2 text-sm font-medium text-[#374151] hover:bg-[#F3F4F6]"
              >
                Disclaimer
              </Link>
              <Link
                href="/delete-account/"
                className="block rounded-lg px-3.5 py-2 text-sm font-medium text-[#374151] hover:bg-[#F3F4F6]"
              >
                Account Deletion
              </Link>
            </div>
          </nav>

          {/* Direct Contact Card inside Mobile Menu */}
          <div className="mt-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Direct Contact Desk
            </p>
            <div className="mt-2 flex flex-col gap-2 text-sm">
              <a
                href={SITE_CONFIG.emailHref}
                className="inline-flex items-center gap-2 font-medium text-[#111827] hover:text-[#B83A2B]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                <span className="truncate">{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-[#111827] hover:text-[#B83A2B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
