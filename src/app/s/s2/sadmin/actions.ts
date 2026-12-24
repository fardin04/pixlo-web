"use server";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { COOKIE, MAX_AGE, createToken } from "@/lib/session";
import { ADMIN } from "@/lib/routes";
import type { FormState, InvoiceItem, ServiceItem } from "@/lib/types";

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

const TABLES = ["services", "packages", "projects", "invoices"];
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

/* ---------- works (projects) ---------- */

const TYPES = ["web", "reels", "ads", "page", "content"];
// Only http(s) links and site paths: these end up in href/src, so no "javascript:" or other schemes.
const link = (v: string) => (/^(https?:\/\/|\/(?!\/))[^\s"'<>]*$/.test(v) ? v : "");
const links = (fd: FormData, k: string) => lines(fd, k).map(link).filter(Boolean);

export async function saveProject(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = int(fd.get("id"));
  const title = str(fd, "title");
  if (!title) return { error: "Title is required." };
  const bad = ["url", "cover", "video"].find((k) => str(fd, k) && !link(lines(fd, k)[0] ?? ""));
  if (bad) return { error: `The ${bad === "url" ? "live link" : bad} must start with https://` };

  // "316 | conversations started" → ["316", "conversations started"]
  const stats = lines(fd, "stats")
    .map((l) => { const [v, ...rest] = l.split("|"); return [v.trim(), rest.join("|").trim()]; })
    .filter(([v, l]) => v && l);
  const p = {
    slug: slugify(str(fd, "slug") || `${str(fd, "client")} ${title}`),
    type: TYPES.includes(str(fd, "type")) ? str(fd, "type") : "content",
    client: str(fd, "client"), summary: str(fd, "summary"), body: str(fd, "body"), period: str(fd, "period"),
    features: JSON.stringify(lines(fd, "features")), stats: JSON.stringify(stats),
    cover: links(fd, "cover")[0] ?? "", images: JSON.stringify(links(fd, "images")), video: links(fd, "video")[0] ?? "", url: link(str(fd, "url")),
    featured: fd.get("featured") === "on", visible: fd.get("visible") === "on",
  };

  return save(
    () =>
      id
        ? sql`update projects set slug = ${p.slug}, type = ${p.type}, client = ${p.client}, title = ${title}, summary = ${p.summary}, body = ${p.body},
              features = ${p.features}, stats = ${p.stats}, period = ${p.period}, cover = ${p.cover}, images = ${p.images}, video = ${p.video},
              url = ${p.url}, featured = ${p.featured}, visible = ${p.visible} where id = ${id}`
        : sql`insert into projects (slug, type, client, title, summary, body, features, stats, period, cover, images, video, url, featured, visible, sort)
              values (${p.slug}, ${p.type}, ${p.client}, ${title}, ${p.summary}, ${p.body}, ${p.features}, ${p.stats}, ${p.period}, ${p.cover},
                      ${p.images}, ${p.video}, ${p.url}, ${p.featured}, ${p.visible}, (select coalesce(max(sort), -1) + 1 from projects))`,
    `${ADMIN}/works/`
  );
}

/* ---------- invoices ---------- */

type InvoiceInput = {
  no?: unknown; client?: unknown; phone?: unknown; date?: unknown; note?: unknown; discount?: unknown; paid?: unknown;
  items?: { title?: unknown; price?: unknown; sale?: unknown; paid?: unknown; hide?: unknown }[];
};
const text = (v: unknown, max = 300) => String(v ?? "").trim().slice(0, max);

// Called straight from the invoice editor. New invoices redirect to their own page; edits return { ok }.
export async function saveInvoice(id: number | null, d: InvoiceInput): Promise<FormState> {
  await requireAdmin();
  const items: InvoiceItem[] = (Array.isArray(d.items) ? d.items : [])
    .map((i) => ({ title: text(i.title), price: int(i.price), sale: int(i.sale), paid: i.paid === true, hide: i.hide === true }))
    .filter((i) => i.title || i.price !== null || i.sale !== null);
  const v = {
    no: text(d.no, 40), client: text(d.client, 120), phone: text(d.phone, 120), note: text(d.note, 1000),
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(d.date)) ? String(d.date) : new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }),
    discount: int(d.discount) ?? 0, paid: int(d.paid) ?? 0, items: JSON.stringify(items),
  };
  if (!v.client && !items.length) return { error: "Add the client's name or at least one item first." };

  if (id) {
    const rows = await sql`update invoices set no = ${v.no}, client = ${v.client}, phone = ${v.phone}, date = ${v.date}, items = ${v.items},
                           discount = ${v.discount}, paid = ${v.paid}, note = ${v.note}, updated_at = now() where id = ${id} returning id`;
    if (!rows.length) return { error: "This invoice was deleted. Copy what you need and make a new one." };
    return { ok: "Saved." };
  }
  const [row] = await sql`insert into invoices (no, client, phone, date, items, discount, paid, note)
                          values (${v.no}, ${v.client}, ${v.phone}, ${v.date}, ${v.items}, ${v.discount}, ${v.paid}, ${v.note}) returning id`;
  redirect(`${ADMIN}/invoices/${row.id}/`);
}

// List page shortcut: received the full amount, so every line is paid.
export async function markPaid(id: number) {
  await requireAdmin();
  const [inv] = await sql`select items from invoices where id = ${id}`;
  if (!inv) return;
  const items = (inv.items as InvoiceItem[]).map((i) => ({ ...i, paid: true }));
  await sql`update invoices set items = ${JSON.stringify(items)}, updated_at = now() where id = ${id}`;
  revalidatePath(`${ADMIN}/invoices/`);
}
