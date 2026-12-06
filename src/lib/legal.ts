import { SITE_CONFIG } from "./site";

export interface PolicySection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subSections?: {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
  callout?: {
    title: string;
    body: string;
    tone?: "info" | "brand" | "warning";
  };
}

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: [
      `NEWS CAT ("NEWS CAT", "we", "us", or "our") is a hyperlocal and regional short-news application published by ${SITE_CONFIG.publisherName}, designed to help readers discover news based on their manually selected language, State/Union Territory, and District.`,
      "This Privacy Policy explains what information NEWS CAT processes when you use the NEWS CAT mobile application or visit this public website, how that information is used, which infrastructure providers support the service, and the rights and choices available to you.",
      "By using NEWS CAT, you acknowledge the practices described in this Privacy Policy, subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023 (DPDP Act).",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information We Process",
    paragraphs: [
      "What data is processed depends on whether you browse as a guest, sign in with Google, interact with news cards, or contact us directly:",
    ],
    subSections: [
      {
        title: "2.1 Google Sign-In Information",
        paragraphs: [
          "If you choose to sign in using Google (via Google OAuth and Supabase Auth), we receive standard authentication profile details made available by Google:",
        ],
        bullets: [
          "Full name / display name",
          "Email address",
          "Profile image URL (where provided by Google)",
          "Authentication account identifier (UUID)",
        ],
      },
      {
        title: "2.2 Guest / Skip-Login Usage",
        paragraphs: [
          "NEWS CAT allows full feed reading without creating an account. When using guest mode, your chosen language, State/UT, District, reader font size, Light/Dark theme preference, notification toggles, and locally cached feed cards are stored on your device via standard local storage (SharedPreferences / local app cache).",
        ],
      },
      {
        title: "2.3 Language and Manual Location Preferences (No GPS)",
        paragraphs: [
          "NEWS CAT personalizes your news feed strictly using the language (English, Hindi, or Gujarati), State/UT, and District that you manually select.",
        ],
      },
      {
        title: "2.4 User Interactions, Bookmarks, Polls & Comments",
        bullets: [
          "Saved Articles (Bookmarks): Stored so you can revisit saved news cards.",
          "Comments: When you submit a comment, we process the comment text, display name, account or guest identifier, associated article ID, and timestamp. Comments are publicly visible to other users and subject to moderation.",
          "Community Polls & Content Reports: Poll selections are processed to display aggregate poll totals, and content concern reports (reason category and optional details) are sent to our editorial/moderation team.",
        ],
      },
      {
        title: "2.5 Push Notifications (FCM)",
        paragraphs: [
          "If you enable push notifications, NEWS CAT processes a Firebase Cloud Messaging (FCM) device registration token along with your selected notification category preferences (news alerts, video alerts, general alerts) to route relevant alerts to your device.",
        ],
      },
      {
        title: "2.6 App Analytics, Diagnostics & Advertising",
        bullets: [
          "First-party operational analytics: The mobile app records usage events (such as feed impressions, onboarding selections, article opens, bookmarks, and poll votes) tied to a locally generated session ID, anonymous installation ID, and—if signed in—your account ID, along with platform, OS, app version, and selected language/location context.",
          "Advertising (Google AdMob): Where advertisements are enabled in the mobile app, Google AdMob may process your Google Advertising ID (GAID), ad interaction metrics, and device/network technical signals in accordance with Google's advertising policies and your Android device ad settings.",
          "Static Website: This public informational website is hosted as static pages on Cloudflare Pages and does not include user accounts, login forms, or advertising trackers. Standard web server/edge network logs (such as IP address and request metadata) may be processed transiently by Cloudflare for HTTPS delivery, caching, and security.",
        ],
      },
    ],
    callout: {
      title: "No GPS or Background Location Tracking",
      body: "NEWS CAT does NOT request GPS permissions and does NOT use continuous location tracking, background location tracking, geofencing, or IP-based geolocation to determine your news location. Feed location is controlled exclusively by your manual State/UT and District selection.",
      tone: "brand",
    },
  },
  {
    id: "how-we-use",
    title: "3. How Information Is Used",
    bullets: [
      "Operate and deliver the NEWS CAT short-news feed and in-app article reader",
      "Authenticate Google Sign-In sessions and maintain guest preferences",
      "Filter and prioritize news by manually selected language, State/UT, and District",
      "Store bookmarks, process public comments, and compute aggregate poll counts",
      "Review user-submitted content accuracy or copyright concern reports",
      "Deliver opt-in breaking news and regional push notifications via FCM",
      "Display and measure advertisements via Google AdMob",
      "Monitor reliability, prevent spam or abuse, and maintain backend security",
    ],
  },
  {
    id: "service-providers",
    title: "4. Third-Party Service Providers",
    paragraphs: [
      "NEWS CAT relies on established third-party infrastructure providers to run parts of the application and website:",
    ],
    bullets: [
      "Supabase — Cloud PostgreSQL database, Row Level Security (RLS), user authentication, and backend APIs",
      "Google / Firebase — Google Sign-In OAuth authentication and Firebase Cloud Messaging (FCM) push notifications",
      "Google AdMob — Mobile advertisement delivery and measurement where enabled",
      "Cloudflare Pages — Static web hosting, TLS/HTTPS delivery, and edge security for this public website",
    ],
  },
  {
    id: "no-sale",
    title: "5. We Do Not Sell Personal Data",
    paragraphs: [
      "NEWS CAT does not sell, rent, or trade your personal information to third parties as a standalone commercial product. Information is shared only with operational infrastructure providers listed above or where required by applicable law.",
    ],
  },
  {
    id: "retention-security",
    title: "6. Data Retention & Security",
    paragraphs: [
      "Account profile data for registered users is retained while the account remains active until a verified deletion request is processed. Guest preferences and cached news cards stored on your device can be erased anytime by clearing app storage or uninstalling the app. In the NEWS CAT feed architecture, published news items follow a 48-hour feed eligibility window.",
      "Network communications between the app, backend services, and this website use HTTPS/TLS encryption in transit, and Supabase database tables enforce Row Level Security (RLS) policies. No electronic storage or transmission system can be guaranteed 100% immune from risk.",
      "Note on Server Logs: Technical logs and diagnostic records are maintained for operational troubleshooting and security; there is currently no automated 90-day purge schedule, and records are cleared periodically during system maintenance.",
    ],
  },
  {
    id: "rights-deletion",
    title: "7. Your Rights & Account Deletion",
    paragraphs: [
      "Subject to applicable Indian law (including the DPDP Act, 2023), you may request access to, correction of, or deletion of your personal data, opt out of push notifications in app or device settings, or reset/opt out of personalized ads via Android Settings (Settings > Google > Ads).",
      "Because the NEWS CAT mobile app does not currently include an automated self-serve account deletion button, registered users can request full account and personal data deletion via email or our dedicated Account Deletion page.",
    ],
  },
  {
    id: "children-international",
    title: "8. Children's Privacy & International Processing",
    paragraphs: [
      "NEWS CAT is a general-audience news platform and is not directed to children under 13 (or the applicable age of digital consent under local law). We do not knowingly collect personal information from children without appropriate consent.",
      "Cloud service providers such as Supabase, Google/Firebase, and Cloudflare may process or store data on servers outside India, subject to applicable law and provider safeguards.",
    ],
  },
  {
    id: "grievance-contact",
    title: "9. Privacy Contact & Grievance Officer",
    paragraphs: [
      `For privacy inquiries, data access or deletion requests, or grievances under the DPDP Act / IT Rules, please contact ${SITE_CONFIG.publisherName}:`,
    ],
    bullets: [
      `Publisher / Brand: ${SITE_CONFIG.publisherName} (${SITE_CONFIG.brandName})`,
      `Email: ${SITE_CONFIG.email}`,
      `Phone: ${SITE_CONFIG.phoneDisplay}`,
      `Country: ${SITE_CONFIG.country}`,
    ],
  },
];

