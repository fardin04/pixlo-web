import { clients } from "@/lib/site";

const words = ["Trusted by local brands", "Boutiques", "Jewellers", "Apparel", "Art & gifts", "Kids' shops"];

function Logo({ c }: { c: (typeof clients)[number] }) {
  const img = <img src={c.logo} alt={`${c.name} logo`} width="320" height="320" loading="lazy" decoding="async" />;
  return (
    <span className="cx-logo skel" data-name={c.name}>
      {c.url ? <a href={c.url} target="_blank" rel="noopener" tabIndex={-1}>{img}</a> : img}
    </span>
  );
}

// Two tilted bands crossing like an X: brand words one way, client logos the other.
export default function Clients() {
  // Repeat so each half of the track is wider than the screen.
  const row = Array.from({ length: Math.max(2, Math.ceil(12 / clients.length)) }, () => clients).flat();
  return (
    <section className="clients" aria-labelledby="clients-h">
      <div className="wrap clients-head" data-reveal>
        <p className="eyebrow"><span className="dot" /> Worked with</p>
        <h2 className="h2" id="clients-h">Brands that trusted <em>Pixlo</em>.</h2>
      </div>

      {/* screen readers and keyboards get the plain list; the moving bands are decorative */}
      <ul className="sr-only">
        {clients.map((c) => <li key={c.name}>{c.url ? <a href={c.url}>{c.name}</a> : c.name}</li>)}
      </ul>

      <div className="cx" aria-hidden="true">
        <div className="cx-band cx-words">
          <div className="cx-track">
            {[...words, ...words, ...words, ...words].map((w, i) => (
              <span key={i}>{w}<i>✦</i></span>
            ))}
          </div>
        </div>
        <div className="cx-band cx-logos">
          <div className="cx-track">
            {[...row, ...row].map((c, i) => <Logo c={c} key={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
