"use client";

import { useState } from "react";
import {
  Bookmark,
  Share2,
  MoreHorizontal,
  ChevronRight,
  MapPin,
  Smartphone,
  Layers,
} from "lucide-react";

type LanguageKey = "en" | "hi" | "gu";

interface SampleCard {
  langLabel: string;
  nativeName: string;
  regionBadge: string;
  category: string;
  headline: string;
  summary: string;
  timestamp: string;
  source: string;
  author: string;
  fontClass: string;
}

const SAMPLE_CARDS: Record<LanguageKey, SampleCard> = {
  en: {
    langLabel: "English",
    nativeName: "English",
    regionBadge: "Maharashtra • Mumbai City",
    category: "Civic Issues",
    headline: "Stormwater drainage upgrade planned for low-lying civic wards",
    summary:
      "Municipal engineers outlined a phased stormwater pumping and pipe-widening plan ahead of the next monsoon season. Works will prioritize waterlogging-prone junctions and arterial roads, with real-time pumping telemetry scheduled for ward offices once upgrades are commissioned.",
    timestamp: "Illustrative Card Format • ~44 words",
    source: "Original Publisher Name",
    author: "Reporter Byline",
    fontClass: "",
  },
  hi: {
    langLabel: "Hindi",
    nativeName: "हिंदी",
    regionBadge: "राजस्थान • जयपुर",
    category: "Local news",
    headline: "शहरी पेयजल आपूर्ति को मजबूत करने के लिए नई पाइपलाइन योजना",
    summary:
      "स्थानीय जलदाय विभाग ने शहर के बाहरी वार्डों में नियमित पेयजल दबाव सुधारने हेतु नई वितरण लाइन जोड़ने का कार्य शुरू किया है। परियोजना के पूरा होने पर गर्मी के मौसम में टैंकर निर्भरता कम होने और समयबद्ध जलापूर्ति मिलने की उम्मीद है।",
    timestamp: "उदाहरण कार्ड प्रारूप • हिंदी (Palanquin)",
    source: "मूल प्रकाशक का नाम",
    author: "रिपोर्टर बाइलाइन",
    fontClass: "font-hindi",
  },
  gu: {
    langLabel: "Gujarati",
    nativeName: "ગુજરાતી",
    regionBadge: "ગુજરાત • અમદાવાદ",
    category: "Local Business",
    headline: "સ્થાનિક વેપારી બજારો માટે ડિજિટલ ટ્રાફિક અને પાર્કિંગ વ્યવસ્થા",
    summary:
      "શહેરના મુખ્ય બજાર વિસ્તારોમાં ભીડ ઘટાડવા માટે મ્યુનિસિપલ તંત્ર દ્વારા સ્માર્ટ પાર્કિંગ અને નિર્ધારિત લોડિંગ ઝોન શરૂ કરવામાં આવ્યા છે. આ વ્યવસ્થાથી ખરીદદારો અને સ્થાનિક દુકાનદારો બંને માટે અવરજવર વધુ સરળ બનશે.",
    timestamp: "નમૂના કાર્ડ ફોર્મેટ • ગુજરાતી (Baloo Bhai 2)",
    source: "મૂળ પ્રકાશકનું નામ",
    author: "અહેવાલ લેખક",
    fontClass: "font-gujarati",
  },
};

const APP_SCREENS = [
  {
    id: "feed",
    label: "60-Word Feed",
    src: "/images/app/screen-feed.png",
    caption: "Vertical card deck with category filters and source attribution",
  },
  {
    id: "location",
    label: "District Picker",
    src: "/images/app/screen-location.png",
    caption: "Manual State/UT and District selection — no GPS required",
  },
  {
    id: "saved",
    label: "Saved Bookmarks",
    src: "/images/app/screen-saved.png",
    caption: "Bookmark important local updates for quick offline access",
  },
  {
    id: "settings",
    label: "Reader Settings",
    src: "/images/app/screen-settings.png",
    caption: "Guest or Google Sign-In, font size, dark mode & alerts",
  },
];

