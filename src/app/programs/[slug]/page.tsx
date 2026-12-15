import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  SPECIALIZED_PROGRAMS,
  getSpecializedProgramBySlug,
  SpecializedLabelVariant,
} from "@/data/specializedPrograms";
import { FAQAccordion } from "@/components/FAQAccordion";
import { DisclaimerBlock } from "@/components/DisclaimerBlock";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Clock,
  Layers,
} from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

function getLabelStyle(variant: SpecializedLabelVariant): string {
  switch (variant) {
    case "best-seller":
      return "bg-[#4B0C1B] text-[#F8F2E8] border-[#4B0C1B]";
    case "bundle-save":
      return "bg-[#8A1F42] text-[#F8F2E8] border-[#8A1F42]";
    case "free-gift":
      return "bg-[#CDAE68] text-[#251C1E] border-[#B8974E]";
  }
}

export async function generateStaticParams() {
  return SPECIALIZED_PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = getSpecializedProgramBySlug(params.slug);
  if (!program) return {};

  const isPortraitCover = program.image.endsWith(".jpg");

  return {
    title: program.title,
    description: program.tagline,
    openGraph: {
      title: `${program.title} | KINSHIP`,
      description: program.tagline,
      images: [
        {
          url: program.image,
          width: isPortraitCover ? 768 : 475,
          height: isPortraitCover ? 1024 : 377,
          alt: program.altText,
        },
      ],
    },
  };
}