export const TERMS_SECTIONS: PolicySection[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      `These Terms & Conditions ("Terms") govern your access to and use of the NEWS CAT mobile application (${SITE_CONFIG.androidPackageId}) and the official NEWS CAT public website.`,
      "By accessing or using NEWS CAT, you agree to be bound by these Terms and our Privacy Policy. If you do not agree, please discontinue use of the application and website.",
    ],
  },
  {
    id: "service-scope",
    title: "2. About the NEWS CAT Service",
    paragraphs: [
      "NEWS CAT is a hyperlocal and regional short-news application that allows users to browse short news summaries (typically ~60 words), choose a preferred language (English, Hindi, or Gujarati), manually select a State/UT and District, save bookmarks, vote in community polls, post comments, receive optional push notifications, and tap through to original publisher articles.",
    ],
  },
  {
    id: "accounts-guest",
    title: "3. Accounts, Google Sign-In & Guest Access",
    paragraphs: [
      "You may use NEWS CAT as a guest or sign in with Google. If you sign in with an account, you are responsible for activity conducted through it and must not impersonate others or attempt to bypass authentication or Row Level Security controls.",
      "Guest preferences and locally cached items are tied to your device installation and may not automatically transfer across devices or after clearing app data.",
    ],
  },
  {
    id: "content-ai-sources",
    title: "4. News Summaries, AI-Assisted Workflows & Third-Party Sources",
    paragraphs: [
      "NEWS CAT curates and summarizes news sourced from third-party publishers, RSS feeds, and public sources. NEWS CAT may use automated and AI-assisted systems for news discovery, extraction, summarization, categorization, and geographic tagging, alongside editorial/administrative review workflows.",
      "Automated or AI-assisted summaries may occasionally contain omissions, delays, or inaccuracies. NEWS CAT provides attribution and links to the original publisher on each card so readers can inspect the source reporting directly.",
    ],
  },
  {
    id: "user-conduct",
    title: "5. User Comments & Acceptable Use",
    paragraphs: [
      "Users submitting comments remain responsible for their statements. You must not submit content that is unlawful, defamatory, threatening, hateful, harassing, misleading, spam, infringing on third-party intellectual property, or harmful to platform security.",
      "NEWS CAT reserves the right to review, hide, moderate, or remove comments and restrict accounts that violate these Terms or applicable law. By submitting a comment, you grant NEWS CAT a non-exclusive, worldwide, royalty-free license to host, display, moderate, and process that comment to operate the service.",
      "You must not scrape, reverse engineer, probe, disrupt infrastructure, abuse notification/reporting mechanisms, or systematically extract content from NEWS CAT.",
    ],
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual Property & Third-Party Rights",
    paragraphs: [
      "The NEWS CAT name, stretching-cat mark, wordmarks, user interface, software, and original editorial/website materials belong to NewsCat and are protected by applicable intellectual property laws.",
      "Third-party headlines, photographs, trademarks, publisher names, and full articles accessed via external links belong to their respective publishers and rights holders. Displaying attribution or linking to an article does not imply endorsement or a formal partnership unless explicitly stated.",
    ],
  },
  {
    id: "ads-availability",
    title: "7. Advertising, Notifications & Service Availability",
    paragraphs: [
      "The NEWS CAT mobile app may display third-party advertisements (such as via Google AdMob). NEWS CAT is not responsible for the claims, products, or services of third-party advertisers.",
      "NEWS CAT is provided on an 'as available' and 'as is' basis. We may update, modify, suspend, or restrict features for maintenance, security, or operational reasons without guaranteeing uninterrupted availability.",
    ],
  },
  {
    id: "liability-governing-law",
    title: "8. Disclaimers, Limitation of Liability & Governing Law",
    paragraphs: [
      "NEWS CAT is provided for general informational purposes only and does not constitute legal, financial, medical, investment, or emergency advice. To the maximum extent permitted by applicable law, NewsCat is not liable for indirect, incidental, special, or consequential losses arising from use of the app, website, or third-party publisher links.",
      "These Terms are governed by the laws of India. If any provision is held unenforceable, the remaining provisions continue in effect.",
    ],
  },
  {
    id: "terms-contact",
    title: "9. Contact & Grievances",
    bullets: [
      `Publisher: ${SITE_CONFIG.publisherName}`,
      `Email: ${SITE_CONFIG.email}`,
      `Phone: ${SITE_CONFIG.phoneDisplay}`,
    ],
  },
];

