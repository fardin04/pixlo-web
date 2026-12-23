import PageHead from "@/components/site/PageHead";
import { WorkGrid, WorkTabs } from "@/components/site/WorkCard";
import { getProjects } from "@/lib/db";

export const metadata = {
  title: "Our work: websites, reels, ads & page setups",
  description: "Real client work by Pixlo: online stores, product reels, Meta Ads campaigns with real results, Facebook page setups and product images for shops in Bangladesh.",
  alternates: { canonical: "/work/" },
};

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <main className="page">
      <PageHead
        eyebrow="Our work"
        title={<>Real work for <em>real</em> shops.</>}
        lead="Websites, reels, ads, page setups and product images we made for clients in Bangladesh. Tap any project to see what we did."
      />
      <div className="wrap">
        <WorkTabs projects={projects} />
        {projects.length ? <WorkGrid projects={projects} /> : <p className="page-lead">New projects are on their way.</p>}
      </div>
    </main>
  );
}
