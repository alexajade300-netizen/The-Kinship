import { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { SPECIALIZED_PROGRAMS } from "@/data/specializedPrograms";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kinshipeducation.com";

  const staticPages = [
    "",
    "/all-in-one-bundle",
    "/courses",
    "/our-approach",
    "/faq",
    "/educational-disclaimer",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const specializedPages = SPECIALIZED_PROGRAMS.map((program) => ({
    url: `${baseUrl}/programs/${program.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const coursePages = COURSES.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...specializedPages, ...coursePages];
}
