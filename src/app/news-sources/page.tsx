import type { Metadata } from "next";
import Link from "next/link";
import {
  Newspaper,
  ExternalLink,
  Flag,
  ShieldAlert,
  ChevronRight,
  Bookmark,
  Share2,
  MoreHorizontal,
  Mail,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { REPORT_REASONS, SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "News Sources & Attribution",
  description:
    "How NEWS CAT attributes original publishers, displays source links on every card, handles third-party rights without fabricated partnerships, and lets readers report inaccurate content.",
  alternates: { canonical: "/news-sources/" },
};

export default function NewsSourcesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Source Transparency"
        title="News Sources & Attribution"
        description="Every story summarized in NEWS CAT belongs to its originating publisher. Here is how sources are credited, how original articles open, and how you can report any inaccuracy."
        currentPage="News Sources & Attribution"
        meta="No fabricated partnerships • Full source visibility on every card"
      />

      {/* 4 Core Transparency Pillars */}
      <section className="border-b border-[#E5E7EB] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* 1. How Original Publishers Are Attributed */}
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                <Newspaper className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#111827]">
                1. How Original Publishers Are Attributed
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#374151]">
                Every NEWS CAT news card stores and displays the originating
                publication name (<code>source</code>) directly in the card
                footer. Whenever an article carries an individual reporter or
                author byline distinct from the publication name, NEWS CAT
                formats the credit as{" "}
                <strong>Publication Name &bull; Author Name</strong>.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                Source attribution also carries over into{" "}
                <strong>Saved Bookmarks</strong>,{" "}
                <strong>Related Updates</strong> cards, and the top navigation
                bar of the in-app article screen.
              </p>
            </div>

            {/* 2. How Readers Can Identify News Sources */}
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#111827]">
                2. How Readers Can Identify News Sources
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#374151]">
                You never have to guess where a summary came from. Right below
                the 60-word summary and horizontal divider at the bottom of each
                card, the action bar places the{" "}
                <strong>Tap to read full news &gt;</strong> pill alongside the
                visible <strong>Publisher &bull; Author</strong> credit line.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                When viewing saved items or related stories inside the{" "}
                <strong>•••</strong> bottom sheet, each item displays{" "}
                <em>Source Name &bull; District</em> right underneath the
                headline.
              </p>
            </div>

            {/* 3. How Original Article Links Are Provided */}
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                <ExternalLink className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#111827]">
                3. How Original Article Links Are Provided
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#374151]">
                Tapping <strong>Tap to read full news &gt;</strong> on any card
                opens the publisher&apos;s original article URL inside NEWS
                CAT&apos;s built-in <strong>In-App Article Screen</strong>. The
                reader bar displays the publisher name, loading progress,
                reload, share, and close controls—routing HTTP/HTTPS links
                securely to the original publisher page.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                Traffic goes directly to the originating publisher&apos;s URL so
                readers can review full context, primary quotes, charts, and
                corrections at the source.
              </p>
            </div>

            {/* 4. How Users Can Report Inaccurate Information */}
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                <Flag className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#111827]">
                4. How Users Can Report Inaccurate Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#374151]">
                Readers can flag inaccuracies or attribution concerns in seconds
                directly inside the app or via our public contact desk:
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#374151] list-disc pl-5 marker:text-[#D74C3B]">
                <li>
                  <strong>In-App:</strong> Tap <strong>•••</strong> on any card
                  &rarr; <strong>Report Content Concern</strong> &rarr; choose a
                  reason and optionally add corrected facts or source URLs.
                </li>
                <li>
                  <strong>Direct Desk:</strong> Email{" "}
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-semibold text-[#B83A2B] underline"
                  >
                    {SITE_CONFIG.email}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-semibold text-[#B83A2B] underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  .
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Card Anatomy & Reporting Options */}
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
                Card Anatomy
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                Where attribution and reporting live on every news card
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                The diagram on the right mirrors the exact footer layout of a
                NEWS CAT news card inside the mobile application—making original
                source links, publication credit, and content reporting one tap
                away.
              </p>

              <div className="mt-6">
                <h3 className="text-sm font-bold text-[#111827]">
                  In-App Report Categories
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {REPORT_REASONS.map((reason) => (
                    <span
                      key={reason}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#374151]"
                    >
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  NEWS CAT Card Footer Structure
                </p>
                <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                  <div className="text-xs text-[#6B7280] pb-3 border-b border-[#E5E7EB]">
                    [ Headline &amp; ~60-Word Summary Above ]
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-1 rounded-full border border-[#D74C3B]/40 bg-white px-3 py-1.5 text-xs font-bold text-[#111827]">
                      <span>Tap to read full news</span>
                      <ChevronRight className="h-3.5 w-3.5 text-[#D74C3B]" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827]">
                        <Bookmark className="h-4 w-4" />
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827]">
                        <Share2 className="h-4 w-4" />
                      </span>
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#D74C3B] bg-[#FDE8E5] text-[#B83A2B]"
                        title="Opens Comments, Polls & Report Content Concern"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs font-bold text-[#374151]">
                    Publication Name &bull; Author Byline
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-xs text-[#4B5563]">
                  <li>
                    <strong className="text-[#111827]">1. Tap to read full news:</strong>{" "}
                    Opens the original publisher URL in the In-App Article Reader.
                  </li>
                  <li>
                    <strong className="text-[#111827]">2. Publication &bull; Author:</strong>{" "}
                    Always visible directly underneath the read button.
                  </li>
                  <li>
                    <strong className="text-[#111827]">3. Actions Menu (•••):</strong>{" "}
                    Highlighted above—provides immediate access to{" "}
                    <em>Report Content Concern</em>, comments, and related updates.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* No Fabricated Partnerships & Publisher Rights */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#D74C3B]/30 bg-[#FDE8E5]/45 p-6 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D74C3B] text-white">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#111827] sm:text-2xl">
                  Independence &amp; Third-Party Rights Statement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
                  NEWS CAT does <strong>not</strong> claim formal commercial
                  partnerships, syndication agreements, or endorsements from
                  third-party publications unless explicitly stated. All original
                  articles, photographs, logos, trademarks, and publication names
                  belong strictly to their respective owners and publishers.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
                  If you represent a news publication or copyright holder and
                  wish to update how your publication is attributed, correct a
                  summary, or request removal of specific source links, please
                  contact us directly:
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                      "NEWS CAT - Publisher Attribution / Removal Request"
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-bold text-[#111827] transition-colors hover:border-[#D74C3B]"
                  >
                    <Phone className="h-4 w-4 text-[#D74C3B]" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/editorial-policy/"
                    className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-bold text-[#B83A2B] hover:underline"
                  >
                    <span>Editorial Policy &rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
