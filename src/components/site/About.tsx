const facts = [
  { n: "1–3", t: "clients at a time, so every job gets real attention" },
  { n: "Mins", t: "is all it usually takes to get a reply on WhatsApp" },
  { n: "17h", t: "to get a written quote with scope, price and timeline" },
  { n: "2×", t: "free revision rounds on most work" },
];

const marquee = ["Page setup", "Post design", "Captions", "Content plans", "Reels", "Meta Ads", "Websites"];

export default function About({ h1 = false }: { h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <section id="about" className="about">
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              {m} <i className="dot" />
            </span>
          ))}
        </div>
      </div>

      <div className="wrap about-grid">
        <div data-reveal>
          <p className="eyebrow"><span className="dot" /> About Pixlo</p>
          <H className="h2">
            A small studio that helps local shops look as good online as they do <em>in person</em>.
          </H>
        </div>
        <div className="about-body" data-reveal>
          <p>
            Lots of boutiques and small businesses in Bangladesh sell great products, but you can't find them online,
            or their page looks unfinished. Pixlo fixes that. We set up your page, design your posts, write your
            captions, edit your reels, run your ads and build your website, all in one place.
          </p>
          <p className="bn">আপনার business-এর নাম, কাজ আর ছবি আমাদের দিন। বাকিটা আমরা সুন্দর করে সাজিয়ে দেব।</p>
          <div className="voice">Simple words. Clear prices. No big promises.</div>
        </div>
      </div>

      <div className="wrap facts">
        {facts.map((f, i) => (
          <div className="fact" key={f.n} data-reveal style={{ "--d": `${i * 90}ms` }}>
            <span className="fact-n">{f.n}</span>
            <span className="fact-t">{f.t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
