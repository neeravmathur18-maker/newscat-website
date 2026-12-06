import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Source_Serif_4,
  Palanquin,
  Baloo_Bhai_2,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const palanquin = Palanquin({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600"],
  variable: "--font-hindi",
  display: "swap",
});

const balooBhai2 = Baloo_Bhai_2({
  subsets: ["gujarati", "latin"],
  weight: ["400", "600"],
  variable: "--font-gujarati",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.shortDescription,
  applicationName: SITE_CONFIG.brandName,
  keywords: [
    "NEWS CAT",
    "hyperlocal news",
    "short news India",
    "district news app",
    "60 words news",
    "Hindi local news",
    "Gujarati local news",
    "regional news summaries",
  ],
  authors: [{ name: SITE_CONFIG.publisherName }],
  creator: SITE_CONFIG.publisherName,
  publisher: SITE_CONFIG.publisherName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.shortDescription,
    images: [
      {
        url: "/images/app/feature-graphic.png",
        width: 1024,
        height: 500,
        alt: "NEWS CAT — Hyperlocal updates in 60 words",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.shortDescription,
    images: ["/images/app/feature-graphic.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${sourceSerif.variable} ${palanquin.variable} ${balooBhai2.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[#111827] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
