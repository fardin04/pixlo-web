import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { waLink } from "@/lib/site";

export const metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Go back to Pixlo's home page or message us on WhatsApp.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="page">
        <div className="wrap nf">
          <p className="nf-code" aria-hidden="true">404</p>
          <h1 className="h2">This page went <em>offline</em>.</h1>
          <p className="bn">দুঃখিত, এই page-টি খুঁজে পাওয়া যায়নি।</p>
          <div className="hero-cta">
            <a className="btn btn-terra" href="/">Back to home</a>
            <a className="btn btn-ghost" href={waLink("Assalamu alaikum! I landed on a missing page on the Pixlo website.")} target="_blank" rel="noopener">
              Message us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
