import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import Clients from "@/components/site/Clients";
import Contact from "@/components/site/Contact";
import ScrollBuddy from "@/components/site/ScrollBuddy";
import { getPackages, getProjects, getServices } from "@/lib/db";

export const metadata = {
  title: { absolute: "Pixlo | Facebook Page, Post Design, Reels & Websites in Bangladesh" },
  description:
    "Get your business online-ready with Pixlo: Facebook page setup from ৳800, post design, Bangla captions, reels, Meta Ads and websites. Reply on WhatsApp within minutes.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [services, packages, projects] = await Promise.all([getServices(), getPackages(), getProjects()]);
  return (
    <>
      <main>
        <Hero />
        <About />
        <Services services={services} packages={packages} />
        <Projects projects={projects} />
        <Clients />
        <Contact services={services} />
      </main>
      <ScrollBuddy />
    </>
  );
}
