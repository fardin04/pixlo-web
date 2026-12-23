import RowList from "@/components/admin/RowList";
import { requireAdmin } from "@/lib/auth";
import { getProjects } from "@/lib/db";
import { ADMIN } from "@/lib/routes";
import { typeOf } from "@/lib/work";

export default async function WorksAdmin() {
  await requireAdmin();
  const rows = await getProjects(true);
  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Works</h1>
        <div className="adm-head-r">
          <a className="adm-link" href="/work/" target="_blank" rel="noopener">View on site ↗</a>
          <a className="btn btn-dark btn-sm" href={`${ADMIN}/works/new/`}>+ New work</a>
        </div>
      </div>
      <p className="adm-hint">Order here = order on the Work pages. “Featured” works show first on the homepage.</p>
      <RowList
        table="projects"
        rows={rows}
        base={`${ADMIN}/works/`}
        sub={(p) => [typeOf(p.type).one, p.client, p.featured && "★ Featured"].filter(Boolean).join(" · ")}
      />
    </>
  );
}
