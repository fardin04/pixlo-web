import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return [
    { url: `${site.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/privacy-policy/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
