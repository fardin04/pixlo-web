import RowList from "@/components/admin/RowList";
import { requireAdmin } from "@/lib/auth";
import { getServices } from "@/lib/db";
import { priceLabel } from "@/lib/money";
import { ADMIN } from "@/lib/routes";

export default async function ServicesAdmin() {
  await requireAdmin();
  const rows = await getServices(true);
  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Services</h1>
        <a className="btn btn-dark btn-sm" href={`${ADMIN}/services/new/`}>+ New service</a>
      </div>
      <p className="adm-hint">Order here = order on the homepage and rate card.</p>
      <RowList
        table="services"
        rows={rows}
        base={`${ADMIN}/services/`}
        sub={(s) => s.items.map((it) => `${it.name}: ${priceLabel(it.price, it.unit) ?? "ask"}`).join(" · ") || "No prices yet"}
      />
    </>
  );
}
