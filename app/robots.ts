import { site } from "@/lib/projects";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site + "/sitemap.xml",
  };
}
