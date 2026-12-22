import { createHash } from "node:crypto";

// Cloudinary request signature: params sorted by key as "k=v" joined with "&", then the API secret, SHA-1 hex.
// Same as cloudinary.utils.api_sign_request, without the extra package.
export function signParams(params: Record<string, unknown>, secret: string): string {
  const toSign = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== null && params[k] !== "")
    .sort()
    .map((k) => `${k}=${Array.isArray(params[k]) ? (params[k] as unknown[]).join(",") : params[k]}`)
    .join("&");
  return createHash("sha1").update(toSign + secret).digest("hex");
}
