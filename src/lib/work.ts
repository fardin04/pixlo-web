// Kinds of work, their URLs, and media URL helpers. Safe for browser code.
import type { Mock, Project } from "./types";

// `key` matches services.mock, so each kind of work links to its service page and back.
export const WORK_TYPES: { key: Mock; slug: string; label: string; one: string }[] = [
  { key: "web", slug: "websites", label: "Websites", one: "Website" },
  { key: "reels", slug: "reels", label: "Reels", one: "Reel" },
  { key: "ads", slug: "meta-ads", label: "Meta Ads", one: "Meta Ads campaign" },
  { key: "page", slug: "page-setup", label: "Page setup", one: "Page setup" },
  { key: "content", slug: "posts", label: "Posts & images", one: "Image content" },
];

export const typeOf = (key: string) => WORK_TYPES.find((t) => t.key === key) ?? WORK_TYPES[WORK_TYPES.length - 1];
export const workHref = (p: Pick<Project, "type" | "slug">) => `/work/${typeOf(p.type).slug}/${p.slug}/`;

const isCld = (url: string) => url.includes("res.cloudinary.com/") && url.includes("/upload/");

// Cloudinary images resized and served as WebP/AVIF. Other URLs (e.g. /public files) pass through.
export const img = (url: string, w = 900) => (isCld(url) ? url.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`) : url);

// A frame of a Cloudinary video as its poster image.
export const poster = (video: string, w = 600) =>
  isCld(video) ? video.replace("/upload/", `/upload/so_1,f_auto,q_auto,w_${w}/`).replace(/\.\w+$/, ".jpg") : "";
