import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ScrollBuddy from "@/components/ScrollBuddy";

export const metadata = {
  title: { absolute: "Pixlo | Facebook Page, Post Design, Reels & Websites in Bangladesh" },
  description:
    "Get your business online-ready with Pixlo: Facebook page setup from ৳800, post design, Bangla captions, reels, Meta Ads and websites. Reply on WhatsApp within minutes.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <Reveal />
      <ScrollBuddy />
    </>
  );
}
