import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getProjects, getServices } from "@/lib/db";
import { WORK_TYPES, workHref } from "@/lib/work";

export const revalidate = 3600; // new services and projects appear within an hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const page = (path: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({ url: `${site.url}${path}`, lastModified: new Date(), priority });
  return [
    page("/", 1),
    ...["/services/", "/work/", "/packages/", "/about/", "/contact/"].map((p) => page(p, 0.8)),
    ...services.map((s) => page(`/services/${s.slug}/`, 0.8)),
    ...WORK_TYPES.filter((t) => projects.some((p) => p.type === t.key)).map((t) => page(`/work/${t.slug}/`)),
    ...projects.map((p) => page(workHref(p), 0.6)),
    page("/privacy-policy/", 0.3),
  ];
}
