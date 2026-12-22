"use client";
import dynamic from "next/dynamic";
import { site, waLink } from "@/lib/site";

// WebGL only runs in the browser.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-canvas skel" aria-hidden="true" />,
});

const words = ["Page,", "post,", "reel,", "website."];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <p className="eyebrow hero-in" style={{ "--d": "0ms" }}>
          <span className="dot" /> Digital studio for small businesses
        </p>
        <h1 className="hero-title">
          {words.map((w, i) => (
            <span key={w} className="hero-word" style={{ "--d": `${120 + i * 110}ms` }}>
              {w}{" "}
            </span>
          ))}
          <em className="hero-word" style={{ "--d": "620ms" }}>
            Your business, online‑ready.
          </em>
        </h1>
        <p className="bn hero-in" style={{ "--d": "800ms" }}>
          Page setup, post design, content, reel আর Meta Ads — সব এক জায়গায়।
        </p>
        <div className="hero-cta hero-in" style={{ "--d": "920ms" }}>
          <a className="btn btn-terra" href={waLink("Assalamu alaikum! I want to get my business online with Pixlo.")} target="_blank" rel="noopener">
            Start on WhatsApp
          </a>
          <a className="btn btn-ghost" href="/#services">
            See services
          </a>
        </div>
      </div>
      <HeroScene />
      <a href="/#about" className="scroll-cue" aria-label="Scroll to about">
        <span />
      </a>
      <span className="sr-only">{site.tagline}</span>
    </section>
  );
}
