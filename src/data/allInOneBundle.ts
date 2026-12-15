import { COURSES, CourseData } from "@/data/courses";

export interface AllInOneBundleData {
  slug: string;
  title: string;
  eyebrow: string;
  discountBadge: string;
  price: string;
  priceNum: number;
  description: string;
  rating: number;
  reviewsCount: number;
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
    discountBadge: "55% OFF",
    price: "$290",
    priceNum: 290,
    description:
      "Get all six stage-based KINSHIP programs—from Pre-Conception through Early Childhood—in one complete, self-paced family library.",
    rating: 4.9,
    reviewsCount: 118,
    checkoutUrl:
      "https://whop.com/the-kinship/all-in-one-bundle-all-six-stage-based-courses/",
    courses: COURSES,
    totalPhases: COURSES.reduce((sum, c) => sum + c.phaseCount, 0),
    totalModules: COURSES.reduce((sum, c) => sum + c.moduleCount, 0),
    totalTools: COURSES.reduce((sum, c) => sum + c.toolCount, 0),
    combinedIndividualValue: COURSES.reduce((sum, c) => sum + (c.priceNum || 0), 0),
  };
}