export default function SpecializedProgramPage({ params }: Props) {
  const program = getSpecializedProgramBySlug(params.slug);

  if (!program) {
    notFound();
  }

  const otherPrograms = SPECIALIZED_PROGRAMS.filter(
    (item) => item.slug !== program.slug
  );
  const hasCheckoutUrl = Boolean(program.checkoutUrl?.trim());

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 border-b border-[#EADFD2] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-dots-faint pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-xs sm:text-sm text-[#6E6466]">
              <li>
                <Link href="/" className="hover:text-[#4B0C1B] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/#specialized-programs"
                  className="hover:text-[#4B0C1B] transition-colors"
                >
                  Specialized Programs
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#4B0C1B] font-medium truncate max-w-[200px] sm:max-w-none">
                {program.title}
              </li>
            </ol>
          </nav>

          {/* Two-Column Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 flex flex-col">
              {/* Eyebrow & Labels */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider bg-[#F0E0E3] text-[#4B0C1B] border border-[#8A1F42]/15 uppercase">
                  SPECIALIZED PROGRAM &middot; AGE {program.ageRange}
                </span>
                {program.labels.map((label) => (
                  <span
                    key={label.text}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${getLabelStyle(
                      label.variant
                    )}`}
                  >
                    {label.text}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#251C1E] leading-[1.15] tracking-tight">
                {program.title}
              </h1>

              {/* Star Rating */}
              <div
                className="mt-4 flex items-center gap-2"
                aria-label={`${program.rating} out of 5 stars, ${program.reviewsCount} reviews`}
              >
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#E5A93B] text-[#E5A93B]"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-[#6E6466]">
                  5.0 ({program.reviewsCount} parent reviews)
                </span>
              </div>

              {/* Tagline */}
              <p className="mt-4 text-lg sm:text-xl text-[#8A1F42] font-medium leading-relaxed">
                {program.tagline}
              </p>

              {/* Overview */}
              <p className="mt-4 text-base text-[#6E6466] leading-relaxed max-w-2xl">
                {program.overview}
              </p>

              {/* Price & Checkout Status / Action */}
              <div className="mt-8 pt-6 border-t border-[#EADFD2] flex flex-col sm:flex-row sm:items-center gap-5">
                <div>
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0C1B]">
                    {program.price}
                  </div>
                  <p className="text-[11px] text-[#6E6466] mt-0.5">
                    Age {program.ageRange} &middot; Self-paced access
                  </p>
                </div>

                <div className="flex-1 sm:max-w-sm">
                  {hasCheckoutUrl ? (
                    <a
                      href={program.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] shadow-md hover:shadow-lg active:scale-[0.98] focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
                    >
                      <span>GET INSTANT ACCESS — {program.price}</span>
                      <ExternalLink className="w-4 h-4 opacity-80" />
                    </a>
                  ) : (
                    <div className="rounded-2xl bg-[#FCF9F3] border border-[#EADFD2] px-5 py-3.5 text-left">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8A1F42]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Direct Checkout Pending</span>
                      </div>
                      <p className="text-xs text-[#6E6466] mt-1 leading-relaxed">
                        Online checkout for this program is not linked yet. Enrollment links can be configured cleanly in product settings.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Trust Points */}
              <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#6E6466]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>Evidence-led parenting guidance</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>Designed for real family routines</span>
                </div>
              </div>
            </div>

            {/* Right Column: Artwork */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md bg-white rounded-2xl p-4 sm:p-5 border border-[#EADFD2] shadow-card">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EADFD2]/60 text-xs font-mono text-[#8A1F42]">
                  <span>PROGRAM ARTWORK</span>
                  <span>AGE {program.ageRange.toUpperCase()}</span>
                </div>

                <div
                  className={`relative w-full rounded-xl overflow-hidden bg-[#FCF9F3] ${
                    program.image.endsWith(".jpg") ? "aspect-[3/4]" : "aspect-[5/4]"
                  }`}
                >
                  <Image
                    src={program.image}
                    alt={program.altText}
                    fill
                    sizes="(max-width: 1024px) 90vw, 450px"
                    quality={100}
                    className="object-contain"
                    priority
                  />
                </div>

                <div className="mt-4 text-center">
                  <p className="font-serif text-sm font-semibold text-[#251C1E]">
                    {program.title}
                  </p>
                  <p className="text-[11px] text-[#6E6466] uppercase tracking-wider mt-0.5">
                    {program.price} &middot; {program.reviewsCount} Reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Components Section (when applicable) */}
      {program.includedItems && program.includedItems.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#FCF9F3] border-b border-[#EADFD2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42] mb-2">
                <Layers className="w-4 h-4 text-[#8A1F42]" />
                <span>INCLUDED IN THIS DEAL</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#251C1E]">
                {program.includedLabel || "Included Components"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {program.includedItems.map((item, idx) => (
                <div
                  key={item}
                  className="bg-white p-5 rounded-xl border border-[#EADFD2] shadow-subtle flex items-center gap-3.5"
                >
                  <span className="w-7 h-7 rounded-full bg-[#F0E0E3] text-[#4B0C1B] font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-serif text-base font-bold text-[#251C1E]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Program Highlights & Who It Is For */}
      <section className="py-16 lg:py-20 bg-[#F8F2E8] border-b border-[#EADFD2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-white p-8 rounded-2xl border border-[#EADFD2] shadow-subtle">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42] mb-3">
                <Sparkles className="w-4 h-4 text-[#CDAE68]" />
                <span>Program Focus</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#251C1E] mb-6">
                What you will learn.
              </h2>
              <ul className="space-y-3.5">
                {program.keyHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#8A1F42] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#251C1E] leading-relaxed">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#EADFD2] shadow-subtle">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42] mb-3">
                <Users className="w-4 h-4 text-[#8A1F42]" />
                <span>Suitability</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#251C1E] mb-6">
                Who this program is for.
              </h2>
              <ul className="space-y-4">
                {program.whoItIsFor.map((target, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#CDAE68] flex-shrink-0 mt-2" />
                    <span className="text-sm text-[#251C1E] leading-relaxed">
                      {target}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 lg:py-20 bg-[#FCF9F3] border-b border-[#EADFD2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
              COMMON QUESTIONS
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#251C1E]">
              Program FAQs
            </h2>
          </div>
          <FAQAccordion items={program.faqs} />
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-14 bg-[#F8F2E8] border-b border-[#EADFD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <DisclaimerBlock />
        </div>
      </section>

      {/* Explore Other Specialized Programs */}
      <section className="py-16 bg-[#FCF9F3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
                MORE SPECIALIZED PROGRAMS
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#251C1E]">
                Explore other sleep &amp; toddler options
              </h2>
            </div>
            <Link
              href="/#specialized-programs"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4B0C1B] hover:text-[#8A1F42]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Specialized Programs</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPrograms.map((item) => (
              <Link
                key={item.slug}
                href={`/programs/${item.slug}`}
                className="group bg-white p-5 rounded-xl border border-[#EADFD2] hover:border-[#8A1F42]/35 transition-all flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8A1F42]">
                    Age {item.ageRange}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#251C1E] mt-1 group-hover:text-[#4B0C1B]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6E6466] mt-2 line-clamp-2">
                    {item.shortDescription}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EADFD2]/60 flex items-center justify-between text-xs font-semibold text-[#4B0C1B]">
                  <span>{item.price}</span>
                  <span className="inline-flex items-center gap-1">
                    Learn More
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
