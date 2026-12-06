import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LegalDocumentLayout } from "@/components/LegalDocumentLayout";
import { DISCLAIMER_SECTIONS } from "@/lib/legal";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Official Disclaimer for NEWS CAT covering informational limits, AI-assisted news summarization, external publisher links, comments, and advertising.",
  alternates: { canonical: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal Notice"
        title="Disclaimer"
        description="Important disclosures regarding short-news aggregation, automated summarization, third-party publisher links, and informational limitations on NEWS CAT."
        currentPage="Disclaimer"
        meta={`Effective Date: ${SITE_CONFIG.legalEffectiveDate} • Last Updated: ${SITE_CONFIG.legalLastUpdated}`}
      />

      <LegalDocumentLayout
        sections={DISCLAIMER_SECTIONS}
        summaryBanner={{
          title: "Informational Use Only",
          body: "NEWS CAT is a short-news aggregation and summary platform. Always review the linked original publisher article for full reporting and consult qualified professionals for legal, financial, or medical decisions.",
        }}
        relatedLinks={[
          { label: "News Sources & Attribution", href: "/news-sources/" },
          { label: "Editorial Policy", href: "/editorial-policy/" },
          { label: "Terms & Conditions", href: "/terms/" },
        ]}
      />
    </div>
  );
}
