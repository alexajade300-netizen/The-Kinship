"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SpecializedProgramData } from "@/data/specializedPrograms";
import { RichTextInline } from "@/components/RichTextInline";
import { ArrowRight, CheckCircle2, ChevronDown, Star } from "lucide-react";

interface SpecializedProgramCardProps {
  program: SpecializedProgramData;
}

type AccordionSectionKey = "reality" | "promise" | "outcomes";

export function SpecializedProgramCard({ program }: SpecializedProgramCardProps) {
  const [openSection, setOpenSection] = useState<AccordionSectionKey | null>(null);

  const toggleSection = (key: AccordionSectionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <article className="group bg-[#FCF9F3] rounded-xl sm:rounded-2xl border border-[#EADFD2] hover:border-[#8A1F42]/30 transition-all duration-300 hover:shadow-card flex flex-col h-full overflow-hidden">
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
              className="hover:text-[#4B0C1B] focus:outline-none"
            >
              {program.title}
            </Link>
          </h3>

          {/* Star Rating & Reviews (when configured) */}
          {typeof program.reviewsCount === "number" && (
            <div
              className="mt-1.5 sm:mt-2 flex items-center gap-1 sm:gap-1.5"
              aria-label={`${program.rating || 5} out of 5 stars, ${program.reviewsCount} reviews`}
            >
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
          )}

          {/* Promise Line */}
          <p className="mt-2 sm:mt-2.5 text-[11px] sm:text-xs text-[#6E6466] leading-snug sm:leading-relaxed line-clamp-4 sm:line-clamp-none">
            {program.promiseLine}
          </p>

          {/* Structured Sections Accordion */}
          <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#EADFD2]/70 space-y-1.5">
            {/* 1. REALITY & REASSURANCE */}
            <div className="rounded-lg border border-[#EADFD2] bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection("reality")}
                aria-expanded={openSection === "reality"}
                className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 flex items-center justify-between gap-2 text-left text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-[#4B0C1B] hover:bg-[#FCF9F3] transition-colors"
              >
                <span>Reality &amp; Reassurance</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#8A1F42] flex-shrink-0 transition-transform duration-200 ${
                    openSection === "reality" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "reality" && (
                <ul className="px-2.5 pb-2.5 sm:px-3 sm:pb-3 pt-1 border-t border-[#EADFD2]/60 space-y-1.5 text-[10px] sm:text-xs text-[#6E6466] leading-relaxed">
                  {program.realityAndReassurance.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#8A1F42] font-bold mt-0.5">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 2. THE KINSHIP PROMISE */}
            <div className="rounded-lg border border-[#EADFD2] bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection("promise")}
                aria-expanded={openSection === "promise"}
                className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 flex items-center justify-between gap-2 text-left text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-[#4B0C1B] hover:bg-[#FCF9F3] transition-colors"
              >
                <span>The KINSHIP Promise</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#8A1F42] flex-shrink-0 transition-transform duration-200 ${
                    openSection === "promise" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "promise" && (
                <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3 pt-1.5 border-t border-[#EADFD2]/60 text-[10px] sm:text-xs text-[#251C1E]/90 leading-relaxed">
                  {program.kinshipPromise}
                </div>
              )}
            </div>

            {/* 3. LEARNING OUTCOMES */}
            <div className="rounded-lg border border-[#EADFD2] bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection("outcomes")}
                aria-expanded={openSection === "outcomes"}
                className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 flex items-center justify-between gap-2 text-left text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-[#4B0C1B] hover:bg-[#FCF9F3] transition-colors"
              >
                <span>Learning Outcomes</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#8A1F42] flex-shrink-0 transition-transform duration-200 ${
                    openSection === "outcomes" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "outcomes" && (
                <ul className="px-2.5 pb-2.5 sm:px-3 sm:pb-3 pt-1.5 border-t border-[#EADFD2]/60 space-y-1.5 text-[10px] sm:text-xs text-[#251C1E] leading-relaxed">
                  {program.learningOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-[#8A1F42] flex-shrink-0 mt-0.5" />
                      <span>
                        <RichTextInline text={outcome} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-3 pt-2.5 sm:mt-4 sm:pt-3.5 border-t border-[#EADFD2]/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            {program.price ? (
              <div className="text-xs sm:text-base font-serif font-bold text-[#4B0C1B] leading-tight whitespace-nowrap">
                {program.price}
              </div>
            ) : (
              <div className="text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#8A1F42]">
                Self-Paced Guide
              </div>
            )}
          </div>

          <Link
            href={`/programs/${program.slug}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase bg-[#4B0C1B] text-[#F8F2E8] hover:bg-[#8A1F42] transition-colors shadow-sm whitespace-nowrap focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
          >
            <span>Learn More</span>
            <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
