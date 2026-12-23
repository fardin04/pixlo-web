import { notFound } from "next/navigation";
import { Detail } from "@/components/site/Services";
import { WorkGrid } from "@/components/site/WorkCard";
import { getProjects, getServices } from "@/lib/db";
import { fromPrice, tk } from "@/lib/money";
import { site, waLink } from "@/lib/site";
import { typeOf } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

const find = async (slug: string) => (await getServices()).find((s) => s.slug === slug);

export const generateStaticParams = async () => (await getServices()).map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props) {
  const s = await find((await params).slug);
  if (!s) return {};
  const from = fromPrice(s.items);
  return {
    title: `${s.title} in Bangladesh`,
    description: `${s.blurb}${from ? ` From ${tk(from)}.` : ""} Written quote within ${site.quote}, reply on WhatsApp.`,
    alternates: { canonical: `/services/${s.slug}/` },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = await find((await params).slug);
  if (!s) notFound();
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const work = projects.filter((p) => p.type === s.mock);
  const t = typeOf(s.mock);

  // Answers built from the service's own fields, so they stay true when the admin edits them.
  const faq = [
    ["How long does it take?", `Usually ${s.time || "as agreed in the quote"}. The time starts once the advance and all your materials (photos, logo, text) are in.`],
    ["How many revisions are included?", `${s.revisions || "Revisions are agreed in the quote"}. A revision is a small change to text, colour, layout or timing; a new idea or direction is new work.`],
    ["How do I order?", `Message us on WhatsApp or Messenger with what you need. You get a written quote with scope, price and timeline within ${site.quote}.`],
    ["How do I pay?", `${site.advance} advance to start, the rest before final delivery. We accept ${site.payments.join(", ")}.`],
  ];

  return (
    <main className="page">
      <article className="wrap sv">
        <a className="back" href="/services/">← All services</a>
        <header className="sv-head" data-reveal>
          <p className="eyebrow"><span className="dot" /> Service</p>
          <h1 className="h2">{s.title}</h1>
          <p className="page-lead">{s.blurb}</p>
        </header>

        <div className="sv-card" data-reveal><Detail s={s} more={false} /></div>

        {work.length > 0 && (
          <section className="sv-sec">
            <div className="sec-head-row sv-sec-head">
              <h2 className="h3">Our {t.label.toLowerCase()} <em>work</em></h2>
              <a className="sec-link" href={`/work/${t.slug}/`}>See all {work.length} →</a>
            </div>
            <WorkGrid projects={work.slice(0, 3)} />
          </section>
        )}

        <section className="sv-sec">
          <h2 className="h3">Questions</h2>
          <div className="faq">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta-box" data-reveal>
          <h2 className="h3">Want {s.title.toLowerCase()} for your business?</h2>
          <p>Tell us what you sell and what you need. We reply {site.reply}.</p>
          <a className="btn btn-terra" href={waLink(`Hi Pixlo! I'm interested in: ${s.title}`)} target="_blank" rel="noopener">Message us on WhatsApp</a>
        </section>

        <nav className="sv-other" aria-label="Other services">
          <p className="footer-h">Other services</p>
          {services.filter((x) => x.id !== s.id).map((x) => <a key={x.id} href={`/services/${x.slug}/`}>{x.title} →</a>)}
        </nav>
      </article>
    </main>
  );
}
