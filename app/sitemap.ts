import type { MetadataRoute } from "next";
import { site, projects } from "@/lib/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site },
    ...projects.map((p) => ({ url: site + "/projects/" + p.slug })),
  ];
}
