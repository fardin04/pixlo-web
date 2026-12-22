import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import Clients from "@/components/site/Clients";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/ui/Reveal";
import ScrollBuddy from "@/components/site/ScrollBuddy";
import { getPackages, getServices } from "@/lib/db";

export const metadata = {
  title: { absolute: "Pixlo | Facebook Page, Post Design, Reels & Websites in Bangladesh" },
  description:
    "Get your business online-ready with Pixlo: Facebook page setup from ৳800, post design, Bangla captions, reels, Meta Ads and websites. Reply on WhatsApp within minutes.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [services, packages] = await Promise.all([getServices(), getPackages()]);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services services={services} packages={packages} />
        <Projects />
        <Clients />
        <Contact services={services} />
      </main>
      <Footer />
      <Reveal />
      <ScrollBuddy />
    </>
  );
}
