import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { savePackage } from "../../../actions";
import type { Package } from "@/lib/types";
import { ADMIN } from "@/lib/routes";

const empty: Omit<Package, "id" | "sort"> & { id?: number } = { name: "", slug: "", tag: "", blurb: "", price: null, worth: null, per: "one time", hide: false, featured: false, items: [], visible: true };

export default async function EditPackage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const p = id === "new" ? empty : ((await sql`select * from packages where id = ${Number(id) || 0}`)[0] as Package | undefined);
  if (!p) notFound();

  return (
    <>
      <div className="adm-head">
        <h1 className="h3">{p.id ? `Edit: ${p.name}` : "New package"}</h1>
        <a className="adm-link" href={`${ADMIN}/packages/`}>← All packages</a>
      </div>
      <AdminForm action={savePackage}>
        <input type="hidden" name="id" value={p.id ?? ""} />
        <div className="adm-grid">
          <label className="adm-field"><span>Name *</span><input name="name" defaultValue={p.name} required /></label>
          <label className="adm-field"><span>Label <small>small tag on the card</small></span><input name="tag" defaultValue={p.tag} placeholder="Go online" /></label>
          <label className="adm-field">
            <span>Package price ৳ <small>empty = “Message for price”</small></span>
            <input name="price" defaultValue={p.price ?? ""} inputMode="numeric" placeholder="2800" />
          </label>
          <label className="adm-field">
            <span>Separate value ৳ <small>shown crossed out, with the saving</small></span>
            <input name="worth" defaultValue={p.worth ?? ""} inputMode="numeric" placeholder="3200" />
          </label>
          <label className="adm-field"><span>After price</span><input name="per" defaultValue={p.per} placeholder="one time  or  / month" /></label>
          <label className="adm-field"><span>URL name (slug)</span><input name="slug" defaultValue={p.slug} placeholder="made from the name if empty" /></label>
          <label className="adm-field full">
            <span>What's inside <small>one per line</small></span>
            <textarea name="items" rows={5} defaultValue={p.items.join("\n")} />
          </label>
          <label className="adm-field full"><span>Short description <small>optional</small></span><textarea name="blurb" rows={2} defaultValue={p.blurb} /></label>
          <label className="adm-check"><input type="checkbox" name="featured" defaultChecked={p.featured} /> ★ Most popular (highlighted card)</label>
          <label className="adm-check"><input type="checkbox" name="hide" defaultChecked={p.hide} /> Show price on the rate card only</label>
          <label className="adm-check"><input type="checkbox" name="visible" defaultChecked={p.visible} /> Show on the site</label>
        </div>
      </AdminForm>
    </>
  );
}
