import type { MetadataRoute } from "next";
import { site } from "@/components/site-config";
import { projects } from "@/components/works-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/works`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projects
      .filter((project) => project.hasCaseStudy)
      .map((project) => ({
        url: `${baseUrl}/works/${project.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
