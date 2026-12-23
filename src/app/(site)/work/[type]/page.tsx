import { notFound } from "next/navigation";
import PageHead from "@/components/site/PageHead";
import { WorkGrid, WorkTabs } from "@/components/site/WorkCard";
import { getProjects, getServices } from "@/lib/db";
import { WORK_TYPES } from "@/lib/work";

type Props = { params: Promise<{ type: string }> };

const find = async (params: Props["params"]) => {
  const { type } = await params;
  return WORK_TYPES.find((t) => t.slug === type);
};

export const generateStaticParams = () => WORK_TYPES.map((t) => ({ type: t.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const t = await find(params);
  if (!t) return {};
  return {
    title: `${t.label}: our work`,
    description: `${t.label} made by Pixlo for real shops and brands in Bangladesh. See what we did and message us for your own.`,
    alternates: { canonical: `/work/${t.slug}/` },
  };
}

export default async function WorkType({ params }: Props) {
  const t = await find(params);
  if (!t) notFound();
  const [projects, services] = await Promise.all([getProjects(), getServices()]);
  const list = projects.filter((p) => p.type === t.key);
  const service = services.find((s) => s.mock === t.key);
  return (
    <main className="page">
      <PageHead eyebrow="Our work" title={<>{t.label} <em>we made</em></>} lead={`${list.length} ${list.length === 1 ? "project" : "projects"} for clients in Bangladesh.`}>
        {service && <a className="sec-link" href={`/services/${service.slug}/`}>Prices for {service.title} →</a>}
      </PageHead>
      <div className="wrap">
        <WorkTabs projects={projects} current={t.key} />
        {list.length ? <WorkGrid projects={list} /> : <p className="page-lead">New {t.label.toLowerCase()} projects are on their way.</p>}
      </div>
    </main>
  );
}
