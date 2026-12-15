import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllInOneBundleData } from "@/data/allInOneBundle";
import { ArrowRight, Star } from "lucide-react";

export function AllInOneBundleCard() {
  const bundle = getAllInOneBundleData();

  return (
    <article
      data-payment-procedure={bundle.paymentProcedure}
      className="group relative mt-8 sm:mt-10 bg-[#FCF9F3] rounded-2xl border border-[#EADFD2] hover:border-[#8A1F42]/35 transition-all duration-300 shadow-subtle hover:shadow-card overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Visual: 6-Stage Course Cover Mosaic */}
        <div className="lg:col-span-5 bg-white border-b lg:border-b-0 lg:border-r border-[#EADFD2]/70 p-4 sm:p-6 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-2.5 w-full max-w-md">
            {bundle.courses.map((course) => (
              <div
                key={course.slug}
                className="bg-[#FCF9F3] rounded-xl border border-[#EADFD2]/70 p-2 flex flex-col items-center text-center"
              >
                <div className="relative aspect-square w-full bg-white rounded-lg overflow-hidden flex items-center justify-center p-1">
                  <div className="relative w-full h-full flex items-center justify-center transform scale-[1.15]">
                    <Image
                      src={course.image}
                      alt={course.altText}
                      width={180}
                      height={180}
                      quality={100}
                      className="object-contain w-auto h-auto max-w-full max-h-full"
                    />
                  </div>
                </div>
                <span className="mt-1 text-[9px] font-mono font-bold text-[#8A1F42]">
                  STAGE {course.stageNumber}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Info: Concise Bundle Overview, Randomized Review, Explore Course & Payment Hook */}
        <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase text-[#8A1F42] mb-1.5">
              {bundle.eyebrow}
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#251C1E] leading-tight group-hover:text-[#4B0C1B] transition-colors">
              <Link href="/all-in-one-bundle" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                {bundle.title}
              </Link>
            </h3>

            {/* Randomized Star Rating & Review Count */}
            <div
              className="mt-2.5 flex items-center gap-1.5"
              aria-label={`Rated ${bundle.rating.toFixed(1)} out of 5 stars, ${bundle.reviewsCount} reviews`}
            >
              <span className="text-xs sm:text-sm font-bold text-[#4B0C1B]">
                {bundle.rating.toFixed(1)}
              </span>
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-[#E5A93B] text-[#E5A93B]"
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-[#6E6466]">
                ({bundle.reviewsCount} reviews)
              </span>
            </div>

            <p className="mt-3 text-sm sm:text-base text-[#6E6466] leading-relaxed max-w-2xl">
              {bundle.description}
            </p>

            {/* Concise Scale Stats */}
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#251C1E]">
              <span className="px-3 py-1 rounded-full bg-white border border-[#EADFD2]">
                {bundle.courses.length} Courses Included
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#EADFD2]">
                {bundle.totalPhases} Phases &middot; {bundle.totalModules} Modules
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#EADFD2]">
                {bundle.totalTools} Practical Tools
              </span>
            </div>
          </div>

          {/* Bottom Bar: Individual Value, Explore Course CTA & Payment Hook */}
          <div className="mt-6 pt-4 border-t border-[#EADFD2]/70 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-sm sm:text-lg font-serif font-bold text-[#4B0C1B] leading-tight">
                  ${bundle.combinedIndividualValue} Individual Course Value
                </div>
                <div className="text-[10px] sm:text-xs text-[#6E6466] uppercase tracking-wider">
                  Complete 6-Stage Library
                </div>
              </div>

              <Link
                href="/all-in-one-bundle"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#4B0C1B] text-[#F8F2E8] group-hover:bg-[#8A1F42] transition-colors shadow-sm whitespace-nowrap focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
              >
                <span>Explore Course</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Clean Payment Procedure Hook Slot */}
            <div className="mt-3 pt-2 border-t border-dashed border-[#EADFD2] text-[10px] font-mono text-[#6E6466] tracking-wider uppercase">
              {bundle.paymentProcedure}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