export function FeedPreviewInteractive() {
  const [viewMode, setViewMode] = useState<"card" | "screens">("card");
  const [activeLang, setActiveLang] = useState<LanguageKey>("en");
  const [activeScreen, setActiveScreen] = useState(0);

  const card = SAMPLE_CARDS[activeLang];

  return (
    <div className="rounded-3xl border border-[#262B36] bg-[#141822]/90 p-5 shadow-2xl sm:p-7">
      {/* Top Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262B36] pb-4">
        <div className="inline-flex shrink-0 rounded-xl bg-[#080B10] p-1 border border-[#262B36]">
          <button
            type="button"
            onClick={() => setViewMode("card")}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
              viewMode === "card"
                ? "bg-[#D74C3B] text-white"
                : "text-[#9CA3AF] hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span>Card Format</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("screens")}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
              viewMode === "screens"
                ? "bg-[#D74C3B] text-white"
                : "text-[#9CA3AF] hover:text-white"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5 shrink-0" />
            <span>Screenshots</span>
          </button>
        </div>

        {viewMode === "card" ? (
          <div className="flex items-center gap-1.5" role="group" aria-label="Preview language">
            {(["en", "hi", "gu"] as LanguageKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveLang(key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  activeLang === key
                    ? "bg-white text-[#111827]"
                    : "bg-[#1E2430] text-[#D1D5DB] hover:bg-[#262B36]"
                }`}
              >
                {SAMPLE_CARDS[key].nativeName}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[11px] font-medium text-[#9CA3AF]">
            Android Mobile UI
          </span>
        )}
      </div>

      {viewMode === "card" ? (
        <div className="mt-5">
          {/* Mockup Phone Card mirroring Flutter NewsCard */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-[#111827] shadow-lg">
            {/* Top Category + Region Strip */}
            <div className="flex items-center justify-between gap-2 border-b border-[#F3F4F6] bg-[#F9FAFB] px-4 py-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D74C3B] px-2.5 py-0.5 text-[11px] font-bold text-white">
                {card.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4B5563]">
                <MapPin className="h-3 w-3 text-[#D74C3B]" />
                {card.regionBadge}
              </span>
            </div>

            {/* Visual Header Banner */}
            <div className="relative h-36 w-full overflow-hidden bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#2B1715]">
              <img
                src="/images/app/feature-graphic.png"
                alt="NEWS CAT editorial showcase backdrop"
                className="h-full w-full object-cover opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-2.5 left-3.5 flex items-center gap-2 rounded-md bg-white/95 px-2 py-1 shadow-sm">
                <img
                  src="/images/brand/news-cat-card-logo.png"
                  alt="NEWS CAT card badge"
                  className="h-3.5 w-auto"
                />
              </div>
              <span className="absolute right-3 top-3 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                Illustrative Layout
              </span>
            </div>

            {/* Headline & 60-Word Body */}
            <div className={`p-4 sm:p-5 ${card.fontClass}`}>
              <h3 className="text-lg font-bold leading-snug text-[#111827]">
                {card.headline}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                {card.summary}
              </p>
              <p className="mt-3 text-[11px] font-medium text-[#6B7280]">
                {card.timestamp}
              </p>
            </div>

            {/* Bottom Action Bar matching Flutter _buildBottomActionBar */}
            <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-3 sm:px-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-2.5 py-1.5 text-[10.5px] font-semibold text-[#111827] sm:px-3 sm:text-[11px]">
                  <span>Tap to read full news</span>
                  <ChevronRight className="h-3 w-3 shrink-0 text-[#4B5563]" />
                </span>

                <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] sm:h-8 sm:w-8"
                    title="Save Bookmark"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </span>
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] sm:h-8 sm:w-8"
                    title="Share Card"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </span>
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] sm:h-8 sm:w-8"
                    title="More actions & Report Concern"
                  >
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
              <p className="mt-2 text-[11px] font-semibold text-[#4B5563]">
                {card.source} &bull; {card.author}
              </p>
            </div>
          </div>

          <p className="mt-3 text-center text-[11px] text-[#9CA3AF]">
            Sample UI preview showing NEWS CAT&apos;s 60-word summary layout and
            mandatory source attribution strip.
          </p>
        </div>
      ) : (
        <div className="mt-5">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {APP_SCREENS.map((screen, idx) => (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveScreen(idx)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeScreen === idx
                    ? "bg-[#D74C3B] text-white"
                    : "bg-[#1E2430] text-[#D1D5DB] hover:bg-[#262B36]"
                }`}
              >
                {screen.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-[#262B36] bg-[#080B10] p-4">
            <img
              src={APP_SCREENS[activeScreen].src}
              alt={APP_SCREENS[activeScreen].caption}
              className="max-h-[420px] w-auto rounded-2xl border border-[#262B36] shadow-2xl"
            />
            <p className="mt-3 text-center text-xs text-[#D1D5DB]">
              {APP_SCREENS[activeScreen].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
