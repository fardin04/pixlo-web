import { move, remove, toggle } from "@/app/s/s2/sadmin/actions";
import { ConfirmButton } from "./AdminForm";

type Row = { id: number; visible: boolean; title?: string; name?: string };

// Sortable list of services, packages or works. `sub` gives the small line under each title.
export default function RowList<T extends Row>({ table, rows, base, sub }: { table: "services" | "packages" | "projects"; rows: T[]; base: string; sub: (r: T) => string }) {
  if (!rows.length) return <p className="adm-hint">Nothing here yet.</p>;
  return (
    <ul className="adm-rows">
      {rows.map((r, i) => (
        <li key={r.id} className={r.visible ? "" : "off"}>
          <span className="adm-order">
            <form action={move.bind(null, table, r.id, -1)}><button disabled={i === 0} aria-label={`Move ${r.title || r.name} up`}>↑</button></form>
            <form action={move.bind(null, table, r.id, 1)}><button disabled={i === rows.length - 1} aria-label={`Move ${r.title || r.name} down`}>↓</button></form>
          </span>
          <a className="adm-row-main" href={`${base}${r.id}/`}>
            <b>{r.title || r.name}</b>
            <small>{sub(r)}</small>
          </a>
          <form action={toggle.bind(null, table, r.id)}>
            <button className={`adm-pill ${r.visible ? "on" : ""}`} title="Click to show or hide on the site">{r.visible ? "Shown" : "Hidden"}</button>
          </form>
          <a className="adm-link" href={`${base}${r.id}/`}>Edit</a>
          <ConfirmButton action={remove.bind(null, table, r.id)} message={`Delete “${r.title || r.name}”? This can't be undone.`}>Delete</ConfirmButton>
        </li>
      ))}
    </ul>
  );
}
