import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, verifyToken } from "@/lib/session";
import { ADMIN } from "@/lib/routes";

// Call at the top of every admin page, server action and route handler: this is the only login check.
// (No proxy.ts on purpose: its URL matcher is published in a public build file, which would reveal the admin path.)
export async function requireAdmin() {
  if (!(await verifyToken((await cookies()).get(COOKIE)?.value))) redirect(`${ADMIN}/login/`);
}
