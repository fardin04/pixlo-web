"use server";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { COOKIE, MAX_AGE, createToken } from "@/lib/session";
import { ADMIN } from "@/lib/routes";
import type { FormState, ServiceItem } from "@/lib/types";

/* ---------- login ---------- */

const sha = (s: unknown) => createHash("sha256").update(String(s ?? "")).digest();
const same = (a: unknown, b: unknown) => timingSafeEqual(sha(a), sha(b));

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !SESSION_SECRET) return { error: "Admin login is not set up: add ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  await sql`delete from login_fails where at < now() - interval '1 day'`;
  const [{ n }] = await sql`select count(*)::int as n from login_fails where ip = ${ip} and at > now() - interval '15 minutes'`;
  if (n >= 5) return { error: "Too many wrong tries. Wait 15 minutes and try again." };

  // Both compared every time, so the response time doesn't reveal which one was wrong.
  const emailOk = same(String(fd.get("email")).trim().toLowerCase(), ADMIN_EMAIL.trim().toLowerCase());
  const passwordOk = same(fd.get("password"), ADMIN_PASSWORD);
  if (!emailOk || !passwordOk) {
    await sql`insert into login_fails (ip) values (${ip})`;
    return { error: "Wrong email or password." };
  }
  await sql`delete from login_fails where ip = ${ip}`;
  (await cookies()).set(COOKIE, await createToken(), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: MAX_AGE,
  });
  redirect(`${ADMIN}/`);
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect(`${ADMIN}/login/`);
}

/* ---------- helpers ---------- */

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const lines = (fd: FormData, k: string) => str(fd, k).split("\n").map((s) => s.trim()).filter(Boolean);
// "৳1,500" or "1500" → 1500; empty → null ("Message for price")
const int = (v: unknown) => {
  const d = String(v ?? "").replace(/[^\d]/g, "");
  return d ? Number(d) : null;
};
const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `item-${Date.now().toString(36)}`;

const TABLES = ["services", "packages"];
const table = (t: string) => {
  if (!TABLES.includes(t)) throw new Error("Unknown table");
  return t;
};

// Every public page reads this data, so refresh them all after any change.
const refresh = () => revalidatePath("/", "layout");

async function save(run: () => Promise<unknown>, back: string): Promise<FormState> {
  try {
    await run();
  } catch (e) {
    if ((e as { code?: string })?.code === "23505") return { error: "That URL name (slug) is already used. Choose another one." };
    throw e;
  }
  refresh();
  redirect(back);
}

/* ---------- lists: reorder, show/hide, delete ---------- */

export async function move(t: string, id: number, dir: number) {
  await requireAdmin();
  const ids = ((await sql.query(`select id from ${table(t)} order by sort, id`)) as { id: number }[]).map((r) => r.id);
  const i = ids.indexOf(id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  await sql.query(`update ${table(t)} set sort = array_position($1::int[], id)`, [ids]);
  refresh();
}

export async function toggle(t: string, id: number) {
  await requireAdmin();
  await sql.query(`update ${table(t)} set visible = not visible where id = $1`, [id]);
  refresh();
}

export async function remove(t: string, id: number) {
  await requireAdmin();
  await sql.query(`delete from ${table(t)} where id = $1`, [id]);
  refresh();
}

/* ---------- services ---------- */

const MOCKS = ["page", "content", "reels", "ads", "web"];

export async function saveService(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = int(fd.get("id"));
  const title = str(fd, "title");
  if (!title) return { error: "Title is required." };

  const [prices, units, times, hides] = ["item_price", "item_unit", "item_time", "item_hide"].map((k) => fd.getAll(k));
  const items: ServiceItem[] = fd
    .getAll("item_name")
    .map((n, i) => ({ name: String(n).trim(), price: int(prices[i]), unit: String(units[i] ?? "").trim(), time: String(times[i] ?? "").trim(), hide: hides[i] === "1" }))
    .filter((it) => it.name);

  const s = {
    slug: slugify(str(fd, "slug") || title),
    mock: MOCKS.includes(str(fd, "mock")) ? str(fd, "mock") : "web",
    bn: str(fd, "bn"), blurb: str(fd, "blurb"), note: str(fd, "note"), time: str(fd, "time"), revisions: str(fd, "revisions"),
    items: JSON.stringify(items), includes: JSON.stringify(lines(fd, "includes")), details: JSON.stringify(lines(fd, "details")),
    visible: fd.get("visible") === "on",
  };

  return save(
    () =>
      id
        ? sql`update services set slug = ${s.slug}, mock = ${s.mock}, title = ${title}, bn = ${s.bn}, blurb = ${s.blurb}, items = ${s.items},
              includes = ${s.includes}, details = ${s.details}, note = ${s.note}, time = ${s.time}, revisions = ${s.revisions}, visible = ${s.visible}
              where id = ${id}`
        : sql`insert into services (slug, mock, title, bn, blurb, items, includes, details, note, time, revisions, visible, sort)
              values (${s.slug}, ${s.mock}, ${title}, ${s.bn}, ${s.blurb}, ${s.items}, ${s.includes}, ${s.details}, ${s.note}, ${s.time},
                      ${s.revisions}, ${s.visible}, (select coalesce(max(sort), -1) + 1 from services))`,
    `${ADMIN}/services/`
  );
}

/* ---------- packages ---------- */

export async function savePackage(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = int(fd.get("id"));
  const name = str(fd, "name");
  if (!name) return { error: "Name is required." };
  const price = int(fd.get("price"));
  const worth = int(fd.get("worth"));
  if (price !== null && worth !== null && worth < price) return { error: "“Separate value” should be higher than the package price." };

  const p = {
    slug: slugify(str(fd, "slug") || name), tag: str(fd, "tag"), blurb: str(fd, "blurb"), per: str(fd, "per"),
    hide: fd.get("hide") === "on", featured: fd.get("featured") === "on", visible: fd.get("visible") === "on",
    items: JSON.stringify(lines(fd, "items")),
  };

  return save(
    () =>
      id
        ? sql`update packages set slug = ${p.slug}, name = ${name}, tag = ${p.tag}, blurb = ${p.blurb}, price = ${price}, worth = ${worth},
              per = ${p.per}, hide = ${p.hide}, featured = ${p.featured}, items = ${p.items}, visible = ${p.visible} where id = ${id}`
        : sql`insert into packages (slug, name, tag, blurb, price, worth, per, hide, featured, items, visible, sort)
              values (${p.slug}, ${name}, ${p.tag}, ${p.blurb}, ${price}, ${worth}, ${p.per}, ${p.hide}, ${p.featured}, ${p.items},
                      ${p.visible}, (select coalesce(max(sort), -1) + 1 from packages))`,
    `${ADMIN}/packages/`
  );
}

/* ---------- rate card text ---------- */

export async function saveRateCard(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = {
    offer_on: fd.get("offer_on") === "on",
    ...Object.fromEntries(
      ["lead", "intro", "capacity", "offer_title", "offer_text", "offer_note", "timeline_note", "rush_note", "revision_note"].map((k) => [k, str(fd, k)])
    ),
    ...Object.fromEntries(["steps", "payment", "expect"].map((k) => [k, lines(fd, k)])),
  };
  await sql`insert into settings (key, value) values ('ratecard', ${JSON.stringify(v)})
            on conflict (key) do update set value = excluded.value`;
  refresh();
  return { ok: "Saved. The rate card is updated." };
}
