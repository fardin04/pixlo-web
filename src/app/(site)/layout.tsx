import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/ui/Reveal";

// Every public page: menu on top, footer below, fade-in on scroll. Pages bring their own <main>.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
      <Reveal />
    </>
  );
}
