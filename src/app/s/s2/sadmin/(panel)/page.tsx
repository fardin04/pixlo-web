import { requireAdmin } from "@/lib/auth";
import { getPackages, getServices } from "@/lib/db";
import { ADMIN, RATE_CARD } from "@/lib/routes";

export default async function Dashboard() {
  await requireAdmin();
  const [services, packages] = await Promise.all([getServices(true), getPackages(true)]);
  const cards = [
    { href: `${ADMIN}/services/`, t: "Services", d: `${services.length} services · prices, delivery, what's included` },
    { href: `${ADMIN}/packages/`, t: "Packages", d: `${packages.length} packages · bundles shown on the homepage and rate card` },
    { href: `${ADMIN}/rate-card/`, t: "Rate card", d: "Intro, offer, payment terms and quote steps" },
  ];
  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Dashboard</h1>
        <a className="btn btn-ghost btn-sm" href={RATE_CARD} target="_blank" rel="noopener">Open rate card ↗</a>
      </div>
      <div className="adm-cards">
        {cards.map((c) => (
          <a className="adm-card" key={c.href} href={c.href}>
            <b>{c.t}</b>
            <span>{c.d}</span>
          </a>
        ))}
      </div>
      <p className="adm-hint">Coming next: works &amp; case studies, clients and invoices.</p>
    </>
  );
}
