import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ALL_IN_ONE_BUNDLE_CONFIG,
  getAllInOneBundleSummary,
} from "@/data/allInOneBundle";
import { EvidenceScale } from "@/components/EvidenceScale";
import { FAQAccordion } from "@/components/FAQAccordion";
import { DisclaimerBlock } from "@/components/DisclaimerBlock";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "All-in-One Bundle — Complete 6-Stage Learning Academy",
  description:
    "Get all six comprehensive KINSHIP stage-based parenting courses from pre-conception through early childhood in one complete collection.",
};

export default function AllInOneBundlePage() {
  const summary = getAllInOneBundleSummary();
  const { bundlePrice, checkoutUrl } = ALL_IN_ONE_BUNDLE_CONFIG;
  const hasCheckoutUrl = Boolean(checkoutUrl.trim());
  const hasBundlePrice = Boolean(bundlePrice.trim());

  const valuePillars = [
    {
      title: "One continuous roadmap (Pre-Conception to Age 5)",
      desc: "Move seamlessly from preparing for pregnancy through newborn care, infancy, toddlerhood, and early childhood without starting over with disconnected advice.",
    },
    {
      title: "Consistent, calm evidence-led framework",
      desc: "Every course shares the same physiological and developmental standard, keeping both partners aligned across every parenting transition.",
    },
    {
      title: "Ready before each new stage arrives",
      desc: "Instead of scrambling mid-transition when sleep shifts or toddler boundaries emerge, your next stage curriculum and tools are already waiting.",
    },
    {
      title: "100 practical checklists, trackers & guides",
      desc: "Includes all practical tools across every course—doctor question logs, family plans, milestone observation sheets, and stage planners.",
    },
  ];

  const bundleFaqs = [
    {
      question: "What is included in the All-in-One Bundle?",
      answer:
        "The All-in-One Bundle brings together all six original KINSHIP stage-based programs: Pre-Conception (The First 90 Days), Pregnancy (The 40 Weeks), Newborn (The First 12 Weeks), Infant (3–12 Months), Toddler (1–3 Years), and Early Childhood (3–5 Years).",
    },
    {
      question: "Do I have to go through the six courses in order?",
      answer:
        "No. You can begin directly with the stage your family is navigating today and keep the upcoming stages ready for whenever you need them.",
    },
    {
      question: "Are both parents able to use the bundle together?",
      answer:
        "Yes. Every program in the KINSHIP Learning Academy is built so both partners can share one clear, practical understanding and use the family planning tools together.",
    },
    {
      question: "How does access work?",
      answer:
        "All six courses are completely self-paced with no live schedules or artificial deadlines, and purchases are handled securely through Whop.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* ==================================================
          HERO SECTION
          ================================================== */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F2E8] border-b border-[#EADFD2] overflow-hidden">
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
                  href="/#courses"
                  className="hover:text-[#4B0C1B] transition-colors"
                >
                  Learning Academy
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#4B0C1B] font-medium">All-in-One Bundle</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Overview & Prominent Purchase CTA */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#0284C7]/10 text-[#0369A1] border border-[#0284C7]/25">
                  LEARNING ACADEMY &middot; COMPLETE 6-COURSE COLLECTION
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#251C1E] leading-[1.12] tracking-tight">
                All-in-One Bundle: Every Stage of the Parenting Journey
              </h1>

              <p className="mt-4 text-lg sm:text-xl text-[#8A1F42] font-medium leading-relaxed">
                One journey. Every stage. Everything you need to know.
              </p>

              <p className="mt-4 text-base text-[#6E6466] leading-relaxed max-w-2xl">
                Access all six comprehensive KINSHIP programs—from Pre-Conception through Early Childhood—in one complete educational library designed to help both parents make calmer, better-informed decisions as your family grows.
              </p>

              {/* Collection Scale Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FCF9F3] border border-[#EADFD2] text-xs font-semibold text-[#251C1E]">
                  <BookOpen className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>{summary.courseCount} Complete Courses</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FCF9F3] border border-[#EADFD2] text-xs font-semibold text-[#251C1E]">
                  <Layers className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>
                    {summary.totalPhases} Phases &middot; {summary.totalModules} Modules
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FCF9F3] border border-[#EADFD2] text-xs font-semibold text-[#251C1E]">
                  <Wrench className="w-3.5 h-3.5 text-[#CDAE68]" />
                  <span>{summary.totalTools} Practical Tools</span>
                </div>
              </div>

              {/* Bundle Pricing & Prominent CTA */}
              <div className="mt-8 pt-6 border-t border-[#EADFD2] flex flex-col sm:flex-row sm:items-center gap-5">
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6E6466]">
                    {hasBundlePrice
                      ? "Complete Collection Price"
                      : "Combined Individual Value"}
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0C1B]">
                      {hasBundlePrice
                        ? bundlePrice
                        : `$${summary.combinedIndividualValue}`}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#6E6466] font-medium">
                      {hasBundlePrice
                        ? `One-time (${summary.courseCount} courses)`
                        : `${summary.courseCount} courses total`}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E6466] mt-0.5">
                    {hasCheckoutUrl
                      ? "Secure bundle checkout processed through Whop"
                      : "Complete 6-stage educational library via Whop"}
                  </p>
                </div>

                <div className="flex-1 sm:max-w-sm">
                  {hasCheckoutUrl ? (
                    <a
                      href={checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#80d9ff] text-[#4B0C1B] hover:bg-[#66CEFA] shadow-md hover:shadow-lg active:scale-[0.98] focus:ring-2 focus:ring-[#80d9ff] focus:outline-none"
                    >
                      <span>
                        {hasBundlePrice
                          ? `GET ALL-IN-ONE BUNDLE — ${bundlePrice}`
                          : "GET ALL-IN-ONE BUNDLE"}
                      </span>
                      <ExternalLink className="w-4 h-4 opacity-90" />
                    </a>
                  ) : (
                    <div className="flex flex-col gap-2.5">
                      <a
                        href="#included-courses"
                        className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#80d9ff] text-[#4B0C1B] hover:bg-[#66CEFA] shadow-md hover:shadow-lg active:scale-[0.98] focus:ring-2 focus:ring-[#80d9ff] focus:outline-none"
                      >
                        <span>Explore All 6 Included Courses</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <div className="rounded-xl bg-[#FCF9F3] border border-[#EADFD2] px-4 py-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#8A1F42]">
                          <Clock className="w-3 h-3" />
                          <span>Bundle Checkout Pending Configuration</span>
                        </div>
                        <p className="text-[11px] text-[#6E6466] mt-0.5 leading-snug">
                          Direct All-in-One Bundle checkout pricing &amp; link have not been configured yet. Individual courses remain available below.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#6E6466]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>All 6 stage-based programs included</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8A1F42]" />
                  <span>100% self-paced &amp; partner-friendly</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual 6-Stage Collection Mosaic */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#EADFD2] shadow-card">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EADFD2]/60 text-xs font-mono font-semibold text-[#8A1F42]">
                  <span>COMPLETE COLLECTION</span>
                  <span>STAGES 01–06</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {summary.courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      className="group bg-[#FCF9F3] rounded-xl border border-[#EADFD2]/80 hover:border-[#8A1F42]/40 p-2 flex flex-col items-center text-center transition-all"
                    >
                      <div className="relative aspect-square w-full bg-white rounded-lg overflow-hidden flex items-center justify-center p-1.5">
                        <div className="relative w-full h-full flex items-center justify-center transform scale-[1.15] group-hover:scale-[1.2] transition-transform duration-300">
                          <Image
                            src={course.image}
                            alt={course.altText}
                            width={220}
                            height={220}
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

                <div className="mt-4 pt-3 border-t border-[#EADFD2]/60 text-center">
                  <p className="font-serif text-sm font-semibold text-[#251C1E]">
                    The Complete KINSHIP Learning Academy
                  </p>
                  <p className="text-[11px] text-[#6E6466] mt-0.5">
                    {summary.totalPhases} Phases &middot; {summary.totalModules} Modules &middot; {summary.totalTools} Practical Tools
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          ALL 6 INCLUDED COURSES
          ================================================== */}
      <section
        id="included-courses"
        className="scroll-mt-24 py-20 lg:py-24 bg-[#FCF9F3] border-b border-[#EADFD2]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
              EVERYTHING INCLUDED
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#251C1E]">
              All six stage-based programs in one collection.
            </h2>
            <p className="mt-4 text-base text-[#6E6466] leading-relaxed">
              From preparing your health 90 days before conception to supporting school-readiness skills at age 5, inspect every course included in the Learning Academy collection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {summary.courses.map((course) => (
              <article
                key={course.slug}
                className="group bg-white rounded-2xl border border-[#EADFD2] hover:border-[#8A1F42]/30 shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-[#FCF9F3]/60 border-b border-[#EADFD2]/60 flex items-center justify-center p-3 overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center transform scale-[1.15] group-hover:scale-[1.2] transition-transform duration-300">
                    <Image
                      src={course.image}
                      alt={course.altText}
                      width={500}
                      height={500}
                      quality={100}
                      className="object-contain w-auto h-auto max-w-full max-h-full"
                    />
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider bg-[#F8F2E8]/95 border border-[#EADFD2] text-[#4B0C1B]">
                      STAGE {course.stageNumber}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-white/95 border border-[#EADFD2] text-[#8A1F42]">
                      ${course.priceNum} VALUE
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8A1F42] mb-1">
                      {course.stage}
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#251C1E] leading-snug">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#6E6466] leading-relaxed">
                      {course.tagline}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#EADFD2]/70 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-xs font-semibold text-[#251C1E]">
                          {course.phaseCount} Phases
                        </div>
                        <div className="text-[9px] uppercase text-[#6E6466]">
                          Curriculum
                        </div>
                      </div>
                      <div className="border-x border-[#EADFD2]/70">
                        <div className="text-xs font-semibold text-[#251C1E]">
                          {course.moduleCount} Modules
                        </div>
                        <div className="text-[9px] uppercase text-[#6E6466]">
                          In-Depth
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#251C1E]">
                          {course.toolCount} Tools
                        </div>
                        <div className="text-[9px] uppercase text-[#6E6466]">
                          Practical
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EADFD2]/70 flex items-center justify-between">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4B0C1B] hover:text-[#8A1F42] transition-colors"
                    >
                      <span>View Course Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          WHY THE COMPLETE COLLECTION
          ================================================== */}
      <section className="py-20 lg:py-24 bg-[#F8F2E8] border-b border-[#EADFD2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42] mb-2">
              <Sparkles className="w-4 h-4 text-[#CDAE68]" />
              <span>THE COMPLETE COLLECTION VALUE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#251C1E]">
              Why families choose the full six-stage library.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {valuePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white p-7 rounded-2xl border border-[#EADFD2] shadow-subtle flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0284C7] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#251C1E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6E6466] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          EVIDENCE STANDARD & FAQs
          ================================================== */}
      <section className="py-16 lg:py-20 bg-[#FCF9F3] border-b border-[#EADFD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <EvidenceScale />
          <div>
            <div className="text-center mb-10">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8A1F42]">
                QUESTIONS &amp; DETAILS
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#251C1E]">
                All-in-One Bundle FAQs
              </h2>
            </div>
            <FAQAccordion items={bundleFaqs} />
          </div>
          <DisclaimerBlock />
        </div>
      </section>

      {/* ==================================================
          BOTTOM PURCHASE / NAVIGATION CTA
          ================================================== */}
      <section className="relative bg-[#4B0C1B] text-[#F8F2E8] py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 bg-dots-pattern pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block text-xs font-mono font-bold tracking-widest uppercase text-[#CDAE68] mb-3">
            COMPLETE 6-STAGE ACCESS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F8F2E8] leading-tight">
            Support every stage from pre-conception to age five.
          </h2>
          <p className="mt-4 text-base text-[#F0E0E3]/85 max-w-xl mx-auto">
            {hasBundlePrice
              ? `Get all six KINSHIP Learning Academy programs for ${bundlePrice}.`
              : `Six comprehensive courses (${summary.totalPhases} phases, ${summary.totalModules} modules, ${summary.totalTools} practical tools) with $${summary.combinedIndividualValue} combined individual value.`}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {hasCheckoutUrl ? (
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#80d9ff] text-[#4B0C1B] hover:bg-[#66CEFA] shadow-md hover:shadow-lg active:scale-[0.98] focus:ring-2 focus:ring-[#80d9ff] focus:outline-none"
              >
                <span>
                  {hasBundlePrice
                    ? `GET ALL-IN-ONE BUNDLE — ${bundlePrice}`
                    : "GET ALL-IN-ONE BUNDLE"}
                </span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <a
                href="#included-courses"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#80d9ff] text-[#4B0C1B] hover:bg-[#66CEFA] shadow-md hover:shadow-lg active:scale-[0.98] focus:ring-2 focus:ring-[#80d9ff] focus:outline-none"
              >
                <span>Review Included Courses</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}

            <Link
              href="/#courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-200 bg-[#F8F2E8] text-[#4B0C1B] hover:bg-white shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
