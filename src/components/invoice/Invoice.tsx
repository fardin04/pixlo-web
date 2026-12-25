"use client";

import { useEffect, useState, useTransition, type InputHTMLAttributes } from "react";
import Logo from "@/components/ui/Logo";
import { site } from "@/lib/site";
import { invoiceStatus, lineAmount, lineReal, statusLabel, tk, totals } from "@/lib/money";
import { saveInvoice } from "@/app/s/s2/sadmin/actions";
import type { FormState, Invoice as Saved } from "@/lib/types";

// Input on screen, plain text in the PDF (inputs clip long text and show placeholders when printed).
type FProps = Omit<InputHTMLAttributes<HTMLInputElement>, "value"> & { value: string; set: (v: string) => void; shown?: string };

function F({ value, set, shown = value, className = "", ...p }: FProps) {
  return (
    <>
      <input className={`inv-in no-print ${className}`} value={value} onChange={(e) => set(e.target.value)} {...p} />
      <span className={`print-only ${className}`}>{shown}</span>
    </>
  );
}

type Item = { id: number; title: string; price: string; sale: string; paid: boolean; hide: boolean };
const blank = (): Item => ({ id: Math.random(), title: "", price: "", sale: "", paid: false, hide: false });
const s = (v: number | null | undefined) => (v || v === 0 ? String(v) : "");
const fmtDate = (d: string) => (d ? new Date(`${d}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");

// `saved` is the invoice from the database (id null = new). Everything is kept as strings while editing.
export default function Invoice({ saved, back }: { saved: Omit<Saved, "id"> & { id: number | null }; back: string }) {
  const [no, setNo] = useState(saved.no);
  const [date, setDate] = useState(saved.date);
  const [client, setClient] = useState(saved.client);
  const [phone, setPhone] = useState(saved.phone);
  const [items, setItems] = useState<Item[]>(saved.items.length ? saved.items.map((i) => ({ id: Math.random(), title: i.title, price: s(i.price), sale: s(i.sale), paid: !!i.paid, hide: !!i.hide })) : [blank()]);
  const [discount, setDiscount] = useState(s(saved.discount || null));
  const [paid, setPaid] = useState(s(saved.paid || null));
  const [note, setNote] = useState(saved.note);
  const [showSaved, setShowSaved] = useState(false); // print option only, not stored with the invoice
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<FormState>(null);
  const [saving, start] = useTransition();

  // Any edit marks the invoice unsaved; closing the tab then asks first, so typed work isn't lost.
  const ch = <T,>(set: (v: T) => void) => (v: T) => (set(v), setDirty(true), setMsg(null));
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  // The whole invoice decides the status; the sheet (= the PDF) counts only the lines ticked for the PDF.
  const all = totals(items, discount, paid);
  const status = invoiceStatus(all);
  const t = totals(items.filter((i) => !i.hide), discount, paid);
  const edit = (id: number, p: Partial<Item>) => ch(setItems)(items.map((i) => (i.id === id ? { ...i, ...p } : i)));
  const rows = items.filter((i) => !i.hide && (i.title || Number(i.price) || Number(i.sale)));

  const save = (over: { items?: Item[] } = {}) =>
    start(async () => {
      const r = await saveInvoice(saved.id, { no, date, client, phone, note, discount, paid, items: over.items ?? items });
      setMsg(r);
      if (r?.ok) setDirty(false);
    });

  return (
    <div className="inv-page">
      <div className="inv-bar no-print">
        <a className="adm-link" href={back} onClick={(e) => dirty && !confirm("Leave without saving?") && e.preventDefault()}>← All invoices</a>
        <span className={`adm-pill st-${status}`}>{statusLabel[status]}</span>
        <span className="inv-bar-r">
          <button className="btn btn-ghost btn-sm" onClick={() => ch(setItems)([...items, blank()])}>+ Add item</button>
          {status !== "paid" && all.total > 0 && (
            <button className="btn btn-ghost btn-sm" disabled={saving} onClick={() => { const v = items.map((i) => ({ ...i, paid: true })); setItems(v); save({ items: v }); }}>Mark all paid</button>
          )}
          <button className="btn btn-dark btn-sm" disabled={saving} onClick={() => save()}>{saving ? "Saving…" : dirty || !saved.id ? "Save" : "Saved ✓"}</button>
          <button className="btn btn-terra btn-sm" onClick={() => window.print()}>Download PDF</button>
        </span>
        {msg?.error && <p className="adm-msg err" role="alert">{msg.error}</p>}
        {msg?.ok && <p className="adm-msg ok" role="status">{msg.ok}</p>}
        <small>Tick the lines to put in the PDF, then choose “Save as PDF” in the print window. Save first to keep your changes.</small>
      </div>

      <article className="inv-sheet">
        {invoiceStatus(t) === "paid" && <span className="inv-stamp" aria-hidden="true">Paid</span>}
        <header className="inv-head">
          <div>
            <Logo className="logo-lg" />
            <p className="inv-tag">Digital studio · Bangladesh</p>
          </div>
          <div className="inv-title">
            <h1>Invoice</h1>
            <p>No. <F value={no} set={ch(setNo)} aria-label="Invoice number" /></p>
            <p>
              <input type="date" className="inv-in no-print" value={date} onChange={(e) => ch(setDate)(e.target.value)} aria-label="Date" />
              <span className="print-only">{fmtDate(date)}</span>
            </p>
          </div>
        </header>

        <section className="inv-to">
          <small>Billed to</small>
          <F value={client} set={ch(setClient)} placeholder="Client name" className="inv-client" aria-label="Client name" />
          <F value={phone} set={ch(setPhone)} placeholder="Phone / business (optional)" aria-label="Client phone or business" />
        </section>

        <table className="inv-table">
          <thead>
            <tr><th>#</th><th>Description</th><th>Real price</th><th>Discount price</th><th className="no-print" /></tr>
          </thead>
          <tbody>
            {items.map((i) => {
              const real = lineReal(i);
              const amt = lineAmount(i);
              const no = rows.indexOf(i) + 1;
              return (
                <tr key={i.id} className={`${no ? "" : "no-print"} ${i.hide ? "inv-off" : ""}`}>
                  <td>
                    <input type="checkbox" className="no-print" checked={!i.hide} onChange={(e) => edit(i.id, { hide: !e.target.checked })} aria-label="Show this line in the PDF" />{" "}
                    {no ? String(no).padStart(2, "0") : "–"}
                  </td>
                  <td><F value={i.title} set={(v) => edit(i.id, { title: v })} placeholder="e.g. Design fee" aria-label="Item title" /></td>
                  <td><F type="number" min="0" step="1" value={i.price} shown={tk(real)} set={(v) => edit(i.id, { price: v })} placeholder="0" className="num" aria-label="Real price" /></td>
                  <td>
                    <F type="number" min="0" step="1" value={i.sale} shown={real > amt ? tk(amt) : "–"} set={(v) => edit(i.id, { sale: v })} placeholder="–" className="num" aria-label="Discount price (optional)" />
                    {i.paid && <small className="print-only inv-line-paid">Paid</small>}
                  </td>
                  <td className="no-print inv-acts">
                    <button className={`adm-pill ${i.paid ? "on" : ""}`} aria-pressed={i.paid} onClick={() => edit(i.id, { paid: !i.paid })}>{i.paid ? "Paid" : "Unpaid"}</button>
                    {items.length > 1 && (
                      <button className="inv-x" onClick={() => ch(setItems)(items.filter((x) => x.id !== i.id))} aria-label="Remove item">×</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <section className="inv-sum">
          {t.real > t.subtotal && <p><span>Real price</span><b>{tk(t.real)}</b></p>}
          {t.real > t.subtotal && <p><span>Discount</span><b>− {tk(t.real - t.subtotal)}</b></p>}
          <p><span>Subtotal</span><b>{tk(t.subtotal)}</b></p>
          <p className={Number(discount) ? "" : "no-print"}>
            <span>Extra discount</span>
            <b>− <F type="number" min="0" step="1" value={discount} shown={tk(Number(discount) || 0)} set={ch(setDiscount)} placeholder="0" className="num" aria-label="Extra discount" /></b>
          </p>
          <p className="inv-total"><span>Total</span><b>{tk(t.total)}</b></p>
          {t.saved > 0 && (
            <p className={`inv-saved ${showSaved ? "" : "no-print"}`}>
              <label><input type="checkbox" className="no-print" checked={showSaved} onChange={(e) => setShowSaved(e.target.checked)} aria-label="Show “You save” in the PDF" /> You save</label>
              <b>{tk(t.saved)}</b>
            </p>
          )}
          <p className="no-print">
            <span>Advance / part payment</span>
            <b>− <input className="inv-in num" type="number" min="0" step="1" value={paid} onChange={(e) => ch(setPaid)(e.target.value)} placeholder="0" aria-label="Advance or part payment" /></b>
          </p>
          {t.paid > 0 && <p><span>Paid</span><b>− {tk(t.paid)}</b></p>}
          {t.paid > 0 && <p className="inv-due"><span>{t.due ? "Total due" : "Fully paid"}</span><b>{tk(t.due)}</b></p>}
        </section>

        <section className={`inv-note ${note ? "" : "no-print"}`}>
          <textarea className="inv-in no-print" rows={2} value={note} onChange={(e) => ch(setNote)(e.target.value)} placeholder="Note on the invoice (optional): delivery date, what's next…" aria-label="Note" />
          <p className="print-only">{note}</p>
        </section>

        <footer className="inv-foot">
          <p><b>Payment:</b> {site.payments.join(", ")}</p>
          <p>{site.email} · +{site.whatsapp} · {site.facebookHandle}</p>
          <p className="inv-thanks">Thank you for working with {site.name}!</p>
        </footer>
      </article>
    </div>
  );
}
