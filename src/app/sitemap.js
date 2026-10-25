import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.id}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
  ];
}
