// Admin session token "<expiry ms>.<hmac hex>", signed with SESSION_SECRET (Web Crypto HMAC-SHA256).
export const COOKIE = "pixlo_admin";
export const MAX_AGE = 7 * 86400; // seconds

const enc = new TextEncoder();
const key = () =>
  crypto.subtle.importKey("raw", enc.encode(process.env.SESSION_SECRET!), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export async function createToken() {
  const exp = String(Date.now() + MAX_AGE * 1000);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", await key(), enc.encode(exp)));
  return `${exp}.${Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!process.env.SESSION_SECRET) return false;
  const [exp, hex] = String(token || "").split(".");
  if (!/^\d+$/.test(exp ?? "") || Number(exp) < Date.now() || !/^[0-9a-f]{64}$/.test(hex ?? "")) return false;
  const mac = Uint8Array.from(hex.match(/../g)!, (h) => parseInt(h, 16));
  return crypto.subtle.verify("HMAC", await key(), mac, enc.encode(exp)); // constant-time compare
}
