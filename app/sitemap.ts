import type { MetadataRoute } from "next";
import { projects } from "@/lib/content/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map(({ slug }) => `/work/${slug}`), "/privacy", "/terms", "/cookies"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
