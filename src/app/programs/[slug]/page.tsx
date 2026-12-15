import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  SPECIALIZED_PROGRAMS,
  getSpecializedProgramBySlug,
} from "@/data/specializedPrograms";
import { RichTextInline } from "@/components/RichTextInline";
import { DisclaimerBlock } from "@/components/DisclaimerBlock";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return SPECIALIZED_PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = getSpecializedProgramBySlug(params.slug);
  if (!program) return {};

  return {
    title: program.title,
    description: program.promiseLine,
    openGraph: {
      title: `${program.title} | KINSHIP`,
      description: program.promiseLine,
      images: [
        {
          url: program.image,
          width: 768,
          height: 1024,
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
      {/* ==================================================
          HERO SECTION
          ================================================== */}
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
              {/* Age Eyebrow */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider bg-[#F0E0E3] text-[#4B0C1B] border border-[#8A1F42]/15 uppercase">
                  SPECIALIZED PROGRAM &middot; {program.ageRange}
                </span>
              </div>

              {/* Course Name */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#251C1E] leading-[1.15] tracking-tight">
                {program.title}
              </h1>

              {/* Star Rating (when configured) */}
              {typeof program.reviewsCount === "number" && (
                <div
                  className="mt-4 flex items-center gap-2"
                  aria-label={`${program.rating || 5} out of 5 stars, ${program.reviewsCount} reviews`}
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
                    {(program.rating || 5).toFixed(1)} ({program.reviewsCount} parent reviews)
                  </span>
                </div>
              )}

              {/* Promise Line */}
              <p className="mt-5 text-base sm:text-lg text-[#251C1E]/90 leading-relaxed max-w-2xl">
                {program.promiseLine}
              </p>

              {/* Price & Checkout Status / Action */}
              <div className="mt-8 pt-6 border-t border-[#EADFD2] flex flex-col sm:flex-row sm:items-center gap-5">
                {program.price && (
                  <div>
                    <div className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0C1B]">
                      {program.price}
                    </div>
                    <p className="text-[11px] text-[#6E6466] mt-0.5">
                      {program.ageRange} &middot; Self-paced access
                    </p>
                  </div>
                )}

                <div className="flex-1 sm:max-w-sm">
                  {hasCheckoutUrl ? (
                    <a
                      href={program.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] shadow-md hover:shadow-lg active:scale-[0.98] focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
                    >
                      <span>
                        {program.price
                          ? `GET INSTANT ACCESS — ${program.price}`
                          : "GET INSTANT ACCESS"}
                      </span>
                      <ExternalLink className="w-4 h-4 opacity-80" />
                    </a>
                  ) : (
                    <div
                      data-payment-procedure={program.paymentProcedure}
                      className="rounded-2xl bg-[#FCF9F3] border border-[#EADFD2] px-5 py-3.5 text-left"
                    >
                      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8A1F42]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{program.paymentProcedure}</span>
                      </div>
                      <p className="text-xs text-[#6E6466] mt-1 leading-relaxed">
                        Online checkout for this course will attach directly here once the payment procedure is finalized.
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
                  <span>Practical tools for everyday routines</span>
                </div>
              </div>
            </div>

            {/* Right Column: Cover Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm bg-white rounded-2xl p-4 sm:p-5 border border-[#EADFD2] shadow-card">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EADFD2]/60 text-xs font-mono text-[#8A1F42]">
                  <span>PROGRAM COVER</span>
                  <span>{program.ageRange.toUpperCase()}</span>
                </div>

                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#FCF9F3]">
                  <Image
                    src={program.image}
                    alt={program.altText}
                    fill
                    sizes="(max-width: 1024px) 90vw, 400px"
                    quality={100}
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="mt-4 text-center">
                  <p className="font-serif text-sm font-semibold text-[#251C1E]">
                    {program.title}
                  </p>
                  <p className="text-[11px] text-[#6E6466] uppercase tracking-wider mt-0.5">
                    {program.price
                      ? `${program.price} · ${program.reviewsCount} Reviews`
                      : program.ageRange}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          REALITY & REASSURANCE
          ================================================== */}
      <section className="py-16 lg:py-20 bg-[#FCF9F3] border-b border-[#EADFD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42] mb-2">
            REALITY &amp; REASSURANCE
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#251C1E] leading-snug">
            Why this stage can feel heavy—and what helps.
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {program.realityAndReassurance.map((point, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl border border-[#EADFD2] shadow-subtle flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-[#F0E0E3] text-[#4B0C1B] font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  &bull;
                </span>
                <p className="text-sm text-[#6E6466] leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          THE KINSHIP PROMISE
          ================================================== */}
      <section className="py-16 lg:py-20 bg-[#F8F2E8] border-b border-[#EADFD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#EADFD2] shadow-subtle relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-48 h-48 opacity-10 bg-dots-faint pointer-events-none"
              aria-hidden="true"
            />
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#CDAE68] mb-2">
              <Sparkles className="w-4 h-4 text-[#CDAE68]" />
              <span>THE KINSHIP PROMISE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#251C1E]">
              A realistic, structured goal you can actually use.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#251C1E]/90 leading-relaxed">
              {program.kinshipPromise}
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================
          LEARNING OUTCOMES
          ================================================== */}
      <section className="py-16 lg:py-20 bg-[#FCF9F3] border-b border-[#EADFD2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
              LEARNING OUTCOMES
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#251C1E]">
              What you will walk away able to do.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {program.learningOutcomes.map((outcome, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-xl bg-white border border-[#EADFD2] shadow-subtle flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#8A1F42] flex-shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-[#251C1E] leading-relaxed">
                  <RichTextInline text={outcome} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          EDUCATIONAL DISCLAIMER
          ================================================== */}
      <section className="py-14 bg-[#F8F2E8] border-b border-[#EADFD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <DisclaimerBlock />
        </div>
      </section>

      {/* ==================================================
          EXPLORE OTHER SPECIALIZED PROGRAMS
          ================================================== */}
      <section className="py-16 bg-[#FCF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
                MORE SPECIALIZED PROGRAMS
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#251C1E]">
                Explore our other focused parenting guides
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherPrograms.map((item) => (
              <Link
                key={item.slug}
                href={`/programs/${item.slug}`}
                className="group bg-white p-5 rounded-xl border border-[#EADFD2] hover:border-[#8A1F42]/35 transition-all flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8A1F42]">
                    {item.ageRange}
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#251C1E] mt-1 group-hover:text-[#4B0C1B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6E6466] mt-2 line-clamp-3 leading-relaxed">
                    {item.promiseLine}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EADFD2]/60 flex items-center justify-between text-xs font-semibold text-[#4B0C1B]">
                  <span>{item.price}</span>
                  <span className="inline-flex items-center gap-1">
                    Explore Course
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
