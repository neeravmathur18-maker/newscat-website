import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  Phone,
  Flag,
  ShieldAlert,
  UserX,
  Newspaper,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CopyButton } from "@/components/CopyButton";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the NEWS CAT team directly by email or phone for support, factual corrections, publisher attribution inquiries, or privacy and account deletion requests.",
  alternates: { canonical: "/contact/" },
};

const EMAIL_INQUIRY_TEMPLATES = [
  {
    icon: Flag,
    title: "Report Inaccurate or Misleading Content",
    description:
      "Flag factual errors, outdated summaries, or broken original article links for review.",
    subject: "NEWS CAT - Content Correction / Accuracy Report",
    body: "Hello NEWS CAT Team,\n\nI would like to report an accuracy or content concern:\n\nArticle Headline:\nPublisher / Source Shown:\nState / District:\nIssue Details / Correct Source URL:\n\nThank you.",
  },
  {
    icon: Newspaper,
    title: "Publisher Attribution & Copyright Desk",
    description:
      "Reach out regarding publication credit, author bylines, RSS/source links, or takedown requests.",
    subject: "NEWS CAT - Publisher Attribution / Copyright Inquiry",
    body: "Hello NEWS CAT Team,\n\nOrganization / Publication Name:\nArticle / URL Concerned:\nNature of Inquiry (Attribution / Correction / Removal):\n\nThank you.",
  },
  {
    icon: UserX,
    title: "Privacy & Account Deletion Request",
    description:
      "Request personal data access, correction, or deletion of your Google-authenticated NEWS CAT account.",
    subject: "NEWS CAT - Account Deletion Request",
    body: "Hello NewsCat Support,\n\nI am requesting the deletion of my NEWS CAT account and associated personal data.\n\nRegistered Google Email Address:\nDisplay Name (if known):\n\nThank you.",
  },
  {
    icon: ShieldAlert,
    title: "General Support & App Feedback",
    description:
      "Share feedback on language feeds, district coverage, notifications, or technical issues.",
    subject: "NEWS CAT - General Support & Feedback",
    body: "Hello NEWS CAT Team,\n\nDevice / App Version (if applicable):\nSelected Language / State / District:\nMessage:\n\nThank you.",
  },
];

function buildMailtoHref(subject: string, body: string) {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact Desk"
        title="Direct ways to reach the NEWS CAT team"
        description="We keep communication simple and direct—no broken web forms or automated ticket black holes. Reach us by email or telephone for support, editorial corrections, publisher attribution questions, or privacy requests."
        currentPage="Contact Us"
        meta={`Publisher: ${SITE_CONFIG.publisherName} • ${SITE_CONFIG.country}`}
      />

      {/* Primary Direct Contact Cards */}
      <section className="border-b border-[#E5E7EB] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Email Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE8E5] text-[#B83A2B]">
                    <Mail className="h-6 w-6" />
                  </div>
                  <CopyButton value={SITE_CONFIG.email} label="Copy Email" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Official Email &amp; Grievance Desk
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#111827] sm:text-2xl break-all">
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="hover:text-[#B83A2B] transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  Use email for editorial corrections, copyright or publisher
                  inquiries, privacy questions, and Google-authenticated account
                  deletion requests.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE8E5] text-[#B83A2B]">
                    <Phone className="h-6 w-6" />
                  </div>
                  <CopyButton
                    value={SITE_CONFIG.phoneDisplay}
                    label="Copy Phone"
                  />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Public Contact Telephone
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#111827] sm:text-2xl">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hover:text-[#B83A2B] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  Reach our public contact line directly from your phone or
                  dialer for urgent publisher notices, time-sensitive accuracy
                  issues, or direct support.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#111827] bg-[#111827] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1F2937]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Filled Email Shortcuts */}
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
              One-Click Mail Templates
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Choose a topic to open a pre-addressed email
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Each link opens your default email client with the right subject
              line and structured details pre-filled so your message reaches the
              right review queue immediately.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {EMAIL_INQUIRY_TEMPLATES.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={buildMailtoHref(item.subject, item.body)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#D74C3B]/50 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#B83A2B]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#B83A2B]">
                    <span>Open pre-filled email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* In-App Reporting & Security Reminder */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E5E7EB] bg-[#080B10] p-6 text-white sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="text-2xl font-extrabold tracking-tight text-white">
                  Reporting directly inside the NEWS CAT app
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                  When reading any news card in the mobile app, tap the{" "}
                  <strong className="text-white">•••</strong> action button and
                  select{" "}
                  <strong className="text-white">Report Content Concern</strong>
                  . You can flag <em>Incorrect information</em>,{" "}
                  <em>Misleading</em>, <em>Offensive</em>,{" "}
                  <em>Copyright concern</em>, <em>Spam</em>, or <em>Other</em>{" "}
                  and include supporting source URLs directly with the article
                  ID attached.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#9CA3AF]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D74C3B]" />
                    Never email passwords or OTPs
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D74C3B]" />
                    Account deletion guide available online
                  </span>
                </div>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/delete-account/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
                >
                  <span>Account Deletion Guide</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
