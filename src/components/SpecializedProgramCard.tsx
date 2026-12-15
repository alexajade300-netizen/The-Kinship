import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SpecializedProgramData,
  SpecializedLabelVariant,
} from "@/data/specializedPrograms";
import { ArrowRight, Star, Check } from "lucide-react";

interface SpecializedProgramCardProps {
  program: SpecializedProgramData;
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

export function SpecializedProgramCard({ program }: SpecializedProgramCardProps) {
  const isSleepBundle = program.slug === "sleep-bundle-deal";

  return (
    <article className="group relative bg-[#FCF9F3] rounded-xl sm:rounded-2xl border border-[#EADFD2] hover:border-[#8A1F42]/30 transition-all duration-300 hover:shadow-card flex flex-col h-full overflow-hidden">
      {/* Top Product Artwork Container */}
      <div className="relative aspect-[5/4] bg-white border-b border-[#EADFD2]/60 overflow-hidden">
        <Image
          src={program.image}
          alt={program.altText}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          quality={100}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Labels */}
        {program.labels.length > 0 && (
          <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5 z-10 pointer-events-none">
            {program.labels.map((label) => (
              <span
                key={label.text}
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border shadow-sm ${getLabelStyle(
                  label.variant
                )}`}
              >
                {label.text}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Age Range Eyebrow */}
          <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#8A1F42] mb-1">
            Age {program.ageRange}
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-lg font-bold text-[#251C1E] leading-snug group-hover:text-[#4B0C1B] transition-colors">
            <Link href={`/programs/${program.slug}`} className="focus:outline-none">
              <span className="absolute inset-0" aria-hidden="true" />
              {program.title}
            </Link>
          </h3>

          {/* Star Rating & Reviews */}
          <div
            className="mt-2 flex items-center gap-1.5"
            aria-label={`${program.rating} out of 5 stars, ${program.reviewsCount} reviews`}
          >
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-3.5 h-3.5 fill-[#E5A93B] text-[#E5A93B]"
                />
              ))}
            </div>
            <span className="text-xs font-medium text-[#6E6466]">
              ({program.reviewsCount} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="mt-2.5 text-xs text-[#6E6466] leading-relaxed">
            {program.shortDescription}
          </p>

          {/* Bundle Included Components */}
          {program.includedItems && program.includedItems.length > 0 && (
            <div className="mt-3.5 pt-3 border-t border-[#EADFD2]/70">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8A1F42] mb-2">
                {program.includedLabel || "Included"}
              </div>
              {isSleepBundle ? (
                <div className="flex flex-wrap gap-1.5">
                  {program.includedItems.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#EADFD2] text-[10px] font-medium text-[#251C1E]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : (
                <ul className="space-y-1.5">
                  {program.includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[11px] font-medium text-[#251C1E]"
                    >
                      <Check className="w-3 h-3 text-[#8A1F42] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Price & Action Footer */}
        <div className="mt-4 pt-3.5 border-t border-[#EADFD2]/70 flex items-center justify-between gap-2 relative z-10">
          <div>
            <div className="text-sm sm:text-base font-serif font-bold text-[#4B0C1B] leading-tight whitespace-nowrap">
              {program.price}
            </div>
          </div>

          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#4B0C1B] text-[#F8F2E8] group-hover:bg-[#8A1F42] transition-colors shadow-sm whitespace-nowrap focus:ring-2 focus:ring-[#8A1F42] focus:outline-none"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
