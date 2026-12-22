import RowList from "@/components/admin/RowList";
import { requireAdmin } from "@/lib/auth";
import { getPackages } from "@/lib/db";
import { priceLabel } from "@/lib/money";
import { ADMIN } from "@/lib/routes";

export default async function PackagesAdmin() {
  await requireAdmin();
  const rows = await getPackages(true);
  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Packages</h1>
        <a className="btn btn-dark btn-sm" href={`${ADMIN}/packages/new/`}>+ New package</a>
      </div>
      <p className="adm-hint">Order here = order on the homepage and rate card.</p>
      <RowList
        table="packages"
        rows={rows}
        base={`${ADMIN}/packages/`}
        sub={(p) =>
          [priceLabel(p.price, p.per) ?? "Message for price", p.hide && "price on rate card only", p.featured && "★ most popular"].filter(Boolean).join(" · ")
        }
      />
    </>
  );
}
