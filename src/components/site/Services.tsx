"use client";
import { useState } from "react";
import { site, steps, waLink } from "@/lib/site";
import { priceLabel } from "@/lib/money";
import PackageCards from "./PackageCards";
import type { Package, Service } from "@/lib/types";

// Small CSS-drawn mockups, one per service.
function Mock({ id }: { id: string }) {
  if (id === "page")
    return (
      <div className="mk mk-page">
        <div className="mk-cover" />
        <div className="mk-avatar">p</div>
        <div className="mk-lines"><i /><i style={{ width: "40%" }} /></div>
        <div className="mk-btns"><span>Message</span><span>WhatsApp</span></div>
        <div className="mk-grid">{[...Array(6)].map((_, i) => <i key={i} />)}</div>
      </div>
    );
  if (id === "content")
    return (
      <div className="mk mk-cal">
        <div className="mk-cal-head">December plan</div>
        <div className="mk-cal-grid">
          {[...Array(28)].map((_, i) => (
            <i key={i} className={[2, 5, 8, 10, 13, 15, 17, 20, 22, 24, 26, 27].includes(i) ? "on" : ""} />
          ))}
        </div>
        <div className="mk-tags"><span>#OnlineBusiness</span><span>#SmallBusinessBD</span></div>
      </div>
    );
  if (id === "reels")
    return (
      <div className="mk mk-reel">
        <div className="mk-reel-frame">
          <div className="mk-play" />
          <div className="mk-cap">New collection ✦</div>
          <div className="mk-progress"><i /></div>
        </div>
      </div>
    );
  if (id === "ads")
    return (
      <div className="mk mk-ads">
        <div className="mk-ads-top"><span>Reach</span><b>↑</b></div>
        <div className="mk-bars">{[30, 45, 40, 62, 70, 88].map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--d": `${i * 80}ms` }} />)}</div>
        <div className="mk-chips"><span>Audience</span><span>Creative</span><span>Tracking</span></div>
      </div>
    );
  return (
    <div className="mk mk-web">
      <div className="mk-browser"><i /><i /><i /><span>yourshop.com</span></div>
      <div className="mk-web-body">
        <div className="mk-web-hero"><b /><b style={{ width: "60%" }} /><span>Order now</span></div>
        <div className="mk-web-img" />
      </div>
      <div className="mk-web-row"><i /><i /><i /></div>
    </div>
  );
}

function Detail({ s }: { s: Service }) {
  return (
    <div className="svc-detail" key={s.id}>
      <Mock id={s.mock} />
      <div className="svc-info">
        <p className="bn">{s.bn}</p>
        <p>{s.blurb}</p>
        <ul className="receipt">
          {s.items.map((it) => {
            const price = priceLabel(it.price, it.unit, { pub: true, hide: it.hide });
            return (
              <li key={it.name}>
                <span>{it.name}</span>
                <span className="dots" />
                <b>{price ? `from ${price}` : "Message for price"}</b>
              </li>
            );
          })}
        </ul>
        <div className="chips">{s.includes.map((x) => <span key={x}>{x}</span>)}</div>
        <div className="svc-meta">
          <span><small>Delivery</small>{s.time}</span>
          <span><small>Revisions</small>{s.revisions}</span>
        </div>
        {s.note && <p className="note">{s.note}</p>}
        <a className="btn btn-dark btn-sm" href={waLink(`Hi Pixlo! I'm interested in: ${s.title}`)} target="_blank" rel="noopener">
          Ask about this →
        </a>
      </div>
    </div>
  );
}

export default function Services({ services, packages }: { services: Service[]; packages: Package[] }) {
  const [active, setActive] = useState(0);
  const cur = services[active];

  return (
    <section id="services" className="services">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="eyebrow"><span className="dot" /> Services</p>
          <h2 className="h2">Everything your business needs to <em>show up</em> online.</h2>
        </div>

        <div className="switch">
          <div className="switch-list" role="tablist" aria-label="Services">
            {services.map((s, i) => (
              <div key={s.id} className={`switch-item ${i === active ? "on" : ""}`}>
                <button
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="svc-stage"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                >
                  <span className="switch-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="switch-title">{s.title}</span>
                  <span className="switch-arrow">→</span>
                </button>
                {/* mobile: detail opens under its row */}
                {i === active && <div className="switch-inline"><Detail s={s} /></div>}
              </div>
            ))}
          </div>
          <div className="switch-stage" id="svc-stage" role="tabpanel">
            {cur && <Detail s={cur} />}
          </div>
        </div>

        <div className="pk-head" data-reveal>
          <h3 className="h3">Packages that <em>save</em> you money</h3>
          <p>Optional. You can always buy any service on its own.</p>
        </div>
        <PackageCards packages={packages} />

        <div className="steps-wrap" data-reveal>
          <h3 className="h3">How it <em>works</em></h3>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t} style={{ "--d": `${i * 120}ms` }}>
                <span className="step-n">{i + 1}</span>
                <b>{s.t}</b>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="fine">
            {site.advance} advance to start, the rest before final delivery. Pay by {site.payments.join(", ")}.
          </p>
        </div>
      </div>
    </section>
  );
}
