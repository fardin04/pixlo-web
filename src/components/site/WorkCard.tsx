import AutoVideo from "./AutoVideo";
import { img, poster, typeOf, WORK_TYPES, workHref } from "@/lib/work";
import type { Project } from "@/lib/types";

// One card style per kind of work (see projectsection.md): the visual does the talking, then client, title, one line.
export default function WorkCard({ p, i = 0 }: { p: Project; i?: number }) {
  const t = typeOf(p.type);
  const alt = `${p.title} for ${p.client}`;
  return (
    <a className={`wk wk-${p.type}`} href={workHref(p)} data-reveal style={{ "--d": `${(i % 3) * 90}ms` }}>
      <div className="wk-media">
        {p.type === "reels" && p.video ? (
          <div className="phone"><AutoVideo src={p.video} poster={poster(p.video)} /></div>
        ) : p.type === "web" ? (
          <div className="browser">
            <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>
            <span className="browser-view"><img src={img(p.cover, 900)} alt={alt} loading="lazy" decoding="async" /></span>
          </div>
        ) : p.cover ? (
          <img src={img(p.cover, 800)} alt={alt} loading="lazy" decoding="async" />
        ) : (
          <span className="proj-ph">{t.one}</span>
        )}
        {p.type === "ads" && p.stats.length > 0 && (
          <span className="wk-stats">
            {p.stats.slice(0, 3).map(([v, l]) => <span key={l}><b>{v}</b>{l}</span>)}
          </span>
        )}
        {p.images.length > 0 && p.type === "content" && <span className="wk-count">+{p.images.length}</span>}
      </div>
      <div className="wk-meta">
        <span>{p.client} · {t.one}</span>
        <b>{p.title}</b>
        {p.summary && <p>{p.summary}</p>}
      </div>
    </a>
  );
}

export const WorkGrid = ({ projects }: { projects: Project[] }) => (
  <div className="work-grid">{projects.map((p, i) => <WorkCard key={p.id} p={p} i={i} />)}</div>
);

// Filter chips as plain links: every kind of work has its own page.
export function WorkTabs({ projects, current = "" }: { projects: Project[]; current?: string }) {
  const tabs = [{ href: "/work/", label: "All", n: projects.length, key: "" }].concat(
    WORK_TYPES.map((t) => ({ href: `/work/${t.slug}/`, label: t.label, n: projects.filter((p) => p.type === t.key).length, key: t.key }))
      .filter((t) => t.n > 0)
  );
  return (
    <nav className="wk-tabs" aria-label="Kinds of work">
      {tabs.map((t) => (
        <a key={t.href} href={t.href} aria-current={t.key === current ? "page" : undefined}>
          {t.label} <small>{t.n}</small>
        </a>
      ))}
    </nav>
  );
}
