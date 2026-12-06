import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { LegalDocumentLayout } from "@/components/LegalDocumentLayout";
import { PRIVACY_SECTIONS } from "@/lib/legal";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Official Privacy Policy for the NEWS CAT mobile application and public website, detailing Google Sign-In, guest mode, manual location selection (no GPS), FCM, AdMob, and account deletion.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="How NEWS CAT handles user preferences, Google Sign-In, guest usage, push notifications, app analytics, and advertising—with zero GPS tracking."
        currentPage="Privacy Policy"
        meta={`Effective Date: ${SITE_CONFIG.legalEffectiveDate} • Last Updated: ${SITE_CONFIG.legalLastUpdated} • App: ${SITE_CONFIG.androidPackageId}`}
      />

      <LegalDocumentLayout
        sections={PRIVACY_SECTIONS}
        summaryBanner={{
          title: "Core Privacy Commitments",
          body: "NEWS CAT delivers regional news based strictly on your manually selected language, State/UT, and District. We do NOT use GPS or background location tracking, you can browse without creating an account as a guest, and we do not sell personal data.",
        }}
        relatedLinks={[
          { label: "Account Deletion Request", href: "/delete-account/" },
          { label: "Terms & Conditions", href: "/terms/" },
          { label: "Disclaimer", href: "/disclaimer/" },
        ]}
      />

      <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-[#4B5563]">
            Need to delete a Google-authenticated NEWS CAT account?
          </p>
          <Link
            href="/delete-account/"
            className="rounded-xl bg-[#D74C3B] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
          >
            View Account Deletion Instructions &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
