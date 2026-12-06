import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Languages,
  Clock,
  Bookmark,
  MessageSquare,
  Bell,
  Moon,
  Shield,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { NEWS_CATEGORIES, SITE_CONFIG, SUPPORTED_LANGUAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NEWS CAT, a hyperlocal short-news mobile platform built for State, District, and multi-language regional news updates in 60 words.",
  alternates: { canonical: "/about/" },
};

const PRODUCT_CAPABILITIES = [
  {
    icon: MapPin,
    title: "Manual State & District Targeting",
    description:
      "Readers pick their State/Union Territory and District manually. Feed relevance works cleanly without requiring GPS permissions or background location tracking.",
  },
  {
    icon: Clock,
    title: "60-Word Briefs & 48-Hour Window",
    description:
      "Every story is presented as a crisp ~60-word card for quick scanning, with feed eligibility focused on updates published within the past 48 hours.",
  },
  {
    icon: Languages,
    title: "English, Hindi & Gujarati Support",
    description:
      "Switch between English, हिंदी (Hindi), and ગુજરાતી (Gujarati). Indic scripts render with Palanquin and Baloo Bhai 2 typography for clean legibility.",
  },
  {
    icon: ExternalLink,
    title: "In-App Full Story Reader",
    description:
      "Want deeper context? Tap 'Tap to read full news' on any card to open the originating publisher's full web report right inside the app.",
  },
  {
    icon: Bookmark,
    title: "Bookmarks, Polls & Comments",
    description:
      "Save important news cards, vote in community polls, and share feedback in article comment threads moderated under our Terms & Conditions.",
  },
  {
    icon: Moon,
    title: "Customizable Reader Experience",
    description:
      "Adjust reader font sizes (Small, Medium, Large), toggle Light or OLED Dark mode, and configure category-specific push notification alerts.",
  },
  {
    icon: Shield,
    title: "Guest Browsing or Google Sign-In",
    description:
      "Start reading immediately as a Guest Reader without creating an account, or sign in via Google OAuth to associate profile preferences.",
  },
  {
    icon: Bell,
    title: "Opt-In Regional Notifications",
    description:
      "Enable or mute News Alerts, Video Alerts, and General Alerts individually in Settings or Android system preferences.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About NEWS CAT"
        title="Hyperlocal news built for clarity, speed, and transparency"
        description="NEWS CAT is an independent short-news mobile application designed to make district, state, and national updates easy to scan in seconds—without sacrificing source attribution."
        currentPage="About Us"
        meta={`Publisher: ${SITE_CONFIG.publisherName} • Android Package: ${SITE_CONFIG.androidPackageId}`}
      />

      {/* Mission & Honest Identity */}
      <section className="border-b border-[#E5E7EB] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                What NEWS CAT Is — and What We Are Transparent About
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                Across India, local civic updates, district developments, and
                regional stories often sit buried inside long web pages or
                cluttered feeds. <strong>NEWS CAT</strong> brings those updates
                into a clean, vertical swipe card format—summarizing key facts in
                around 60 words so readers can catch up quickly and decide which
                full articles to open.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                Just as importantly, we are straightforward about our role:
                NEWS CAT is a{" "}
                <strong>short-news curation and summarization platform</strong>,
                not an original newsroom or wire agency. We source story metadata
                and links from third-party publishers and public feeds, apply
                automated and AI-assisted summarization alongside editorial
                review workflows, credit the original publisher on every card,
                and link directly to the source article.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/editorial-policy/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
                >
                  <span>Read Editorial Policy</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/news-sources/"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-2.5 text-sm font-bold text-[#111827] transition-colors hover:border-[#D74C3B]/40"
                >
                  <span>How Sources Are Attributed</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
                <div className="flex justify-center rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <img
                    src="/images/brand/news-cat-brand-logo.png"
                    alt="Official NEWS CAT logo"
                    className="h-24 w-auto object-contain"
                  />
                </div>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E5E7EB] pb-2.5">
                    <dt className="font-semibold text-[#4B5563]">Tagline</dt>
                    <dd className="font-bold text-[#111827] text-right">
                      {SITE_CONFIG.tagline}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E5E7EB] pb-2.5">
                    <dt className="font-semibold text-[#4B5563]">Languages</dt>
                    <dd className="font-bold text-[#111827] text-right">
                      English, हिंदी, ગુજરાતી
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E5E7EB] pb-2.5">
                    <dt className="font-semibold text-[#4B5563]">Categories</dt>
                    <dd className="font-bold text-[#111827] text-right">
                      {NEWS_CATEGORIES.length} Core Topics
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-[#4B5563]">Platform</dt>
                    <dd className="font-bold text-[#111827] text-right">
                      Android (Flutter)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
              Product Architecture
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Features built into the NEWS CAT mobile app
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111827]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Languages & Coverage */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#111827]">
                Language &amp; Geographic Coverage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Each language mode in NEWS CAT is paired with the States and
                Union Territories where it is actively configured, ensuring users
                can narrow down to specific districts or statewide feeds.
              </p>
              <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
                <p className="flex items-center gap-2 text-sm font-bold text-[#111827]">
                  <MessageSquare className="h-4 w-4 text-[#D74C3B]" />
                  <span>Need help or want to collaborate?</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  Reach our team directly via{" "}
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-semibold text-[#B83A2B] underline"
                  >
                    {SITE_CONFIG.email}
                  </a>{" "}
                  or{" "}
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-semibold text-[#B83A2B] underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#111827]">
                      {lang.name} ({lang.nativeName})
                    </h3>
                    <span className="rounded-md bg-white px-2.5 py-0.5 text-xs font-bold uppercase text-[#B83A2B] border border-[#E5E7EB]">
                      {lang.code}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#4B5563]">{lang.coverage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
