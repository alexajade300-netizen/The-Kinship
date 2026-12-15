import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CourseData } from "@/data/courses";
import { ArrowRight, ExternalLink, Star } from "lucide-react";

interface CourseCardProps {
  course: CourseData;
  featured?: boolean;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="group relative bg-[#FCF9F3] rounded-xl sm:rounded-2xl border border-[#EADFD2] hover:border-[#8A1F42]/30 transition-all duration-300 hover:shadow-card flex flex-col h-full overflow-hidden">
      {/* Compact Top Artwork Container */}
      <div className="relative aspect-[16/11] sm:aspect-[16/11] bg-white flex items-center justify-center p-2.5 sm:p-3 border-b border-[#EADFD2]/60 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-dots-faint pointer-events-none"
          aria-hidden="true"
        />

        {/* Artwork Image */}
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden transform scale-[1.18] transition-transform duration-300 group-hover:scale-[1.22]">
          <Image
            src={course.image}
            alt={course.altText}
            width={600}
            height={600}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
            quality={100}
            className="object-contain w-auto h-auto max-w-full max-h-full"
            loading="lazy"
          />
        </div>

        {/* Stage Number Badge */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5">
          <span className="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-medium tracking-wider bg-[#F8F2E8]/95 border border-[#EADFD2] text-[#4B0C1B]">
            STAGE {course.stageNumber}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Stage Eyebrow */}
          <div className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#8A1F42] mb-1 truncate">
            {course.stage}
          </div>

          {/* Course Title */}
          <h3 className="font-serif text-sm sm:text-base lg:text-lg font-bold text-[#251C1E] leading-snug group-hover:text-[#4B0C1B] transition-colors line-clamp-2">
            <Link href={`/courses/${course.slug}`} className="focus:outline-none">
              <span className="absolute inset-0" aria-hidden="true" />
              {course.title}
            </Link>
          </h3>

          {/* Star Rating & Reviews */}
          <div
            className="mt-1.5 flex items-center gap-1 sm:gap-1.5"
            aria-label={`Rated ${course.rating.toFixed(1)} out of 5 stars, ${course.reviewsCount} reviews`}
          >
            <span className="text-[10px] sm:text-xs font-bold text-[#4B0C1B]">
              {course.rating.toFixed(1)}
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
              ({course.reviewsCount}
              <span className="hidden sm:inline"> reviews</span>)
            </span>
          </div>

          {/* Mobile-only compact curriculum badge */}
          <div className="sm:hidden mt-1.5 text-[10px] font-medium text-[#6E6466] flex items-center gap-1.5">
            <span>{course.phaseCount} Phases</span>
            <span className="text-[#CDAE68]">&bull;</span>
            <span>{course.moduleCount} Mods</span>
          </div>

          {/* Desktop/Tablet Tagline */}
          <p className="hidden sm:block mt-2 text-xs text-[#6E6466] leading-relaxed line-clamp-2">
            {course.tagline}
          </p>

          {/* Desktop/Tablet Compact Stats Bar */}
          <div className="hidden sm:grid mt-3 pt-2.5 border-t border-[#EADFD2]/70 grid-cols-3 gap-1 text-center">
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold text-[#251C1E]">
                {course.phaseCount} Phases
              </span>
              <span className="text-[9px] text-[#6E6466] uppercase">Curriculum</span>
            </div>
            <div className="flex flex-col items-center border-x border-[#EADFD2]/70 px-0.5">
              <span className="text-[11px] font-semibold text-[#251C1E]">
                {course.moduleCount} Modules
              </span>
              <span className="text-[9px] text-[#6E6466] uppercase">In-Depth</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold text-[#251C1E]">
                {course.toolCount} Tools
              </span>
              <span className="text-[9px] text-[#6E6466] uppercase">Practical</span>
            </div>
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="mt-2.5 pt-2.5 sm:mt-3.5 sm:pt-3 border-t border-[#EADFD2]/70 relative z-10 space-y-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-lg font-serif font-bold text-[#4B0C1B] leading-none">
              ${course.priceNum || 99}
            </span>
            <span className="text-[8px] sm:text-[10px] text-[#6E6466] uppercase tracking-wider">
              One-time
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-2">
            <a
              href={course.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-2 sm:px-3 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] transition-colors shadow-sm whitespace-nowrap focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
            >
              <span>Buy Now</span>
              <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 opacity-85" />
            </a>

            <Link
              href={`/courses/${course.slug}`}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-2 sm:px-3 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase bg-white border border-[#EADFD2] text-[#4B0C1B] hover:bg-[#F0E0E3]/60 hover:border-[#8A1F42]/35 transition-colors shadow-subtle whitespace-nowrap focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
            >
              <span>Explore Course</span>
              <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
