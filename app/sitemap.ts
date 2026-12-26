import type { MetadataRoute } from "next";
import { projects } from "@/data";
import { buildCanonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/projects", "/resume", "/contact"].map(
    (route) => ({
      url: buildCanonicalUrl(route),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
    }),
  );

  const projectRoutes = projects
    .filter((project) => project.caseStudyAllowed)
    .map((project) => ({
      url: buildCanonicalUrl(`/projects/${project.slug}`),
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.7 : 0.6,
    }));

  return [...staticRoutes, ...projectRoutes];
}
