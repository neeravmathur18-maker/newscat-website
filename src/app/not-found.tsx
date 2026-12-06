import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#FDE8E5] p-3">
        <img
          src="/images/brand/news-cat-mark.png"
          alt="NEWS CAT mark"
          className="h-full w-auto object-contain"
        />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#B83A2B]">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
        This edition could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base">
        The page you requested may have moved or does not exist. Return to the
        NEWS CAT home page or contact our team directly.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#D74C3B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B83A2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/contact/"
          className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#D74C3B]/40"
        >
          <span>Contact Us</span>
        </Link>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-xs text-[#6B7280]">
        <a
          href={SITE_CONFIG.emailHref}
          className="inline-flex items-center gap-1.5 hover:text-[#111827]"
        >
          <Mail className="h-3.5 w-3.5 text-[#D74C3B]" />
          <span>{SITE_CONFIG.email}</span>
        </a>
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center gap-1.5 hover:text-[#111827]"
        >
          <Phone className="h-3.5 w-3.5 text-[#D74C3B]" />
          <span>{SITE_CONFIG.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
