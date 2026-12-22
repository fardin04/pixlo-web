"use client";
import { startTransition, useActionState, useState, type FormEvent, type ReactNode } from "react";
import type { FormState, ServiceItem } from "@/lib/types";

type Action = (state: FormState, fd: FormData) => Promise<FormState>;

// A form for a server action that returns { error } or { ok }, or redirects when done.
// Submitted via onSubmit, not action=: React clears action forms after every run, which would wipe the edits on an error.
export default function AdminForm({ action, children, submit = "Save" }: { action: Action; children: ReactNode; submit?: string }) {
  const [state, run, pending] = useActionState<FormState, FormData>(action, null);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => run(fd));
  };
  return (
    <form onSubmit={send} className="adm-form">
      {children}
      <div className="adm-save">
        <button className="btn btn-terra btn-sm" disabled={pending}>{pending ? "Saving…" : submit}</button>
        {state?.error && <p className="adm-msg err" role="alert">{state.error}</p>}
        {state?.ok && !pending && <p className="adm-msg ok" role="status">{state.ok}</p>}
      </div>
    </form>
  );
}

// Price rows of a service. Plain inputs with repeated names; the action reads them with getAll().
type Row = Omit<ServiceItem, "price"> & { key: number; price: number | string | null };

export function ItemsEditor({ items }: { items: ServiceItem[] }) {
  const blank = (): Row => ({ key: Math.random(), name: "", price: "", unit: "", time: "", hide: false });
  const [rows, setRows] = useState<Row[]>(() => (items.length ? items : [blank()]).map((it) => ({ ...blank(), ...it, key: Math.random() })));
  const swap = (i: number, j: number) => setRows((r) => (j < 0 || j >= r.length ? r : r.map((x, k) => (k === i ? r[j] : k === j ? r[i] : x))));

  return (
    <div className="adm-items">
      <div className="adm-items-head" aria-hidden="true">
        <span>Item</span><span>Price ৳</span><span>After price</span><span>Delivery</span><span>Show price</span><span />
      </div>
      {rows.map((r, i) => (
        <div className="adm-item" key={r.key}>
          <input name="item_name" defaultValue={r.name} placeholder="e.g. Post design" aria-label="Item name" />
          <input name="item_price" defaultValue={r.price ?? ""} inputMode="numeric" placeholder="empty = ask" aria-label="Price in taka" />
          <input name="item_unit" defaultValue={r.unit} placeholder="optional" aria-label="Text after price, like / post" />
          <input name="item_time" defaultValue={r.time} placeholder="1–2 days" aria-label="Delivery time" />
          <select name="item_hide" defaultValue={r.hide ? "1" : ""} aria-label="Where the price shows">
            <option value="">Everywhere</option>
            <option value="1">Rate card only</option>
          </select>
          <span className="adm-item-btns">
            <button type="button" onClick={() => swap(i, i - 1)} aria-label="Move up">↑</button>
            <button type="button" onClick={() => swap(i, i + 1)} aria-label="Move down">↓</button>
            <button type="button" onClick={() => setRows(rows.filter((x) => x.key !== r.key))} aria-label="Remove item">×</button>
          </span>
        </div>
      ))}
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRows([...rows, blank()])}>+ Add price row</button>
    </div>
  );
}

export function ConfirmButton({ action, children, message = "Delete this? This can't be undone." }: { action: () => Promise<void>; children: ReactNode; message?: string }) {
  return (
    <form action={action} onSubmit={(e) => confirm(message) || e.preventDefault()}>
      <button className="adm-link danger">{children}</button>
    </form>
  );
}
