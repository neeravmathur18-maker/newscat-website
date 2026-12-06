import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, ShieldAlert, AlertTriangle, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CopyButton } from "@/components/CopyButton";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Account & Data Deletion",
  description:
    "Official instructions to request deletion of your NEWS CAT Google-authenticated account and associated personal data.",
  alternates: { canonical: "/delete-account/" },
};

const TEMPLATE_TEXT = `To: ${SITE_CONFIG.email}
Subject: NEWS CAT - Account Deletion Request

Hello NewsCat Support,

I am requesting the deletion of my NEWS CAT account and associated personal data.

Registered Google Email Address: (enter your registered email here)
Display Name: (enter your display name, if known)

Thank you.`;

const PREFILLED_MAILTO = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
  "NEWS CAT - Account Deletion Request"
)}&body=${encodeURIComponent(
  "Hello NewsCat Support,\n\nI am requesting the deletion of my NEWS CAT account and associated personal data.\n\nRegistered Google Email Address: \nDisplay Name (if known): \n\nThank you."
)}`;

export default function DeleteAccountPage() {
  return (
    <div>
      <PageHero
        eyebrow="Privacy & Compliance"
        title="Account & Data Deletion Request"
        description="Official instructions for requesting permanent deletion of your NEWS CAT account and associated personal data without needing to reinstall the app."
        currentPage="Account Deletion"
        meta={`App: NEWS CAT (${SITE_CONFIG.androidPackageId}) • Publisher: ${SITE_CONFIG.publisherName}`}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Policy Context */}
        <div className="rounded-2xl border-l-4 border-[#D74C3B] bg-[#FDE8E5]/60 p-5">
          <p className="text-sm leading-relaxed text-[#374151]">
            <strong className="text-[#111827]">
              How Account Deletion Works:
            </strong>{" "}
            NEWS CAT supports Guest usage and Google Sign-In. Because the mobile
            application does not currently include an automated in-app deletion
            button, registered users can submit a deletion request directly to{" "}
            <strong className="text-[#111827]">{SITE_CONFIG.email}</strong> from
            the same Google email address linked to their account.
          </p>
        </div>

        {/* Action Card */}
        <div className="mt-8 rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 text-center sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
            Send Deletion Request To
          </p>
          <p className="mt-2 text-lg font-extrabold text-[#111827] sm:text-2xl break-all">
            <a href={SITE_CONFIG.emailHref} className="hover:text-[#B83A2B]">
              {SITE_CONFIG.email}
            </a>
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PREFILLED_MAILTO}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
            >
              <Mail className="h-4 w-4" />
              <span>Open Pre-Filled Deletion Email</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <CopyButton value={TEMPLATE_TEXT} label="Copy Email Template" />
          </div>
        </div>

        {/* Email Template */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-[#111827]">
            Suggested Email Template
          </h2>
          <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#080B10] p-5 text-xs leading-relaxed text-[#E5E7EB] sm:text-sm">
            {TEMPLATE_TEXT}
          </pre>
        </div>

        {/* Critical Security Notice */}
        <div className="mt-8 rounded-2xl border border-[#DC2626]/35 bg-[#FEF2F2] p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
            <div>
              <h3 className="text-sm font-bold text-[#991B1B]">
                Critical Security Notice
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#7F1D1D]">
                <strong>
                  NEVER send passwords, OTPs, login credentials, or
                  authentication tokens
                </strong>{" "}
                in your email. NEWS CAT uses Google Sign-In and will never ask
                you for a password.
              </p>
            </div>
          </div>
        </div>

        {/* Verification & What Data Is Handled */}
        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-[#111827]">
              Identity Verification &amp; Processing
            </h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#374151]">
              <li>
                Send the request from the exact Google email address registered
                with NEWS CAT.
              </li>
              <li>
                We may reply to that address to confirm you intended to delete
                the account.
              </li>
              <li>
                Once account ownership is verified, the developer manually
                processes the deletion request in the backend.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111827]">
              What Data Is Deleted or Anonymized
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#374151] marker:text-[#D74C3B]">
              <li>
                <strong>Account Profile &amp; Auth Mapping:</strong> Your user
                profile (name, email, display name, profile photo URL) and
                authentication link are deleted from the database.
              </li>
              <li>
                <strong>Bookmarks &amp; Notification Preferences:</strong> Saved
                bookmarks and notification settings tied to your account are
                removed.
              </li>
              <li>
                <strong>Push Notification Tokens:</strong> Firebase Cloud
                Messaging (FCM) tokens linked to your account are deleted.
              </li>
              <li>
                <strong>Public Comments:</strong> Comments previously posted may
                be anonymized or removed upon request.
              </li>
              <li>
                <strong>Aggregate Counts &amp; Security Logs:</strong> Anonymous
                aggregate poll totals contain no personal identifiers; essential
                security/diagnostic logs may remain as required for security or
                applicable law.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#111827]">
              <ShieldAlert className="h-5 w-5 text-[#D74C3B]" />
              <span>Using Guest Mode? (No Online Account)</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              If you browse NEWS CAT as a guest without Google Sign-In, no
              online personal account profile is created. Your language,
              State/UT, District, and local cached articles reside on your
              mobile device and can be cleared immediately via Android{" "}
              <em>
                Settings &gt; Apps &gt; NEWS CAT &gt; Storage &gt; Clear Data
              </em>{" "}
              or by uninstalling the app.
            </p>
          </section>
        </div>

        {/* Footer Help Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#111827] hover:text-[#B83A2B]"
            >
              <Phone className="h-4 w-4 text-[#D74C3B]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
          <Link
            href="/privacy-policy/"
            className="font-bold text-[#B83A2B] hover:underline"
          >
            &larr; Back to Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
