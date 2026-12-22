import Logo from "@/components/ui/Logo";
import MessengerLink from "./MessengerLink";
import { site, waLink } from "@/lib/site";
import { getServices } from "@/lib/db";

const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={d} /></svg>
);
const icons: Record<string, string> = {
  fb: "M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z",
  ig: "M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6zM16.5 2h-9A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2zm3.7 14.5a3.7 3.7 0 0 1-3.7 3.7h-9a3.7 3.7 0 0 1-3.7-3.7v-9a3.7 3.7 0 0 1 3.7-3.7h9a3.7 3.7 0 0 1 3.7 3.7z",
  wa: "M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z",
  ms: "M12 2C6.4 2 2 6.1 2 11.7c0 2.9 1.2 5.5 3.2 7.3v3.5l3-1.7c1.2.3 2.5.5 3.8.5 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7z",
  mail: "M3 5h18v14H3zm2 2v.5l7 4.5 7-4.5V7zm14 2.9-7 4.5-7-4.5V17h14z",
  bank: "M12 2 2 7v2h20V7zM4 11v7h3v-7zm6.5 0v7h3v-7zM17 11v7h3v-7zM2 20v2h20v-2z",
};
// Official logos in public/payments/; anything not listed shows a bank icon + name.
const payLogos: Record<string, string> = { bKash: "/payments/bkash.svg", Nagad: "/payments/nagad.webp", Rocket: "/payments/rocket.webp" };

export default async function Footer() {
  const services = await getServices();
  const socials = [
    { k: "fb", label: "Facebook", href: site.facebook },
    { k: "ig", label: "Instagram", href: site.instagram },
    { k: "wa", label: "WhatsApp", href: waLink() },
    { k: "ms", label: "Messenger" },
    { k: "mail", label: "Email", href: `mailto:${site.email}` },
  ];
  return (
    <footer className="footer">
      <span className="footer-bg" aria-hidden="true">pixlo</span>
      <div className="wrap footer-cta">
        <div>
          <p className="eyebrow"><span className="dot" /> Let's talk</p>
          <h2 className="h2">Ready to get your business <em>online‑ready?</em></h2>
          <p className="bn">একটা message-ই যথেষ্ট। বাকিটা আমরা দেখছি।</p>
        </div>
        <div className="footer-cta-btns">
          <a className="btn btn-sand" href={waLink("Assalamu alaikum! I want to start with Pixlo.")} target="_blank" rel="noopener">
            <Icon d={icons.wa} /> Start on WhatsApp
          </a>
          <MessengerLink className="btn btn-ghost-light">
            <Icon d={icons.ms} /> Messenger
          </MessengerLink>
        </div>
      </div>

      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo className="logo-lg" />
          <p className="footer-tag">{site.tagline}</p>
          <ul className="socials">
            {socials.map((l) => (
              <li key={l.k}>
                {l.k === "ms" ? (
                  <MessengerLink aria-label={l.label} title={l.label}><Icon d={icons.ms} /></MessengerLink>
                ) : (
                  <a href={l.href} target={l.k === "mail" ? undefined : "_blank"} rel="noopener" aria-label={l.label} title={l.label}>
                    <Icon d={icons[l.k]} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-h">Explore</p>
          <ul className="footer-nav">
            <li><a href="/#about">About</a></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#work">Work</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="footer-h">Services</p>
          <ul className="footer-nav">
            {services.map((s) => <li key={s.id}><a href="/#services">{s.title}</a></li>)}
          </ul>
        </div>
        <div className="footer-side">
          <p className="footer-h">We accept</p>
          <ul className="pay">
            {site.payments.map((p) => (
              <li key={p} title={p}>
                {payLogos[p] ? <img src={payLogos[p]} alt={`${p} logo`} loading="lazy" decoding="async" /> : <><Icon d={icons.bank} size={22} /><span>{p}</span></>}
              </li>
            ))}
          </ul>
          <p className="footer-h">Response</p>
          <p className="live"><i /> Online · replies {site.reply}</p>
          <p className="footer-small">Written quote within {site.quote}. {site.advance} advance to start.</p>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Pixlo. All rights reserved.</span>
        <span>Made with care in Bangladesh</span>
        <a href="/privacy-policy/">Privacy Policy</a>
        <a href="/#top">Back to top ↑</a>
      </div>

      {/* sticky quick-message button, visible on every scroll position */}
      <a className="float-wa" href={waLink("Assalamu alaikum! I have a question for Pixlo.")} target="_blank" rel="noopener" aria-label="Message Pixlo on WhatsApp">
        <Icon d={icons.wa} size={28} />
        <span className="float-wa-tip">Chat with us</span>
      </a>
    </footer>
  );
}
