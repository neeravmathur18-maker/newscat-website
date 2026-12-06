export const SITE_CONFIG = {
  brandName: "NEWS CAT",
  publisherName: "NewsCat",
  tagline: "Hyperlocal updates in 60 words",
  shortDescription:
    "Hyperlocal and national short-news app delivering crisp 60-word news summaries by State, District, and Language with clear publisher attribution.",
  siteUrl: "https://newscat.pages.dev",
  androidPackageId: "com.newscat.app",
  email: "neeravmathur18@gmail.com",
  phoneDisplay: "+91 8160664317",
  phoneHref: "tel:+918160664317",
  emailHref: "mailto:neeravmathur18@gmail.com",
  country: "India",
  legalEffectiveDate: "October 4, 2026",
  legalLastUpdated: "December 7, 2026",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Editorial Policy", href: "/editorial-policy/" },
  { label: "News Sources", href: "/news-sources/" },
  { label: "Contact Us", href: "/contact/" },
];

export const FOOTER_COLUMNS = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  standards: [
    { label: "Editorial Policy", href: "/editorial-policy/" },
    { label: "News Sources & Attribution", href: "/news-sources/" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms & Conditions", href: "/terms/" },
    { label: "Disclaimer", href: "/disclaimer/" },
    { label: "Account Deletion", href: "/delete-account/" },
  ],
} as const;

export const SUPPORTED_LANGUAGES = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    coverage: "All 28 States and 8 Union Territories across India",
    fontNote: "Clean editorial sans-serif optimized for fast scanning",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिंदी",
    coverage:
      "12 Hindi-region States & Union Territories (UP, Bihar, MP, Rajasthan, Haryana, HP, Chhattisgarh, Jharkhand, Uttarakhand, Delhi NCT, A&N Islands, DNH & DD)",
    fontNote: "Devanagari-safe Palanquin typography with generous line height",
  },
  {
    code: "gu",
    name: "Gujarati",
    nativeName: "ગુજરાતી",
    coverage: "Gujarat districts and statewide updates",
    fontNote: "Gujarati-safe Baloo Bhai 2 typography with clear matra spacing",
  },
] as const;

export const NEWS_CATEGORIES = [
  "Local news",
  "Crime & Safety",
  "Civic Issues",
  "Local Business",
  "Politics",
  "Sports",
  "Weather",
  "Events",
] as const;

export const REPORT_REASONS = [
  "Incorrect information",
  "Misleading",
  "Offensive",
  "Copyright concern",
  "Spam",
  "Other",
] as const;
