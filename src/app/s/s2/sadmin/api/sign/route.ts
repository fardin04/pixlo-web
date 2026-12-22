import { requireAdmin } from "@/lib/auth";
import { signParams } from "@/lib/cloudinary";

// Signs Cloudinary upload-widget requests, so uploads need the admin login and the API secret never reaches the browser.
export async function POST(req: Request) {
  await requireAdmin();
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!secret) return Response.json({ error: "CLOUDINARY_API_SECRET is not set" }, { status: 500 });
  const { paramsToSign } = (await req.json()) as { paramsToSign?: Record<string, unknown> };
  if (!paramsToSign || typeof paramsToSign !== "object") return Response.json({ error: "paramsToSign missing" }, { status: 400 });
  return Response.json({ signature: signParams(paramsToSign, secret) });
}
