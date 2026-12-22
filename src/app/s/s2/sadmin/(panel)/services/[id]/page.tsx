import { notFound } from "next/navigation";
import AdminForm, { ItemsEditor } from "@/components/admin/AdminForm";
import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { saveService } from "../../../actions";
import type { Service } from "@/lib/types";
import { ADMIN } from "@/lib/routes";

const empty: Omit<Service, "id" | "sort"> & { id?: number } = { title: "", slug: "", mock: "web", bn: "", blurb: "", items: [], includes: [], details: [], note: "", time: "", revisions: "", visible: true };

export default async function EditService({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const s = id === "new" ? empty : ((await sql`select * from services where id = ${Number(id) || 0}`)[0] as Service | undefined);
  if (!s) notFound();

  return (
    <>
      <div className="adm-head">
        <h1 className="h3">{s.id ? `Edit: ${s.title}` : "New service"}</h1>
        <a className="adm-link" href={`${ADMIN}/services/`}>← All services</a>
      </div>
      <AdminForm action={saveService}>
        <input type="hidden" name="id" value={s.id ?? ""} />
        <div className="adm-grid">
          <label className="adm-field"><span>Title *</span><input name="title" defaultValue={s.title} required /></label>
          <label className="adm-field">
            <span>URL name (slug)</span><input name="slug" defaultValue={s.slug} placeholder="made from the title if empty" />
          </label>
          <label className="adm-field full"><span>Bangla line</span><input name="bn" defaultValue={s.bn} className="bn" /></label>
          <label className="adm-field full"><span>Short description</span><textarea name="blurb" rows={2} defaultValue={s.blurb} /></label>
        </div>

        <fieldset className="adm-set">
          <legend>Prices</legend>
          <ItemsEditor items={s.items} />
          <small className="adm-hint">Leave price empty for “Message for price”. “Rate card only” hides the price on the public homepage.</small>
        </fieldset>

        <div className="adm-grid">
          <label className="adm-field"><span>Delivery (homepage)</span><input name="time" defaultValue={s.time} placeholder="1–5 days" /></label>
          <label className="adm-field"><span>Free revisions</span><input name="revisions" defaultValue={s.revisions} placeholder="2 rounds free" /></label>
          <label className="adm-field">
            <span>What's included <small>one per line</small></span>
            <textarea name="includes" rows={5} defaultValue={s.includes.join("\n")} />
          </label>
          <label className="adm-field">
            <span>Rate card details <small>one point per line</small></span>
            <textarea name="details" rows={5} defaultValue={s.details.join("\n")} />
          </label>
          <label className="adm-field full"><span>Warning note <small>optional</small></span><input name="note" defaultValue={s.note} /></label>
          <label className="adm-field">
            <span>Homepage illustration</span>
            <select name="mock" defaultValue={s.mock}>
              <option value="page">Facebook page</option>
              <option value="content">Content calendar</option>
              <option value="reels">Reel / video</option>
              <option value="ads">Ads chart</option>
              <option value="web">Website</option>
            </select>
          </label>
          <label className="adm-check"><input type="checkbox" name="visible" defaultChecked={s.visible} /> Show on the site</label>
        </div>
      </AdminForm>
    </>
  );
}
