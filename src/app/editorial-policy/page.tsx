import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { LegalDocumentLayout } from "@/components/LegalDocumentLayout";
import type { PolicySection } from "@/lib/legal";
import { NEWS_CATEGORIES, SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "NEWS CAT Editorial Policy explaining how short-news summaries are curated, AI-assisted workflows, 48-hour feed freshness, corrections, and advertising separation.",
  alternates: { canonical: "/editorial-policy/" },
};

const EDITORIAL_SECTIONS: PolicySection[] = [
  {
    id: "editorial-role",
    title: "1. Our Editorial Role: Short-News Aggregation & Summarization",
    paragraphs: [
      "NEWS CAT operates as a hyperlocal and regional short-news curation and summarization service. We do not maintain an on-ground reporting bureau or claim independent primary verification of third-party news stories.",
      "Our purpose is to help readers quickly discover news relevant to their selected language (English, Hindi, or Gujarati), State/UT, and District through concise ~60-word summaries while directing readers to the originating publisher for full journalism.",
    ],
  },
  {
    id: "curation-and-categories",
    title: "2. Story Selection, Categories & 48-Hour Freshness",
    paragraphs: [
      `News items organized in NEWS CAT span core local and national topics including ${NEWS_CATEGORIES.join(", ")}. Stories are tagged by language, State/Union Territory, and District (or statewide/national fallback where district-specific items are unavailable).`,
      "To keep the reading deck timely, NEWS CAT applies a 48-hour feed eligibility window based on each article's publication timestamp. Articles older than 48 hours or carrying invalid future timestamps are automatically excluded from the live feed.",
    ],
  },
  {
    id: "ai-assisted-workflow",
    title: "3. Automated Discovery & AI-Assisted Summarization",
    paragraphs: [
      "NEWS CAT uses automated and AI-assisted systems within its content pipeline for tasks such as news discovery, metadata extraction, concise ~60-word summarization, topic categorization, and State/District geographic tagging, alongside administrative/editorial review and approval workflows.",
      "Because automated and AI-assisted systems can occasionally misclassify a district, omit nuance, or misinterpret source text, NEWS CAT does not guarantee that summaries are completely error-free. Every news card therefore preserves publisher attribution and links directly to the original source article.",
    ],
    callout: {
      title: "Human Review & Reader Verification",
      body: "Always use the 'Tap to read full news' link on a card to read the complete original report before acting on critical civic, financial, health, or emergency information.",
      tone: "brand",
    },
  },
  {
    id: "attribution-integrity",
    title: "4. Attribution & Non-Endorsement",
    paragraphs: [
      "We do not rewrite publisher identities or claim ownership over third-party reporting. Each summarized card credits the source publication (and author byline where provided and distinct from the outlet name). Inclusion of a story does not imply a formal commercial partnership with or endorsement by the originating publisher.",
    ],
  },
  {
    id: "corrections-removals",
    title: "5. Corrections, Updates & Takedown Requests",
    paragraphs: [
      "When an inaccuracy, misattribution, broken source link, or copyright concern is brought to our attention, our team reviews the report and updates, corrects, or removes the affected summary card as appropriate.",
    ],
    bullets: [
      "In-App Reporting: Tap '•••' on any news card > 'Report Content Concern' and select a category (Incorrect information, Misleading, Offensive, Copyright concern, Spam, or Other).",
      `Direct Email: Send the headline, publisher name, and details to ${SITE_CONFIG.email}.`,
      `Direct Phone: Call ${SITE_CONFIG.phoneDisplay} for urgent correction or publisher takedown requests.`,
    ],
  },
  {
    id: "ads-and-comments",
    title: "6. Separation of Advertising & Community Comments",
    paragraphs: [
      "Where advertisements (such as Google AdMob banner/interstitial/native units or local ad placements) appear in the NEWS CAT app, they are presented separately from news summaries. Advertisers have no influence over news summarization or publisher selection.",
      "Reader comments submitted on news cards represent individual user opinions and are subject to moderation against spam, harassment, hate speech, defamation, misinformation, and unlawful content.",
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Editorial Standards"
        title="Editorial Policy"
        description="How NEWS CAT curates, summarizes, tags, and updates hyperlocal news cards—and how we separate summarization from original journalism."
        currentPage="Editorial Policy"
        meta={`Effective Date: ${SITE_CONFIG.legalEffectiveDate} • Last Updated: ${SITE_CONFIG.legalLastUpdated}`}
      />

      <LegalDocumentLayout
        sections={EDITORIAL_SECTIONS}
        summaryBanner={{
          title: "Transparency Commitment",
          body: "NEWS CAT provides concise ~60-word summaries derived from third-party news reports. We do not claim original reporting or independent field verification, and every card points back to its named publisher.",
        }}
        relatedLinks={[
          { label: "News Sources & Attribution", href: "/news-sources/" },
          { label: "Disclaimer", href: "/disclaimer/" },
          { label: "Contact Editorial Desk", href: "/contact/" },
        ]}
      />

      <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-[#4B5563]">
            Want to inspect how publisher credit appears on every card?
          </p>
          <Link
            href="/news-sources/"
            className="text-sm font-bold text-[#B83A2B] hover:underline"
          >
            View News Sources &amp; Attribution &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
