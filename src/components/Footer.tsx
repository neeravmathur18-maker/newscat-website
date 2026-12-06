import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[#1E2430] bg-[#080B10] text-[#D1D5DB]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Direct Contact */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#262B36] bg-[#141822] p-1.5">
                <img
                  src="/images/brand/news-cat-mark.png"
                  alt="NEWS CAT Cat Mark"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xl font-extrabold tracking-tight">
                  <span className="text-[#D74C3B]">NEWS</span>
                  <span className="text-white">CAT</span>
                </div>
                <p className="text-xs font-medium text-[#9CA3AF]">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              A hyperlocal short-news mobile platform built for clear State,
              District, and multi-language regional updates with transparent
              publisher attribution.
            </p>

            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={SITE_CONFIG.emailHref}
                className="flex items-center gap-2.5 text-[#E5E7EB] transition-colors hover:text-[#D74C3B]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 text-[#E5E7EB] transition-colors hover:text-[#D74C3B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2.5 text-[#9CA3AF]">
                <MapPin className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                <span>India • Regional &amp; Hyperlocal Coverage</span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#9CA3AF] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Transparency
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.standards.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#9CA3AF] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Legal &amp; Trust
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[#9CA3AF] transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1E2430] pt-7 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.publisherName} (
            {SITE_CONFIG.brandName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Android Package: {SITE_CONFIG.androidPackageId}</span>
            <span className="hidden text-[#4B5563] sm:inline">|</span>
            <Link
              href="/news-sources/"
              className="hover:text-white transition-colors"
            >
              Report an Accuracy Issue
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
