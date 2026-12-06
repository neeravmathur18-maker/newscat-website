import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  currentPage: string;
  meta?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  currentPage,
  meta,
}: PageHeroProps) {
  return (
    <section className="border-b border-[#E5E7EB] bg-[#080B10] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF]"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#6B7280]" />
          <span className="text-[#E5E7EB]">{currentPage}</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#D74C3B]/40 bg-[#D74C3B]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F9A89F]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D74C3B]" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
          {description}
        </p>

        {meta && (
          <p className="mt-5 text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
