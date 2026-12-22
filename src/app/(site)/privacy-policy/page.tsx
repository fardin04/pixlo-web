import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Pixlo handles the details you send through our website contact form, WhatsApp, Messenger and email.",
  alternates: { canonical: "/privacy-policy/" },
  openGraph: { url: "/privacy-policy/", title: "Privacy Policy | Pixlo", images: ["/og.png"] },
};

const updated = "7 December 2026";

export default function PrivacyPolicy() {
  return (
    <>
      <Nav />
      <main className="page">
        <article className="wrap legal">
          <p className="eyebrow"><span className="dot" /> Legal</p>
          <h1 className="h2">Privacy <em>Policy</em></h1>
          <p className="updated">Last updated: {updated}</p>

          <p>
            This policy explains what information {site.name} collects when you use this website or contact us, and how we use it.
            We keep it simple: we only collect what we need to reply to you and do the work you ask for.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li><b>Contact form:</b> your name, phone/WhatsApp number, business name (optional), the service you chose and your message.</li>
            <li><b>WhatsApp, Messenger and email:</b> whatever you send us there, handled by those apps under their own privacy policies.</li>
            <li><b>Project materials:</b> logos, photos, footage and text you share so we can make your posts, reels or website.</li>
          </ul>
          <p>This website does not use cookies, analytics or advertising trackers.</p>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to your enquiry and send you a quote.</li>
            <li>To deliver the work you ordered and handle payments.</li>
            <li>We never sell your information or use it for unrelated marketing.</li>
          </ul>

          <h2>Services we rely on</h2>
          <ul>
            <li><b>Web3Forms</b> delivers contact form messages to our inbox.</li>
            <li><b>Vercel</b> hosts this website and may keep standard server logs (such as IP address and browser type) for security.</li>
            <li><b>WhatsApp, Messenger, Facebook and Instagram</b> (Meta) when you choose to message us there.</li>
          </ul>

          <h2>How long we keep it</h2>
          <p>We keep enquiries and project files only as long as needed for the work and our records, then delete them. You can ask us to delete yours at any time.</p>

          <h2>Your choices</h2>
          <p>You can ask to see, correct or delete the information we hold about you. Email us and we will reply within a few days.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
            <a href={site.facebook} target="_blank" rel="noopener">Facebook {site.facebookHandle}</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
