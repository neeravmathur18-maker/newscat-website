import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LegalDocumentLayout } from "@/components/LegalDocumentLayout";
import { TERMS_SECTIONS } from "@/lib/legal";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing use of the NEWS CAT mobile application and official website, including guest access, AI-assisted summaries, comments, and intellectual property.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Terms & Conditions"
        description="The rules, responsibilities, intellectual property terms, and usage conditions governing the NEWS CAT mobile application and public website."
        currentPage="Terms & Conditions"
        meta={`Effective Date: ${SITE_CONFIG.legalEffectiveDate} • Last Updated: ${SITE_CONFIG.legalLastUpdated} • Jurisdiction: India`}
      />

      <LegalDocumentLayout
        sections={TERMS_SECTIONS}
        summaryBanner={{
          title: "Summary of Key Terms",
          body: "NEWS CAT provides short news summaries for informational use, credits third-party publishers, permits guest or Google-authenticated access, moderates user comments, and is governed by the laws of India.",
        }}
        relatedLinks={[
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Disclaimer", href: "/disclaimer/" },
          { label: "Editorial Policy", href: "/editorial-policy/" },
        ]}
      />
    </div>
  );
}