export const DISCLAIMER_SECTIONS: PolicySection[] = [
  {
    id: "general-info",
    title: "1. General Informational Purpose",
    paragraphs: [
      "All news summaries, category tags, regional updates, and informational pages published on NEWS CAT and this website are provided strictly for general informational and news-discovery purposes. Nothing presented by NEWS CAT should be treated as professional legal, financial, medical, tax, investment, or official civic advice.",
    ],
  },
  {
    id: "no-original-journalism",
    title: "2. Short-News Aggregation & Summarization",
    paragraphs: [
      "NEWS CAT is a hyperlocal short-news aggregator and summarization platform, not an original wire agency or on-ground investigative newsroom. We condense publicly available news reports into accessible ~60-word summaries while crediting the originating publication and providing direct access to the original article URL.",
    ],
  },
  {
    id: "ai-processing-notice",
    title: "3. Automated & AI-Assisted Processing Notice",
    paragraphs: [
      "Portions of NEWS CAT's content pipeline use automated and AI-assisted workflows to discover, categorize, tag by State/District, and summarize reports. While editorial/admin review mechanisms and user reporting tools are in place, automated summaries can inadvertently introduce errors, outdated details, or context omissions. Always consult the linked original publisher article before making important decisions.",
    ],
  },
  {
    id: "third-party-links",
    title: "4. External Publisher Links & No Implied Partnership",
    paragraphs: [
      "Using the 'Tap to read full news' control inside NEWS CAT opens the originating publisher's external web page inside an in-app browser or external browser. NEWS CAT does not control external publisher websites, does not warrant their availability, accuracy, or privacy practices, and does not claim formal partnerships or endorsements with third-party news outlets unless explicitly documented.",
    ],
  },
  {
    id: "user-comments-ads",
    title: "5. User Comments & Third-Party Advertisements",
    paragraphs: [
      "Comments posted by readers reflect the views of their individual authors, not the editorial stance of NEWS CAT. Similarly, advertisements served in the mobile application (such as via Google AdMob) are supplied by third-party networks and do not constitute an endorsement by NEWS CAT.",
    ],
  },
  {
    id: "corrections-takedown",
    title: "6. Reporting Errors, Corrections & Copyright Concerns",
    paragraphs: [
      "If you notice factual inaccuracies, outdated information, attribution errors, or copyright concerns in any NEWS CAT summary, please flag the article directly inside the app ('•••' > 'Report Content Concern') or contact our team immediately:",
    ],
    bullets: [
      `Email: ${SITE_CONFIG.email}`,
      `Phone: ${SITE_CONFIG.phoneDisplay}`,
    ],
  },
];
