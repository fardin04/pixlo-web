import { notFound } from "next/navigation";
import { WorkGrid } from "@/components/site/WorkCard";
import { getProjects, getServices } from "@/lib/db";
import { site, waLink } from "@/lib/site";
import { img, poster, typeOf } from "@/lib/work";

type Props = { params: Promise<{ type: string; slug: string }> };

async function find(params: Props["params"]) {
  const { type, slug } = await params;
  const projects = await getProjects();
  const p = projects.find((x) => x.slug === slug && typeOf(x.type).slug === type);
  return { p, projects };
}

export const generateStaticParams = async () => (await getProjects()).map((p) => ({ type: typeOf(p.type).slug, slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { p } = await find(params);
  if (!p) return {};
  const t = typeOf(p.type);
  const image = p.video ? poster(p.video, 1200) : p.cover ? img(p.cover, 1200) : "";
  return {
    title: `${p.title} for ${p.client}`,
    description: `${t.one} for ${p.client} by Pixlo. ${p.summary}`.trim(),
    alternates: { canonical: `/work/${t.slug}/${p.slug}/` },
    openGraph: image ? { images: [image] } : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { p, projects } = await find(params);
  if (!p) notFound();
  const t = typeOf(p.type);
  const service = (await getServices()).find((s) => s.mock === p.type);
  const alt = `${p.title} for ${p.client}`;
  const more = projects.filter((x) => x.id !== p.id && x.type === p.type).slice(0, 3);
  const gallery = p.type === "web" ? p.images : [p.cover, ...p.images].filter(Boolean);

  return (
    <main className="page">
      <article className="wrap pj">
        <a className="back" href={`/work/${t.slug}/`}>← All {t.label.toLowerCase()}</a>
        <div className={`pj-top pj-${p.type}`}>
          <header className="pj-head" data-reveal>
            <p className="eyebrow"><span className="dot" /> {p.client} · {t.one}</p>
            <h1 className="h2">{p.title}</h1>
            {p.summary && <p className="page-lead">{p.summary}</p>}
            {p.stats.length > 0 && (
              <div className="facts pj-stats">
                {p.stats.map(([v, l]) => (
                  <div className="fact" key={l}><span className="fact-n">{v}</span><span className="fact-t">{l}</span></div>
                ))}
              </div>
            )}
            {p.period && <p className="pj-period">{p.period}</p>}
            {p.url && (
              <a className="btn btn-terra" href={p.url} target="_blank" rel="noopener">{p.type === "web" ? "Visit the website" : "See it live"} ↗</a>
            )}
          </header>

          <div className="pj-media" data-reveal>
            {p.type === "reels" && p.video ? (
              <div className="phone phone-lg">
                <video src={p.video} poster={poster(p.video, 720) || undefined} controls playsInline preload="metadata" aria-label={alt} />
              </div>
            ) : p.type === "web" && p.cover ? (
              // the whole home page in a scrollable browser window
              <div className="browser browser-lg">
                <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>
                <div className="browser-scroll" tabIndex={0} aria-label={`${alt}: full page, scroll to see more`}>
                  <img src={img(p.cover, 1400)} alt={alt} decoding="async" />
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {gallery.length > 0 && (
          <div className={`pj-gallery pj-gallery-${p.type}`}>
            {gallery.map((src, i) => (
              <a key={src} href={img(src, 2000)} target="_blank" rel="noopener" data-reveal style={{ "--d": `${(i % 3) * 90}ms` }}>
                <img src={img(src, 900)} alt={`${alt}, image ${i + 1}`} loading="lazy" decoding="async" />
              </a>
            ))}
          </div>
        )}

        {(p.body || p.features.length > 0) && (
          <div className="pj-body">
            {p.body && (
              <div className="pj-text">{p.body.split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)}</div>
            )}
            {p.features.length > 0 && (
              <div>
                <h2 className="footer-h pj-h">What we did</h2>
                <ul className="pj-list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            )}
          </div>
        )}

        <section className="cta-box" data-reveal>
          <h2 className="h3">Want something like this for your business?</h2>
          <p>Send us a message and tell us what you sell. We reply {site.reply}.</p>
          <div className="hero-cta">
            <a className="btn btn-terra" href={waLink(`Hi Pixlo! I saw your ${t.one.toLowerCase()} for ${p.client} and want something similar.`)} target="_blank" rel="noopener">
              Message us on WhatsApp
            </a>
            {service && <a className="btn btn-ghost" href={`/services/${service.slug}/`}>See prices</a>}
          </div>
        </section>

        {more.length > 0 && (
          <section className="sv-sec">
            <div className="sec-head-row sv-sec-head">
              <h2 className="h3">More {t.label.toLowerCase()}</h2>
              <a className="sec-link" href={`/work/${t.slug}/`}>See all →</a>
            </div>
            <WorkGrid projects={more} />
          </section>
        )}
      </article>
    </main>
  );
}
