import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SpecializedProgramData } from "@/data/specializedPrograms";
import { ArrowRight, Star } from "lucide-react";

interface SpecializedProgramCardProps {
  program: SpecializedProgramData;
}

export function SpecializedProgramCard({ program }: SpecializedProgramCardProps) {
  return (
    <article
      data-payment-procedure={program.paymentProcedure}
      className="group relative bg-[#FCF9F3] rounded-xl sm:rounded-2xl border border-[#EADFD2] hover:border-[#8A1F42]/30 transition-all duration-300 hover:shadow-card flex flex-col h-full overflow-hidden"
    >
      {/* Top 3:4 Portrait Cover Artwork */}
      <Link
        href={`/programs/${program.slug}`}
        className="block relative aspect-[3/4] bg-white border-b border-[#EADFD2]/60 overflow-hidden focus:outline-none"
      >
        <Image
          src={program.image}
          alt={program.altText}
          fill
          sizes="(max-width: 1024px) 50vw, 33vw"
          quality={100}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      {/* Content Area */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Age Range Eyebrow */}
          <div className="text-[9px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-[#8A1F42] mb-1">
            {program.ageRange}
          </div>

          {/* Course Name */}
          <h3 className="font-serif text-sm sm:text-lg font-bold text-[#251C1E] leading-snug group-hover:text-[#4B0C1B] transition-colors">
            <Link
              href={`/programs/${program.slug}`}
              className="focus:outline-none"
            >
              <span className="absolute inset-0" aria-hidden="true" />
              {program.title}
            </Link>
          </h3>

          {/* Star Rating & Reviews */}
          <div
            className="mt-1.5 sm:mt-2 flex items-center gap-1 sm:gap-1.5"
            aria-label={`Rated ${program.rating.toFixed(1)} out of 5 stars, ${program.reviewsCount} reviews`}
          >
            <span className="text-[10px] sm:text-xs font-bold text-[#4B0C1B]">
              {program.rating.toFixed(1)}
            </span>
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-[#E5A93B] text-[#E5A93B]"
                />
              ))}
            </div>
            <span className="text-[10px] sm:text-xs font-medium text-[#6E6466]">
              ({program.reviewsCount}
              <span className="hidden sm:inline"> reviews</span>)
            </span>
          </div>

          {/* Concise Promise Line */}
          <p className="mt-2 sm:mt-2.5 text-[11px] sm:text-xs text-[#6E6466] leading-snug sm:leading-relaxed line-clamp-3">
            {program.promiseLine}
          </p>
        </div>

        {/* Footer: Price, Explore Course CTA & Payment Hook */}
        <div className="mt-3 pt-2.5 sm:mt-4 sm:pt-3.5 border-t border-[#EADFD2]/70 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div className="text-sm sm:text-lg font-serif font-bold text-[#4B0C1B] leading-tight whitespace-nowrap">
                {program.price}
              </div>
              <div className="text-[8px] sm:text-[10px] text-[#6E6466] uppercase tracking-wider">
                One-time
              </div>
            </div>

            <Link
              href={`/programs/${program.slug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-2 sm:px-3.5 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase bg-[#4B0C1B] text-[#F8F2E8] group-hover:bg-[#8A1F42] transition-colors shadow-sm whitespace-nowrap focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
            >
              <span>Explore Course</span>
              <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Clean Payment Procedure Hook Slot */}
          <div className="mt-2 pt-1.5 border-t border-dashed border-[#EADFD2] text-[8px] sm:text-[9px] font-mono text-[#6E6466] tracking-wider uppercase truncate">
            {program.paymentProcedure}
          </div>
        </div>
      </div>
    </article>
  );
}
