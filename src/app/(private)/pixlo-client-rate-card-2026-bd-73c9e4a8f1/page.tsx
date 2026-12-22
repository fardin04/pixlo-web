import type { ReactNode } from "react";
import Logo from "@/components/ui/Logo";
import PackageCards from "@/components/site/PackageCards";
import Reveal from "@/components/ui/Reveal";
import { getPackages, getServices, getSetting } from "@/lib/db";
import { priceLabel, tk } from "@/lib/money";
import { site, waLink } from "@/lib/site";
import type { RateCard } from "@/lib/types";
import "./rate-card.css";

export const metadata = {
  title: "Private Rate Card",
  description: "Pixlo service rates and working terms.",
  robots: { index: false, follow: false },
};

// Lowest price of a list, as "from ৳800", or null when everything is quoted.
const from = (prices: (number | null)[]) => {
  const p = prices.filter((x): x is number => x !== null && x !== undefined);
  return p.length ? `from ${tk(Math.min(...p))}` : null;
};

function Head({ no, eyebrow, title, side }: { no: string; eyebrow: string; title: ReactNode; side?: string }) {
  return (
    <div className="rc-head" data-reveal>
      <div>
        <p className="eyebrow"><span className="dot" /> {no} / {eyebrow}</p>
        <h2 className="h2">{title}</h2>
      </div>
      {side && <p className="rc-side">{side}</p>}
    </div>
  );
}

export default async function PrivateRateCard() {
  const [services, packages, r] = await Promise.all([getServices(), getPackages(), getSetting<RateCard>("ratecard")]);
  const steps = (r.steps ?? []).map((l) => l.split("|").map((x) => x.trim()));
  const pkFrom = from(packages.map((p) => p.price));

  return (
    <main className="rc">
      <header className="rc-top">
        <div className="wrap rc-top-in">
          <a href="/" aria-label="Pixlo home"><Logo /></a>
          <nav className="rc-jump" aria-label="On this page">
            {packages.length > 0 && <a href="#packages">Packages</a>}
            <a href="#services">Services</a>
            <a href="#quote">Custom work</a>
            <a href="#terms">Terms</a>
          </nav>
          <a className="btn btn-terra btn-sm" href={waLink("Assalamu alaikum! I saw your rate card and want to discuss an order.")} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </header>

      <section className="rc-hero wrap">
        <div>
          <p className="eyebrow"><span className="dot" /> Pixlo · Rate card {new Date().getFullYear()}</p>
          <h1 className="hero-title">Clear rates.<br /><em>Thoughtful work.</em></h1>
          {r.lead && <p className="rc-lead bn">{r.lead}</p>}
          {r.intro && <p className="rc-intro">{r.intro}</p>}
          {r.capacity && <p className="rc-capacity"><span className="rc-cap-dot" />{r.capacity}</p>}
        </div>
        <aside className="rc-glance" aria-label="Prices at a glance">
          <p className="rc-glance-h">At a glance</p>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#svc-${s.slug}`}><span>{s.title}</span><b>{from(s.items.map((i) => i.price)) ?? "Custom quote"}</b></a>
              </li>
            ))}
            {pkFrom && <li><a href="#packages"><span>Packages</span><b>{pkFrom}</b></a></li>}
          </ul>
          <p className="rc-glance-f">Written quote with scope, price and timeline within {site.quote}.</p>
        </aside>
      </section>

      {packages.length > 0 && (
        <section id="packages" className="rc-sec wrap">
          <Head no="01" eyebrow="Best value" title={<>Packages that <em>save</em> you money</>} side="Optional. Any service can also be ordered on its own." />
          <PackageCards packages={packages} pub={false} />
        </section>
      )}

      {r.offer_on && (
        <section className="rc-offer wrap" data-reveal>
          <div>
            <p className="rc-offer-k">Introductory offer</p>
            <h2>{r.offer_title}</h2>
            <p>{r.offer_text}</p>
          </div>
          {r.offer_note && <p className="rc-offer-note">{r.offer_note}</p>}
        </section>
      )}

      <section id="services" className="rc-sec wrap">
        <Head no="02" eyebrow="Single services" title={<>Services &amp; <em>prices</em></>} side={r.timeline_note} />
        <div className="rc-list">
          {services.map((s, i) => (
            <article id={`svc-${s.slug}`} className="rc-svc" key={s.id} data-reveal>
              <div>
                <span className="rc-no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                {s.bn && <p className="rc-bn bn">{s.bn}</p>}
                {s.blurb && <p className="rc-blurb">{s.blurb}</p>}
                <div className="rc-meta">
                  {s.time && <span><small>Delivery</small>{s.time}</span>}
                  {s.revisions && <span><small>Free revisions</small>{s.revisions}</span>}
                </div>
              </div>
              <div>
                <ul className="rc-prices">
                  {s.items.map((it) => (
                    <li key={it.name}>
                      <span>{it.name}{it.time && <small>{it.time}</small>}</span>
                      <b>{priceLabel(it.price, it.unit) ?? "Custom quote"}</b>
                    </li>
                  ))}
                </ul>
                {s.includes.length > 0 && <div className="chips">{s.includes.map((x) => <span key={x}>{x}</span>)}</div>}
                {s.details.length > 0 && <ul className="rc-details">{s.details.map((x) => <li key={x}>{x}</li>)}</ul>}
                {s.note && <p className="rc-note">{s.note}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="quote" className="rc-sec wrap rc-quote">
        <div>
          <Head no="03" eyebrow="On request" title={<>Websites &amp; <em>custom</em> work</>} />
          <p className="rc-quote-text">
            Websites, logo and brand identity, AI agents and n8n automation are quoted to your scope after a short chat.
            Domain and hosting are paid directly by you.
          </p>
        </div>
        {steps.length > 0 && (
          <ol className="rc-steps" data-reveal>
            {steps.map(([t, d]) => <li key={t}><b>{t}</b>{d && <span>{d}</span>}</li>)}
          </ol>
        )}
      </section>

      <section id="terms" className="rc-terms">
        <div className="wrap">
          <Head no="04" eyebrow="Working terms" title={<>Payment, revisions &amp; <em>delivery</em></>} />
          <div className="rc-terms-grid">
            <article data-reveal>
              <h3>Payment</h3>
              <ul>{(r.payment ?? []).map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="rc-pay">{site.payments.join(" · ")}</p>
            </article>
            <article data-reveal style={{ "--d": "100ms" }}>
              <h3>Revisions &amp; delivery</h3>
              {r.revision_note && <p>{r.revision_note}</p>}
              {r.timeline_note && <p>{r.timeline_note}</p>}
              {r.rush_note && <p className="rc-warn">{r.rush_note}</p>}
            </article>
            <article data-reveal style={{ "--d": "200ms" }}>
              <h3>What to expect</h3>
              <ul>{(r.expect ?? []).map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <footer className="rc-foot wrap">
        <div>
          <p className="eyebrow"><span className="dot" /> Ready when you are</p>
          <h2 className="h3">Want to discuss an order?</h2>
          <p className="bn">আপনার কাজের details পাঠান — আমরা scope, price আর delivery time নিয়ে কথা বলব।</p>
        </div>
        <div className="rc-actions">
          <a className="btn btn-terra" href={waLink("Assalamu alaikum! I’d like to discuss a Pixlo service.")} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          <a className="btn btn-ghost" href={site.messenger} target="_blank" rel="noopener noreferrer">Messenger</a>
        </div>
        <p className="rc-disclaimer">This unlisted page is for convenient sharing, not access control. Anyone with the URL can view it.</p>
      </footer>
      <Reveal />
    </main>
  );
}
