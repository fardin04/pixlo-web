import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import MediaField from "@/components/admin/MediaField";
import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { saveProject } from "../../../actions";
import { ADMIN } from "@/lib/routes";
import { WORK_TYPES, workHref } from "@/lib/work";
import type { Project } from "@/lib/types";

const empty: Omit<Project, "id" | "sort"> & { id?: number } = {
  slug: "", type: "reels", client: "", title: "", summary: "", body: "", features: [], stats: [], period: "",
  cover: "", images: [], video: "", url: "", featured: false, visible: true,
};

export default async function EditWork({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const p = id === "new" ? empty : ((await sql`select * from projects where id = ${Number(id) || 0}`)[0] as Project | undefined);
  if (!p) notFound();
  const sign = `${ADMIN}/api/sign/`;

  return (
    <>
      <div className="adm-head">
        <h1 className="h3">{p.id ? `Edit: ${p.title}` : "New work"}</h1>
        <div className="adm-head-r">
          {p.id && p.visible && <a className="adm-link" href={workHref(p)} target="_blank" rel="noopener">View on site ↗</a>}
          <a className="adm-link" href={`${ADMIN}/works/`}>← All works</a>
        </div>
      </div>
      <AdminForm action={saveProject}>
        <input type="hidden" name="id" value={p.id ?? ""} />
        <div className="adm-grid">
          <label className="adm-field"><span>Title *</span><input name="title" defaultValue={p.title} required placeholder="e.g. Denim zip hoodie reel" /></label>
          <label className="adm-field"><span>Client</span><input name="client" defaultValue={p.client} placeholder="e.g. ESVO Apparel" /></label>
          <label className="adm-field">
            <span>Kind of work</span>
            <select name="type" defaultValue={p.type}>
              {WORK_TYPES.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </label>
          <label className="adm-field"><span>URL name (slug)</span><input name="slug" defaultValue={p.slug} placeholder="made from client + title if empty" /></label>
          <label className="adm-field full"><span>One line: what we did <small>shown on the card</small></span><input name="summary" defaultValue={p.summary} /></label>
        </div>

        <fieldset className="adm-set">
          <legend>Pictures & video</legend>
          <MediaField name="cover" label="Main image" hint="websites: a tall full-page screenshot; ads: the results screenshot" value={p.cover ? [p.cover] : []} sign={sign} />
          <MediaField name="video" label="Reel video" hint="MP4, under 100 MB; shown muted on the card" value={p.video ? [p.video] : []} sign={sign} video />
          <MediaField name="images" label="More images" hint="gallery on the project page; websites: phone screenshots" value={p.images} sign={sign} multiple />
        </fieldset>

        <div className="adm-grid">
          <label className="adm-field full"><span>Project page text <small>blank line = new paragraph</small></span><textarea name="body" rows={4} defaultValue={p.body} /></label>
          <label className="adm-field"><span>What we did <small>one per line</small></span><textarea name="features" rows={5} defaultValue={p.features.join("\n")} /></label>
          <label className="adm-field">
            <span>Results <small>one per line: number | label. Real numbers only</small></span>
            <textarea name="stats" rows={5} defaultValue={p.stats.map((s) => s.join(" | ")).join("\n")} placeholder={"316 | messaging conversations\n$0.05 | per conversation"} />
          </label>
          <label className="adm-field"><span>Live link <small>website, post or page</small></span><input name="url" type="url" defaultValue={p.url} placeholder="https://" /></label>
          <label className="adm-field"><span>When <small>optional</small></span><input name="period" defaultValue={p.period} placeholder="e.g. Dec 2026, 14 days" /></label>
          <label className="adm-check"><input type="checkbox" name="featured" defaultChecked={p.featured} /> Featured (first on the homepage)</label>
          <label className="adm-check"><input type="checkbox" name="visible" defaultChecked={p.visible} /> Show on the site</label>
        </div>
      </AdminForm>
    </>
  );
}
