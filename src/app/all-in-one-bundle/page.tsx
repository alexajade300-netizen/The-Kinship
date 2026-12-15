import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getAllInOneBundleData } from "@/data/allInOneBundle";
import { EvidenceScale } from "@/components/EvidenceScale";
import { DisclaimerBlock } from "@/components/DisclaimerBlock";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "All in One Bundle — Complete 6-Stage Learning Academy",
  description:
    "Explore all six KINSHIP stage-based parenting courses from Pre-Conception through Early Childhood in one complete collection.",
};

export default function AllInOneBundlePage() {
  const bundle = getAllInOneBundleData();
  const hasCheckoutUrl = Boolean(bundle.checkoutUrl.trim());

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F2E8] border-b border-[#EADFD2] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-dots-faint pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                  href="/#courses"
                  className="hover:text-[#4B0C1B] transition-colors"
                >
                  Courses
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#4B0C1B] font-medium">{bundle.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#F0E0E3] text-[#4B0C1B] border border-[#8A1F42]/15">
                  {bundle.eyebrow}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#8A1F42] text-[#F8F2E8]">
                  {bundle.discountBadge}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#251C1E] leading-[1.12] tracking-tight">
                {bundle.title}: All Six Stage-Based Courses
              </h1>

              {/* Review Rating */}
              <div
                className="mt-4 flex items-center gap-2"
                aria-label={`Rated ${bundle.rating.toFixed(1)} out of 5 stars, ${bundle.reviewsCount} reviews`}
              >
                <span className="text-sm font-bold text-[#4B0C1B]">
                  {bundle.rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#E5A93B] text-[#E5A93B]"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-[#6E6466]">
                  ({bundle.reviewsCount} reviews)
                </span>
              </div>

              <p className="mt-4 text-base sm:text-lg text-[#6E6466] leading-relaxed max-w-2xl">
                {bundle.description}
              </p>

              {/* Curriculum Totals */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FCF9F3] border border-[#EADFD2] text-xs font-semibold text-[#251C1E]">
                  <BookOpen className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>{bundle.courses.length} Complete Courses</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FCF9F3] border border-[#EADFD2] text-xs font-semibold text-[#251C1E]">
                  <Layers className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>
                    {bundle.totalPhases} Phases &middot; {bundle.totalModules} Modules
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FCF9F3] border border-[#EADFD2] text-xs font-semibold text-[#251C1E]">
                  <Wrench className="w-3.5 h-3.5 text-[#CDAE68]" />
                  <span>{bundle.totalTools} Practical Tools</span>
                </div>
              </div>

              {/* Bundle Price & Checkout CTA */}
              <div className="mt-8 pt-6 border-t border-[#EADFD2] flex flex-col sm:flex-row sm:items-center gap-5">
                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0C1B]">
                      {bundle.price}
                    </span>
                    <span className="text-sm font-medium text-[#6E6466] line-through">
                      ${bundle.combinedIndividualValue} Individual Course Value
                    </span>
                  </div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6E6466] mt-0.5">
                    COMPLETE 6-STAGE LIBRARY &middot; {bundle.discountBadge}
                  </div>
                </div>

                <div className="flex-1 sm:max-w-sm">
                  {hasCheckoutUrl ? (
                    <a
                      href={bundle.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] shadow-md hover:shadow-lg"
                    >
                      <span>GET COMPLETE BUNDLE</span>
                      <ExternalLink className="w-4 h-4 opacity-80" />
                    </a>
                  ) : (
                    <a
                      href="#included-courses"
                      className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] shadow-md hover:shadow-lg"
                    >
                      <span>EXPLORE INCLUDED COURSES</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#6E6466]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>All 6 stage-based courses included</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>Self-paced family access</span>
                </div>
              </div>
            </div>

            {/* Right Mosaic */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-5 border border-[#EADFD2] shadow-card">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EADFD2]/60 text-xs font-mono font-semibold text-[#8A1F42]">
                  <span>COMPLETE COLLECTION</span>
                  <span>STAGES 01–06</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {bundle.courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      className="group bg-[#FCF9F3] rounded-xl border border-[#EADFD2]/80 hover:border-[#8A1F42]/40 p-2 flex flex-col items-center text-center transition-all"
                    >
                      <div className="relative aspect-square w-full bg-white rounded-lg overflow-hidden flex items-center justify-center p-1.5">
                        <div className="relative w-full h-full flex items-center justify-center transform scale-[1.15]">
                          <Image
                            src={course.image}
                            alt={course.altText}
                            width={200}
                            height={200}
                            quality={100}
                            className="object-contain w-auto h-auto max-w-full max-h-full"
                          />
                        </div>
                      </div>
                      <span className="mt-1.5 text-[9px] font-mono font-bold text-[#8A1F42]">
                        {course.stageNumber}
                      </span>
                      <span className="text-[10px] font-serif font-bold text-[#251C1E] leading-tight line-clamp-1">
                        {course.stage}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Included 6 Courses */}
      <section id="included-courses" className="scroll-mt-24 py-20 bg-[#FCF9F3] border-b border-[#EADFD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
              INCLUDED COURSES
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#251C1E]">
              Every stage covered in one place.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bundle.courses.map((course) => (
              <div
                key={course.slug}
                className="bg-white rounded-2xl border border-[#EADFD2] p-5 shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#8A1F42] mb-2">
                    <span>STAGE {course.stageNumber}</span>
                    <span>${course.priceNum}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#251C1E]">
                    {course.title}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6E6466]">
                    <span className="font-bold text-[#4B0C1B]">
                      {course.rating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3 h-3 fill-[#E5A93B] text-[#E5A93B]"
                        />
                      ))}
                    </div>
                    <span>({course.reviewsCount} reviews)</span>
                  </div>
                  <p className="mt-2.5 text-xs text-[#6E6466] leading-relaxed">
                    {course.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EADFD2]/60 space-y-2.5">
                  <div className="text-[11px] font-medium text-[#6E6466]">
                    {course.phaseCount} Phases &middot; {course.moduleCount} Modules
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a
                      href={course.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] transition-colors shadow-sm"
                    >
                      <span>Buy Now</span>
                      <ExternalLink className="w-3 h-3 opacity-85" />
                    </a>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="w-full sm:flex-1 inline-flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-3 py-2 rounded-full bg-[#FCF9F3] border border-[#EADFD2] text-[#4B0C1B] hover:bg-[#F0E0E3]/60 transition-colors"
                    >
                      <span>Explore Course</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8F2E8] border-b border-[#EADFD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EvidenceScale />
          <DisclaimerBlock />
          <div className="text-center">
            <Link
              href="/#courses"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4B0C1B] hover:text-[#8A1F42]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Courses</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
