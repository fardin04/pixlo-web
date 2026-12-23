import { requireAdmin } from "@/lib/auth";
import { getPackages, getProjects, getServices, sql } from "@/lib/db";
import { invoiceStatus, tk, totals } from "@/lib/money";
import { ADMIN, RATE_CARD } from "@/lib/routes";
import type { Invoice } from "@/lib/types";

export default async function Dashboard() {
  await requireAdmin();
  const [services, packages, projects, invoices] = await Promise.all([
    getServices(true), getPackages(true), getProjects(true),
    sql`select items, discount, paid from invoices`.then((r) => r as Pick<Invoice, "items" | "discount" | "paid">[]),
  ]);
  const open = invoices.map((i) => totals(i.items, i.discount, i.paid)).filter((t) => invoiceStatus(t) !== "paid");
  const due = open.reduce((s, t) => s + t.due, 0);
  const cards = [
    { href: `${ADMIN}/works/`, t: "Works", d: `${projects.length} projects · reels, websites, ads, page setups, images` },
    { href: `${ADMIN}/invoices/`, t: "Invoices", d: `${invoices.length} invoices · ${open.length} not fully paid${due ? ` · ${tk(due)} due` : ""}` },
    { href: `${ADMIN}/services/`, t: "Services", d: `${services.length} services · prices, delivery, what's included` },
    { href: `${ADMIN}/packages/`, t: "Packages", d: `${packages.length} packages · bundles shown on the site and rate card` },
    { href: `${ADMIN}/rate-card/`, t: "Rate card", d: "Intro, offer, payment terms and quote steps" },
  ];
  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Dashboard</h1>
        <div className="adm-head-r">
          <a className="btn btn-dark btn-sm" href={`${ADMIN}/invoices/new/`}>+ New invoice</a>
          <a className="btn btn-ghost btn-sm" href={RATE_CARD} target="_blank" rel="noopener">Open rate card ↗</a>
        </div>
      </div>
      <div className="adm-cards">
        {cards.map((c) => (
          <a className="adm-card" key={c.href} href={c.href}>
            <b>{c.t}</b>
            <span>{c.d}</span>
          </a>
        ))}
      </div>
    </>
  );
}
