import { COURSES, CourseData } from "@/data/courses";

export interface AllInOneBundleConfig {
  /**
   * Configure the live bundle price (for example, "$399") and checkout URL
   * once configured. Leave empty ("") so pricing or links are never invented.
   */
  bundlePrice: string;
  checkoutUrl: string;
}

export const ALL_IN_ONE_BUNDLE_CONFIG: AllInOneBundleConfig = {
  bundlePrice: "",
  checkoutUrl: "",
};

export interface BundleCollectionSummary {
  courses: CourseData[];
  courseCount: number;
  totalPhases: number;
  totalModules: number;
  totalTools: number;
  combinedIndividualValue: number;
}

export function getAllInOneBundleSummary(): BundleCollectionSummary {
  return {
    courses: COURSES,
    courseCount: COURSES.length,
    totalPhases: COURSES.reduce((sum, course) => sum + course.phaseCount, 0),
    totalModules: COURSES.reduce((sum, course) => sum + course.moduleCount, 0),
    totalTools: COURSES.reduce((sum, course) => sum + course.toolCount, 0),
    combinedIndividualValue: COURSES.reduce(
      (sum, course) => sum + (course.priceNum || 0),
      0
    ),
  };
}
