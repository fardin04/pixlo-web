import { ConfirmButton } from "@/components/admin/AdminForm";
import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { invoiceStatus, statusLabel, tk, totals, type InvoiceStatus } from "@/lib/money";
import { ADMIN } from "@/lib/routes";
import { markPaid, remove } from "../../actions";
import type { Invoice } from "@/lib/types";

const FILTERS: [InvoiceStatus | "", string][] = [["", "All"], ["unpaid", "Unpaid"], ["partial", "Partly paid"], ["paid", "Paid"]];

export default async function InvoicesAdmin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status = "" } = await searchParams;
  const rows = (await sql`select id, no, client, phone, to_char(date, 'YYYY-MM-DD') as date, items, discount, paid
                          from invoices order by date desc, id desc`) as Invoice[];
  const all = rows.map((r) => {
    const t = totals(r.items, r.discount, r.paid);
    return { ...r, t, st: invoiceStatus(t) };
  });
  const list = status ? all.filter((r) => r.st === status) : all;
  const sum = (k: "total" | "paid" | "due") => tk(all.reduce((s, r) => s + r.t[k], 0));
  const base = `${ADMIN}/invoices/`;

  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Invoices</h1>
        <a className="btn btn-dark btn-sm" href={`${base}new/`}>+ New invoice</a>
      </div>

      <div className="adm-sums">
        <p><small>Billed</small><b>{sum("total")}</b></p>
        <p><small>Received</small><b>{sum("paid")}</b></p>
        <p className="due"><small>Still due</small><b>{sum("due")}</b></p>
      </div>

      <nav className="adm-filter" aria-label="Filter by status">
        {FILTERS.map(([k, label]) => (
          <a key={k} href={k ? `${base}?status=${k}` : base} aria-current={status === k ? "page" : undefined}>
            {label} <small>{k ? all.filter((r) => r.st === k).length : all.length}</small>
          </a>
        ))}
      </nav>

      {list.length ? (
        <ul className="adm-rows">
          {list.map((r) => (
            <li key={r.id}>
              <a className="adm-row-main" href={`${base}${r.id}/`}>
                <b>{r.client || "No name"} · {tk(r.t.total)}</b>
                <small>{r.no} · {r.date}{r.st === "partial" ? ` · ${tk(r.t.due)} due` : ""}</small>
              </a>
              <span className={`adm-pill st-${r.st}`}>{statusLabel[r.st]}</span>
              {r.st !== "paid" && r.t.total > 0 && (
                <form action={markPaid.bind(null, r.id)}><button className="adm-link">Mark paid</button></form>
              )}
              <a className="adm-link" href={`${base}${r.id}/`}>Edit</a>
              <ConfirmButton action={remove.bind(null, "invoices", r.id)} message={`Delete invoice ${r.no} for ${r.client || "no name"}? This can't be undone.`}>Delete</ConfirmButton>
            </li>
          ))}
        </ul>
      ) : (
        <p className="adm-hint">{all.length ? "No invoices with this status." : "No invoices yet. Make your first one."}</p>
      )}
    </>
  );
}
