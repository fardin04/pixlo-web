import { notFound } from "next/navigation";
import Invoice from "@/components/invoice/Invoice";
import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { ADMIN } from "@/lib/routes";
import type { Invoice as Saved } from "@/lib/types";
import "../invoice.css";

export const metadata = { title: "Invoice" };

export default async function EditInvoice({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  let saved: Omit<Saved, "id"> & { id: number | null };

  if (id === "new") {
    // Next number for today: PX-20261223-01, -02, …
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
    const prefix = `PX-${today.replaceAll("-", "")}-`;
    const [{ n }] = await sql`select count(*)::int as n from invoices where no like ${`${prefix}%`}`;
    saved = { id: null, no: `${prefix}${String(n + 1).padStart(2, "0")}`, client: "", phone: "", date: today, items: [], discount: 0, paid: 0, note: "" };
  } else {
    const [row] = await sql`select id, no, client, phone, to_char(date, 'YYYY-MM-DD') as date, items, discount, paid, note
                            from invoices where id = ${Number(id) || 0}`;
    if (!row) notFound();
    saved = row as Saved;
  }
  return <Invoice key={saved.id ?? "new"} saved={saved} back={`${ADMIN}/invoices/`} />;
}
