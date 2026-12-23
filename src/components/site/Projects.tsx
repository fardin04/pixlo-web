import { WorkGrid, WorkTabs } from "./WorkCard";
import type { Project } from "@/lib/types";

// Homepage teaser: featured work first, six at most, the rest on /work/.
export default function Projects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  const top = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 6);
  return (
    <section id="work" className="projects">
      <div className="wrap">
        <div className="sec-head sec-head-row" data-reveal>
          <div>
            <p className="eyebrow"><span className="dot" /> Our work</p>
            <h2 className="h2">Work that <em>works</em> for the business.</h2>
          </div>
          <p className="sec-side">Websites, reels, ads, page setups and product images, made for real shops in Bangladesh.</p>
        </div>
        <WorkTabs projects={projects} />
        <WorkGrid projects={top} />
        <p className="sec-more"><a className="btn btn-ghost" href="/work/">See all {projects.length} projects →</a></p>
      </div>
    </section>
  );
}
