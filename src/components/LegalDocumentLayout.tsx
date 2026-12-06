import Link from "next/link";
import { Mail, Phone, AlertCircle, Info, ChevronDown } from "lucide-react";
import type { PolicySection } from "@/lib/legal";
import { SITE_CONFIG } from "@/lib/site";

interface LegalDocumentLayoutProps {
  sections: PolicySection[];
  summaryBanner?: {
    title: string;
    body: string;
  };
  relatedLinks?: {
    label: string;
    href: string;
  }[];
}

export function LegalDocumentLayout({
  sections,
  summaryBanner,
  relatedLinks = [],
}: LegalDocumentLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sidebar TOC (shown below article on mobile, sticky left on desktop) */}
        <aside className="order-2 lg:order-1 lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="hidden rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-5 lg:block">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                On This Page
              </h2>
              <nav aria-label="Document sections" className="mt-3 space-y-1.5">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#374151] transition-colors hover:bg-white hover:text-[#B83A2B]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>

            {relatedLinks.length > 0 && (
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Related Documents
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {relatedLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-semibold text-[#B83A2B] hover:underline"
                      >
                        {link.label} &rarr;
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#080B10] p-5 text-white">
              <h2 className="text-sm font-bold text-white">
                Questions or Grievance?
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                Reach the NEWS CAT team directly for privacy, attribution, or
                content review requests.
              </p>
              <div className="mt-4 space-y-2 text-xs">
                <a
                  href={SITE_CONFIG.emailHref}
                  className="flex items-center gap-2 font-medium text-[#F9FAFB] hover:text-[#D74C3B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D74C3B]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2 font-medium text-[#F9FAFB] hover:text-[#D74C3B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D74C3B]" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Document Body (first on mobile for immediate readability) */}
        <article className="order-1 lg:order-2 lg:col-span-8">
          {/* Mobile collapsible section jumper */}
          <details className="mb-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-wider text-[#374151]">
              <span>Jump to Section ({sections.length})</span>
              <ChevronDown className="h-4 w-4 text-[#6B7280]" />
            </summary>
            <nav aria-label="Mobile section links" className="mt-3 space-y-1 border-t border-[#E5E7EB] pt-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-lg px-2 py-1.5 text-sm font-medium text-[#374151] hover:bg-white hover:text-[#B83A2B]"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </details>

          {summaryBanner && (
            <div className="mb-8 rounded-2xl border border-[#D74C3B]/25 bg-[#FDE8E5]/60 p-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B83A2B]" />
                <div>
                  <h2 className="text-base font-bold text-[#111827]">
                    {summaryBanner.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                    {summaryBanner.body}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-10">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-b border-[#E5E7EB] pb-8 last:border-b-0"
              >
                <h2 className="text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
                  {section.title}
                </h2>

                {section.paragraphs?.map((p, idx) => (
                  <p
                    key={idx}
                    className="mt-3.5 text-[15px] leading-7 text-[#374151]"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 pl-5 text-[15px] leading-7 text-[#374151] list-disc marker:text-[#D74C3B]">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.subSections?.map((sub, idx) => (
                  <div key={idx} className="mt-6 rounded-xl bg-[#F9FAFB] p-5 border border-[#E5E7EB]">
                    <h3 className="text-base font-bold text-[#111827]">
                      {sub.title}
                    </h3>
                    {sub.paragraphs?.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="mt-2 text-sm leading-relaxed text-[#4B5563]"
                      >
                        {p}
                      </p>
                    ))}
                    {sub.bullets && (
                      <ul className="mt-3 space-y-1.5 pl-5 text-sm leading-relaxed text-[#4B5563] list-disc marker:text-[#D74C3B]">
                        {sub.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {section.callout && (
                  <div
                    className={`mt-5 rounded-xl border-l-4 p-4 ${
                      section.callout.tone === "brand"
                        ? "border-[#D74C3B] bg-[#FDE8E5]/60"
                        : "border-[#2563EB] bg-[#EFF6FF]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          section.callout.tone === "brand"
                            ? "text-[#B83A2B]"
                            : "text-[#1D4ED8]"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-bold text-[#111827]">
                          {section.callout.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#374151]">
                          {section.callout.body}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
