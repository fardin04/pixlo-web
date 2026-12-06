import { projects } from "@/lib/site";

export default function Projects() {
  return (
    <section id="work" className="projects">
      <div className="wrap">
        <div className="sec-head sec-head-row" data-reveal>
          <div>
            <p className="eyebrow"><span className="dot" /> My projects</p>
            <h2 className="h2">Work that <em>works</em> for the business.</h2>
          </div>
          <p className="sec-side">Posts, reels, pages and websites made for shops that want to look trustworthy at first glance.</p>
        </div>

        <div className="proj-grid">
          {projects.map((p, i) => {
            const Tag = p.url ? "a" : "div";
            return (
              <Tag
                key={p.title}
                className="proj"
                data-reveal
                style={{ "--d": `${(i % 3) * 90}ms` }}
                {...(p.url ? { href: p.url, target: "_blank", rel: "noopener" } : {})}
              >
                <div className="proj-img skel">
                  {p.thumb ? <img src={p.thumb} alt={`${p.title}: ${p.category} poster by Pixlo`} width="1080" height="1350" loading="lazy" decoding="async" /> : <span className="proj-ph">Coming soon</span>}
                  <span className="proj-no">{String(i + 1).padStart(2, "0")}</span>
                  {p.url && <span className="proj-go">View project ↗</span>}
                </div>
                <div className="proj-meta">
                  <span>{p.category}</span>
                  <b>{p.title}{p.url && " ↗"}</b>
                </div>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
