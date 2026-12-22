"use client";

import { useEffect, useState, type InputHTMLAttributes } from "react";
import Logo from "@/components/ui/Logo";
import { site } from "@/lib/site";
import { totals, tk } from "@/lib/money";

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

type Item = { id: number; title: string; price: string };
const blank = (): Item => ({ id: Math.random(), title: "", price: "" });
const fmtDate = (d: string) => (d ? new Date(`${d}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");

export default function Invoice() {
  const [client, setClient] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [no, setNo] = useState("");
  const [items, setItems] = useState([blank()]);
  const [discount, setDiscount] = useState("");
  const [advance, setAdvance] = useState("");

  // Set after mount: the page is pre-rendered at build time, so "today" must come from the browser.
  useEffect(() => {
    const d = new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD (toISOString is UTC: wrong day before 6am in Dhaka)
    setDate(d);
    setNo(`PX-${d.replaceAll("-", "")}-01`);
  }, []);

  const t = totals(items, discount, advance);
  const edit = (id: number, k: "title" | "price", v: string) => setItems(items.map((i) => (i.id === id ? { ...i, [k]: v } : i)));
  const rows = items.filter((i) => i.title || Number(i.price));

  return (
    <main className="inv-page">
      <div className="inv-bar no-print">
        <button className="btn btn-dark btn-sm" onClick={() => setItems([...items, blank()])}>+ Add item</button>
        <button className="btn btn-terra btn-sm" onClick={() => window.print()}>Download PDF</button>
        <small>In the print window, choose “Save as PDF”. Nothing on this page is saved.</small>
      </div>

      <article className="inv-sheet">
        <header className="inv-head">
          <div>
            <Logo className="logo-lg" />
            <p className="inv-tag">Digital studio · Bangladesh</p>
          </div>
          <div className="inv-title">
            <h1>Invoice</h1>
            <p>No. <F value={no} set={setNo} aria-label="Invoice number" /></p>
            <p>
              <input type="date" className="inv-in no-print" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" />
              <span className="print-only">{fmtDate(date)}</span>
            </p>
          </div>
        </header>

        <section className="inv-to">
          <small>Billed to</small>
          <F value={client} set={setClient} placeholder="Client name" className="inv-client" aria-label="Client name" />
          <F value={phone} set={setPhone} placeholder="Phone / business (optional)" aria-label="Client phone or business" />
        </section>

        <table className="inv-table">
          <thead>
            <tr><th>#</th><th>Description</th><th>Amount</th><th className="no-print" /></tr>
          </thead>
          <tbody>
            {items.map((i, k) => (
              <tr key={i.id} className={rows.includes(i) ? "" : "no-print"}>
                <td>{String(rows.indexOf(i) + 1 || k + 1).padStart(2, "0")}</td>
                <td><F value={i.title} set={(v) => edit(i.id, "title", v)} placeholder="e.g. Design fee" aria-label="Item title" /></td>
                <td><F type="number" min="0" value={i.price} shown={tk(Number(i.price) || 0)} set={(v) => edit(i.id, "price", v)} placeholder="0" className="num" aria-label="Item price" /></td>
                <td className="no-print">
                  {items.length > 1 && (
                    <button className="inv-x" onClick={() => setItems(items.filter((x) => x.id !== i.id))} aria-label="Remove item">×</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <section className="inv-sum">
          <p><span>Subtotal</span><b>{tk(t.subtotal)}</b></p>
          <p className={Number(discount) ? "" : "no-print"}>
            <span>Discount</span>
            <b>− <F type="number" min="0" value={discount} shown={tk(Number(discount) || 0)} set={setDiscount} placeholder="0" className="num" aria-label="Discount" /></b>
          </p>
          <p className="inv-total"><span>Total</span><b>{tk(t.total)}</b></p>
          <p className={Number(advance) ? "" : "no-print"}>
            <span>Advance paid</span>
            <b>− <F type="number" min="0" value={advance} shown={tk(t.paid)} set={setAdvance} placeholder="0 (optional)" className="num" aria-label="Advance paid" /></b>
          </p>
          {Number(advance) > 0 && <p className="inv-due"><span>Total due</span><b>{tk(t.due)}</b></p>}
        </section>

        <footer className="inv-foot">
          <p><b>Payment:</b> {site.payments.join(", ")}</p>
          <p>{site.email} · +{site.whatsapp} · {site.facebookHandle}</p>
          <p className="inv-thanks">Thank you for working with {site.name}!</p>
        </footer>
      </article>
    </main>
  );
}
