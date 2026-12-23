import PageHead from "@/components/site/PageHead";
import Steps from "@/components/site/Steps";
import { Mock } from "@/components/site/Services";
import { getServices } from "@/lib/db";
import { fromPrice, tk } from "@/lib/money";

export const metadata = {
  title: "Services & prices",
  description:
    "Facebook page setup, post design, captions, reels, Meta Ads and websites for small businesses in Bangladesh, with clear starting prices and a written quote first.",
  alternates: { canonical: "/services/" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <main className="page">
      <PageHead
        eyebrow="Services"
        title={<>Everything your business needs to <em>show up</em> online.</>}
        lead="Pick one service or combine them. Clear starting prices, and a written quote before any work starts."
      />
      <div className="wrap svc-list">
        {services.map((s, i) => {
          const from = fromPrice(s.items);
          return (
            <a key={s.id} className="svc-card" href={`/services/${s.slug}/`} data-reveal style={{ "--d": `${(i % 2) * 90}ms` }}>
              <Mock id={s.mock} />
              <div className="svc-card-body">
                <span className="switch-no">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="svc-card-title">{s.title}</h2>
                <p>{s.blurb}</p>
                <p className="svc-card-foot">
                  <b>{from ? `From ${tk(from)}` : "Message for price"}</b>
                  <span>See details →</span>
                </p>
              </div>
            </a>
          );
        })}
      </div>
      <div className="wrap">
        <p className="sec-more"><a className="btn btn-ghost" href="/packages/">Save with a package →</a></p>
        <Steps />
      </div>
    </main>
  );
}
