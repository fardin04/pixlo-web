"use client";
import { useRef, useState, type FormEvent } from "react";
import { site, waLink } from "@/lib/site";
import type { Service } from "@/lib/types";

type Enquiry = Record<string, string>;

const toText = (d: Enquiry) =>
  [
    "Assalamu alaikum! New enquiry from the Pixlo website:",
    `Name: ${d.name}`,
    `Phone/WhatsApp: ${d.phone}`,
    d.business && `Business: ${d.business}`,
    `Service: ${d.service}`,
    `Message: ${d.message}`,
  ]
    .filter(Boolean)
    .join("\n");

export default function Contact({ services, h1 = false }: { services: Service[]; h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<{ type: string; msg: string; wa?: string }>({ type: "", msg: "" });
  const [sent, setSent] = useState<Enquiry | null>(null); // the enquiry, once it reached our inbox

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current!.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form.current!)) as Enquiry;
    if (d.botcheck) return; // honeypot: bots fill hidden fields
    setStatus({ type: "wait", msg: "Sending…" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Pixlo enquiry: ${d.service} (${d.name})`,
          from_name: "Pixlo website",
          ...d,
          message: toText(d),
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus({ type: "", msg: "" });
      setSent(d);
    } catch {
      setStatus({ type: "err", msg: "Couldn't send right now. Please message us on WhatsApp instead.", wa: toText(d) });
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="contact-intro" data-reveal>
          <p className="eyebrow"><span className="dot" /> Contact</p>
          <H className="h2">Tell us about your business.</H>
          <p className="bn">আপনার requirement জানান — কয়েক মিনিটেই reply, ১৭ ঘণ্টার মধ্যে quote।</p>
          <ol className="next-steps">
            <li><b>You hit send</b><span>Your message lands straight in our inbox.</span></li>
            <li><b>We reply {site.reply}</b><span>A real person, in Bangla or English.</span></li>
            <li><b>Quote within {site.quote}</b><span>Scope, price and timeline in writing. No surprises.</span></li>
          </ol>
        </div>

        <div data-reveal>
        {sent ? (
          <div className="thanks" role="status">
            <span className="thanks-tick" aria-hidden="true">✓</span>
            <h3 className="h3">Thank you, {sent.name.split(" ")[0]}!</h3>
            <p>
              We got your message about <b>{sent.service}</b>. We'll contact you on {sent.phone} {site.reply}, and
              send a written quote within {site.quote}.
            </p>
            <p className="bn">ধন্যবাদ! আমরা খুব শিগগিরই আপনার সাথে যোগাযোগ করব।</p>
            <div className="thanks-actions">
              <a className="btn btn-terra" href={waLink(toText(sent))} target="_blank" rel="noopener">Can't wait? Chat on WhatsApp</a>
              <button type="button" className="btn btn-ghost" onClick={() => setSent(null)}>Send another message</button>
            </div>
          </div>
        ) : (
          <form ref={form} className="form" onSubmit={send}>
            <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label>
              <span>Your name *</span>
              <input name="name" required maxLength={80} autoComplete="name" />
            </label>
            <label>
              <span>Phone / WhatsApp *</span>
              <input name="phone" type="tel" required pattern="[0-9+\-\s]{8,20}" title="Phone number (8–20 digits)" autoComplete="tel" />
            </label>
            <label>
              <span>Business name</span>
              <input name="business" maxLength={100} />
            </label>
            <label>
              <span>What do you need? *</span>
              <select name="service" required defaultValue="">
                <option value="" disabled>Choose a service</option>
                {services.map((s) => <option key={s.id}>{s.title}</option>)}
                <option>Package</option>
                <option>Logo / AI agent / automation (custom)</option>
                <option>Not sure yet</option>
              </select>
            </label>
            <label className="full">
              <span>Message *</span>
              <textarea name="message" rows={4} required maxLength={1500} placeholder="Business type, what you need, how many, and your deadline." />
            </label>
            <div className="form-actions full">
              <button type="submit" className="btn btn-terra btn-send" disabled={status.type === "wait"}>
                Send message <span aria-hidden="true">→</span>
              </button>
            </div>
            {status.msg && (
              <p className={`form-status ${status.type} full`} role="status">
                {status.msg}{" "}
                {status.wa && <a href={waLink(status.wa)} target="_blank" rel="noopener">Open WhatsApp →</a>}
              </p>
            )}
          </form>
        )}
        </div>
      </div>
    </section>
  );
}
