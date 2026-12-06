import Link from "next/link";
import {
  MapPin,
  Clock,
  Languages,
  ExternalLink,
  ShieldCheck,
  Flag,
  CheckCircle2,
  Mail,
  Phone,
  ArrowRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { FeedPreviewInteractive } from "@/components/FeedPreviewInteractive";
import {
  NEWS_CATEGORIES,
  SITE_CONFIG,
  SUPPORTED_LANGUAGES,
} from "@/lib/site";

const CORE_PILLARS = [
  {
    icon: MapPin,
    title: "State & District Personalization",
    description:
      "Select your preferred State/UT and District manually during onboarding or anytime in Settings. NEWS CAT does not require GPS or background location tracking.",
  },
  {
    icon: Clock,
    title: "60-Word Summaries, 48-Hour Freshness",
    description:
      "Each news card distills the essential facts into a quick, readable ~60-word brief, keeping your feed focused on updates published within the last 48 hours.",
  },
  {
    icon: Languages,
    title: "Three Regional Reading Languages",
    description:
      "Read seamlessly in English, हिंदी (Hindi), or ગુજરાતી (Gujarati) with script-specific typography (Palanquin & Baloo Bhai 2) and adjustable reader font sizes.",
  },
  {
    icon: ExternalLink,
    title: "Direct Publisher Attribution & Links",
    description:
      "Every card credits the originating publication and includes a 'Tap to read full news' button opening the original article URL in our in-app reader.",
  },
];

const APP_EXPERIENCE_CARDS = [
  {
    title: "Vertical Swipe Card Deck",
    caption: "Clean, clutter-free news cards with category chips and instant bookmark/share actions.",
    image: "/images/app/screen-feed.png",
    alt: "NEWS CAT vertical short-news feed screen",
  },
  {
    title: "District-Level Filtering",
    caption: "Switch States and Districts manually in seconds—zero GPS permissions needed.",
    image: "/images/app/screen-location.png",
    alt: "NEWS CAT district selection sheet",
  },
  {
    title: "Saved Bookmarks",
    caption: "Keep important civic notices and local updates organized for quick reference.",
    image: "/images/app/screen-saved.png",
    alt: "NEWS CAT saved bookmarks screen",
  },
  {
    title: "Guest or Google Sign-In",
    caption: "Start reading immediately as a guest, or sign in with Google to sync preferences and controls.",
    image: "/images/app/screen-settings.png",
    alt: "NEWS CAT settings and reader preferences screen",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#080B10] text-white">
        {/* Subtle editorial radial accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D74C3B]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-[#D74C3B]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="animate-fade-up lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#262B36] bg-[#141822] px-3.5 py-1.5 text-xs font-semibold text-[#E5E7EB]">
                <img
                  src="/images/brand/news-cat-mark.png"
                  alt=""
                  className="h-4 w-auto"
                />
                <span>Official Public Portal</span>
                <span className="text-[#6B7280]">•</span>
                <span className="text-[#F9A89F]">Android App (com.newscat.app)</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Local &amp; national news,{" "}
                <span className="text-[#D74C3B]">distilled in 60 words.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
                <strong className="font-semibold text-white">NEWS CAT</strong> is
                a mobile-first hyperlocal short-news application helping readers
                stay informed across their selected State, District, and
                language—with clear attribution and direct links to original
                publishers.
              </p>

              {/* Highlight Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Hyperlocal updates in 60 words",
                  "No GPS tracking",
                  "Guest mode supported",
                  "English · हिंदी · ગુજરાતી",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#262B36] bg-[#141822] px-3 py-1.5 text-xs font-medium text-[#D1D5DB]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/news-sources/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#D74C3B]/20 transition-all hover:bg-[#B83A2B]"
                >
                  <span>Source Transparency</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#262B36] bg-[#141822] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#4B5563] hover:bg-[#1E2430]"
                >
                  <span>About NEWS CAT</span>
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[#D1D5DB] transition-colors hover:text-white"
                >
                  <span>Contact Desk &rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Preview */}
            <div className="animate-fade-up-delay-1 lg:col-span-6">
              <FeedPreviewInteractive />
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
              Designed for Clarity &amp; Speed
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Built around how local readers actually follow the news
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              NEWS CAT focuses on concise summaries, regional relevance, and
              respect for user privacy—without clutter or invasive location
              permissions.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D74C3B]/40 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LANGUAGES & CATEGORIES */}
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
                Languages &amp; Coverage
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827]">
                Regional coverage tailored to your script and district
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                During onboarding, you choose your reading language first, then
                pair it with a supported State/Union Territory and District.
                English mode spans all 28 States and 8 Union Territories, while
                Hindi and Gujarati modes focus on their respective regional
                states.
              </p>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Feed Categories
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {NEWS_CATEGORIES.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#111827]"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-[#FDE8E5] px-2.5 py-1 text-xs font-extrabold uppercase text-[#B83A2B]">
                        {lang.code}
                      </span>
                      <h3 className="text-lg font-bold text-[#111827]">
                        {lang.name}{" "}
                        <span
                          className={`ml-1 text-[#4B5563] font-semibold ${
                            lang.code === "hi"
                              ? "font-hindi"
                              : lang.code === "gu"
                                ? "font-gujarati"
                                : ""
                          }`}
                        >
                          ({lang.nativeName})
                        </span>
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    <strong className="font-semibold text-[#111827]">
                      Coverage:
                    </strong>{" "}
                    {lang.coverage}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#6B7280]">
                    {lang.fontNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE-FIRST EXPERIENCE GALLERY */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
                Inside the Mobile Application
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827]">
                A focused, mobile-first reading experience
              </h2>
            </div>
            <Link
              href="/about/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B83A2B] hover:underline"
            >
              <span>Explore full product details</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APP_EXPERIENCE_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB]"
              >
                <div className="flex items-center justify-center bg-[#080B10] p-4">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="h-72 w-auto rounded-xl border border-[#262B36] object-contain shadow-lg"
                  />
                </div>
                <div className="flex-1 p-5">
                  <h3 className="text-base font-bold text-[#111827]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {card.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPARENCY & EDITORIAL ACCOUNTABILITY */}
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDE8E5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Editorial &amp; Source Transparency</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827]">
                Honest summarization with clear publisher credit
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                NEWS CAT is a short-news curation and summarization platform—not
                an original reporting agency. We believe readers should always
                know where a story originated and how summaries are produced.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D74C3B]" />
                  <span>
                    <strong className="text-[#111827]">Visible attribution:</strong>{" "}
                    Every summary card displays the originating publication name
                    (and author byline where provided).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D74C3B]" />
                  <span>
                    <strong className="text-[#111827]">Original article access:</strong>{" "}
                    &ldquo;Tap to read full news&rdquo; links straight to the
                    publisher&apos;s webpage in our in-app reader.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D74C3B]" />
                  <span>
                    <strong className="text-[#111827]">AI-assisted workflow disclosure:</strong>{" "}
                    We transparently disclose automated and AI-assisted
                    summarization alongside review workflows and reader
                    reporting.
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/editorial-policy/"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-bold text-[#111827] transition-colors hover:border-[#D74C3B]/50"
                >
                  <BookOpen className="h-4 w-4 text-[#D74C3B]" />
                  <span>Read Editorial Policy</span>
                </Link>
                <Link
                  href="/news-sources/"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-bold text-[#111827] transition-colors hover:border-[#D74C3B]/50"
                >
                  <Flag className="h-4 w-4 text-[#D74C3B]" />
                  <span>Sources &amp; Reporting</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDE8E5] text-[#B83A2B]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111827]">
                      Direct Support &amp; Corrections
                    </h3>
                    <p className="text-xs text-[#6B7280]">
                      No opaque forms—reach us directly
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  Spot an inaccuracy, attribution concern, or privacy question?
                  Use the in-app <strong>Report Content Concern</strong>{" "}
                  dialog or contact our team directly by email or phone.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#D74C3B]/50 hover:bg-[#FDE8E5]/40"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Mail className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                      <span className="truncate">{SITE_CONFIG.email}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280]" />
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#D74C3B]/50 hover:bg-[#FDE8E5]/40"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#D74C3B]" />
                      <span>{SITE_CONFIG.phoneDisplay}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280]" />
                  </a>
                </div>

                <div className="mt-5 border-t border-[#F3F4F6] pt-4 text-xs text-[#6B7280]">
                  <Link
                    href="/privacy-policy/"
                    className="font-semibold text-[#374151] hover:text-[#B83A2B]"
                  >
                    Privacy Policy
                  </Link>{" "}
                  &bull;{" "}
                  <Link
                    href="/terms/"
                    className="font-semibold text-[#374151] hover:text-[#B83A2B]"
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  &bull;{" "}
                  <Link
                    href="/disclaimer/"
                    className="font-semibold text-[#374151] hover:text-[#B83A2B]"
                  >
                    Disclaimer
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
