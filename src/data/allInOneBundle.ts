import { COURSES, CourseData } from "@/data/courses";
import { PAYMENT_PROCEDURE_HOOK } from "@/data/specializedPrograms";

export interface AllInOneBundleData {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  rating: number;
  reviewsCount: number;
  paymentProcedure: string;
  checkoutUrl: string;
  courses: CourseData[];
  totalPhases: number;
  totalModules: number;
  totalTools: number;
  combinedIndividualValue: number;
}

export function getAllInOneBundleData(): AllInOneBundleData {
  return {
    slug: "all-in-one-bundle",
    title: "All in One Bundle",
    eyebrow: "COMPLETE LEARNING ACADEMY · STAGES 01–06",
    description:
      "Get all six stage-based KINSHIP programs—from Pre-Conception through Early Childhood—in one complete, self-paced family library.",
    rating: 4.9,
    reviewsCount: 118,
    paymentProcedure: PAYMENT_PROCEDURE_HOOK,
    checkoutUrl: "",
    courses: COURSES,
    totalPhases: COURSES.reduce((sum, c) => sum + c.phaseCount, 0),
    totalModules: COURSES.reduce((sum, c) => sum + c.moduleCount, 0),
    totalTools: COURSES.reduce((sum, c) => sum + c.toolCount, 0),
    combinedIndividualValue: COURSES.reduce((sum, c) => sum + (c.priceNum || 0), 0),
  };
}
