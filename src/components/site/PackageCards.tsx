"use client";
import { site, waLink } from "@/lib/site";
import { saving, tk } from "@/lib/money";
import type { Package } from "@/lib/types";
import type { PointerEvent } from "react";

// Cards lean toward the pointer (desktop only; touch has no hover).
const tilt = (e: PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
};
const untilt = (e: PointerEvent<HTMLDivElement>) => (e.currentTarget.style.removeProperty("--rx"), e.currentTarget.style.removeProperty("--ry"));

// Rotating round stamp for the popular package.
const Stamp = () => (
  <svg className="pk-stamp" viewBox="0 0 100 100" aria-hidden="true">
    <defs><path id="stamp-c" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
    <circle cx="50" cy="50" r="49" />
    <text><textPath href="#stamp-c">MOST POPULAR ✦ BEST VALUE ✦</textPath></text>
    <text x="50" y="58" textAnchor="middle" className="pk-stamp-c">★</text>
  </svg>
);

// Homepage (pub) hides "rate card only" prices; the rate card shows every price and the saving.
export default function PackageCards({ packages, pub = true }: { packages: Package[]; pub?: boolean }) {
  return (
    <div className="pk-grid">
      {packages.map((p, i) => {
        const price = pub && p.hide ? null : p.price;
        const save = price !== null && saving(price, p.worth);
        return (
          <div className={`pk${p.featured ? " hot" : ""}`} key={p.id} data-reveal style={{ "--d": `${i * 100}ms` }} onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="pk-card">
              {p.featured && <Stamp />}
              {p.tag && <span className="pk-tag">{p.tag}</span>}
              <span className="pk-name">{p.name}</span>
              <div className="pk-price">
                {price !== null ? (
                  <>
                    <b>{tk(price)}</b>
                    <small>{p.per}</small>
                    {save && <s>worth {tk(p.worth)}</s>}
                    {save && !pub && <span className="pk-save">You save {tk(save.amount)} · {save.pct}% off</span>}
                  </>
                ) : (
                  <>
                    <b className="ask">Message for price</b>
                    <small>Custom quote within {site.quote}</small>
                  </>
                )}
              </div>
              <ul className="pk-list">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className="pk-cta" href={waLink(`Hi Pixlo! I'm interested in the ${p.name} package.`)} target="_blank" rel="noopener">
                {price !== null ? "Get this package" : "Ask for a price"} <span>→</span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
