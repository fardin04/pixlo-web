import AdminForm from "@/components/admin/AdminForm";
import { requireAdmin } from "@/lib/auth";
import { getSetting } from "@/lib/db";
import { ADMIN, RATE_CARD } from "@/lib/routes";
import { saveRateCard } from "../../actions";
import type { RateCard } from "@/lib/types";

export default async function RateCardAdmin() {
  await requireAdmin();
  const r = await getSetting<RateCard>("ratecard");
  const text = (k: keyof RateCard, label: string, rows = 2, hint?: string) => (
    <label className="adm-field full">
      <span>{label} {hint && <small>{hint}</small>}</span>
      <textarea name={k} rows={rows} defaultValue={Array.isArray(r[k]) ? r[k].join("\n") : String(r[k] ?? "")} />
    </label>
  );

  return (
    <>
      <div className="adm-head">
        <h1 className="h3">Rate card</h1>
        <a className="btn btn-ghost btn-sm" href={RATE_CARD} target="_blank" rel="noopener">Open rate card ↗</a>
      </div>
      <p className="adm-hint">Prices come from Services and Packages. This page holds the rest of the text.</p>
      <AdminForm action={saveRateCard}>
        <fieldset className="adm-set">
          <legend>Intro</legend>
          {text("lead", "Bangla lead line")}
          {text("intro", "Intro")}
          {text("capacity", "Capacity line", 1)}
        </fieldset>
        <fieldset className="adm-set">
          <legend>Offer banner</legend>
          <label className="adm-check"><input type="checkbox" name="offer_on" defaultChecked={r.offer_on} /> Show the offer banner</label>
          {text("offer_title", "Title", 1)}
          {text("offer_text", "Text")}
          {text("offer_note", "Small print")}
        </fieldset>
        <fieldset className="adm-set">
          <legend>Getting a quote</legend>
          {text("steps", "Steps", 4, "one per line, as  Title | detail")}
        </fieldset>
        <fieldset className="adm-set">
          <legend>Working terms</legend>
          {text("payment", "Payment", 5, "one per line")}
          {text("expect", "What to expect", 5, "one per line")}
          {text("timeline_note", "Delivery note", 1)}
          {text("rush_note", "Rush delivery", 1)}
          {text("revision_note", "What counts as a revision", 3)}
        </fieldset>
      </AdminForm>
    </>
  );
}
