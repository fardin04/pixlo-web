import Logo from "@/components/Logo";
import { site, waLink } from "@/lib/site";

export const metadata = {
  title: "Private Rate Card",
  description: "Pixlo service rates and working terms.",
  robots: { index: false, follow: false },
};

const serviceGroups = [
  {
    title: "Page Setup & Post Design",
    eyebrow: "01 / Social presence",
    prices: [
      ["Facebook page setup & optimisation", "৳800"],
      ["Simple post design", "৳200 / post"],
      ["10-post pack", "৳1,800"],
    ],
    note: "Page setup covers profile picture and cover, bio, category, contact buttons, Messenger/WhatsApp links and basic settings. Posts use your supplied photos, text and logo; larger packs are about ৳180 per post.",
  },
  {
    title: "Content Creation",
    eyebrow: "02 / Words & planning",
    prices: [
      ["Captions & copywriting", "৳100 / post"],
      ["Monthly content plan", "৳1,500"],
    ],
    note: "Captions in Bangla, Banglish or English. A content plan includes 12 ideas, a posting schedule and hashtag suggestions; captions are separate.",
  },
  {
    title: "Reels & Video",
    eyebrow: "03 / Short-form video",
    prices: [
      ["Simple reel (15–30 sec)", "৳700 / reel"],
      ["Product promo reel", "৳1,200 / reel"],
    ],
    note: "Edited from your footage or photos, with captions, transitions and royalty-free or platform-library music.",
  },
];

const packages = [
  {
    name: "Launch Starter",
    price: "৳2,800",
    cadence: "one time",
    value: "Separate value: about ৳3,200",
    includes: "Page setup + 8 posts + 8 captions",
  },
  {
    name: "Monthly Content",
    price: "৳4,800",
    cadence: "per month",
    value: "Separate value: about ৳6,200",
    includes: "Content plan + 12 posts with captions + 2 reels",
  },
  {
    name: "Sales Boost",
    price: "৳8,000",
    cadence: "per month",
    value: "Separate value: about ৳10,200",
    includes: "Monthly Content + Meta Ads monthly management",
  },
];

const timelines = [
  ["Page setup", "1–2 days"],
  ["Single post design", "1–2 days"],
  ["10-post pack", "3–5 days"],
  ["Captions", "1–2 days"],
  ["Monthly content plan", "3 days"],
  ["Simple reel", "2–4 days"],
  ["Product promo reel", "3–5 days"],
  ["Meta Ads setup", "2–3 days after account access"],
  ["Websites", "Agreed in the quote"],
];

const revisions = [
  ["Page setup", "1 round"],
  ["Post design", "2 rounds per post or batch"],
  ["Captions & content plan", "2 rounds"],
  ["Reels", "2 rounds of small edits"],
  ["Meta Ads", "1 creative round at setup; ongoing adjustments during management"],
  ["Websites", "2 design rounds + 1 round after content is added"],
];

function SectionHeading({ eyebrow, children }) {
  return (
    <div className="rate-section-head">
      <p className="eyebrow"><span className="dot" />{eyebrow}</p>
      <h2 className="h3">{children}</h2>
    </div>
  );
}

export default function PrivateRateCard() {
  return (
    <main className="rate-page">
      <header className="rate-top wrap">
        <a href="/" aria-label="Pixlo home"><Logo /></a>
        <span className="rate-private">Unlisted rate card</span>
      </header>

      <section className="rate-hero wrap">
        <p className="eyebrow"><span className="dot" /> PIXLO · SERVICE RATES</p>
        <h1 className="hero-title">Clear rates.<br /><em>Thoughtful work.</em></h1>
        <p className="rate-lead bn">
          আপনার business-এর জন্য page, post, reel ও ads — কাজ শুরুর আগে scope, price আর timeline পরিষ্কার।
        </p>
        <p className="rate-intro">
          Starting prices are shown below. Your final written quote depends on quantity, complexity, deadline and the materials available.
        </p>
        <div className="rate-capacity">
          <span className="rate-capacity-dot" />
          We work with 1–3 customers at a time; new orders depend on current capacity.
        </div>
      </section>

      <section className="rate-section wrap" aria-labelledby="rate-services-title">
        <SectionHeading eyebrow="01 / Launch services">
          <span id="rate-services-title">Services & starting prices</span>
        </SectionHeading>
        <div className="rate-service-grid">
          {serviceGroups.map((group) => (
            <article className="rate-card" key={group.title}>
              <p className="rate-card-eyebrow">{group.eyebrow}</p>
              <h3>{group.title}</h3>
              <ul className="rate-price-list">
                {group.prices.map(([name, price]) => (
                  <li key={name}><span>{name}</span><strong>{price}</strong></li>
                ))}
              </ul>
              <p className="rate-card-note">{group.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rate-section rate-ads-section" aria-labelledby="rate-ads-title">
        <div className="wrap">
          <SectionHeading eyebrow="04 / Paid campaigns">
            <span id="rate-ads-title">Meta Ads</span>
          </SectionHeading>
          <div className="rate-ads-card">
            <div className="rate-ads-price">
              <p>Campaign setup <span>one time</span></p>
              <strong>৳1,500</strong>
              <p>Monthly management <span>base fee</span></p>
              <strong>৳4,000<span className="rate-per"> / month</span></strong>
            </div>
            <div className="rate-ads-details">
              <p>Monthly management covers up to ৳20,000 monthly ad spend and 2 active campaigns.</p>
              <ul>
                <li>Above ৳20,000 spend: add 10% of the amount above ৳20,000.</li>
                <li>Each extra active campaign: +৳1,000 per month.</li>
                <li>Recommended minimum ad budget: ৳5,000 per month.</li>
                <li>Ad budget is paid by you directly to Meta; Pixlo never handles it.</li>
                <li>You own the ad account and give Pixlo advertiser access.</li>
                <li>One-campaign setup covers audience, creative, objective and tracking; management includes monitoring, optimisation and a short monthly summary.</li>
              </ul>
              <p className="rate-warning">Ad performance, sales, orders or revenue are not guaranteed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rate-section wrap" aria-labelledby="rate-packages-title">
        <SectionHeading eyebrow="05 / Optional bundles">
          <span id="rate-packages-title">Packages</span>
        </SectionHeading>
        <div className="rate-package-grid">
          {packages.map((item) => (
            <article className="rate-package" key={item.name}>
              <h3>{item.name}</h3>
              <p className="rate-package-price">{item.price}<span> {item.cadence}</span></p>
              <p className="rate-package-value">{item.value}</p>
              <p>{item.includes}</p>
            </article>
          ))}
        </div>
        <p className="rate-muted">Packages are optional; any service can also be ordered separately.</p>
      </section>

      <section className="rate-offer wrap">
        <div>
          <p className="rate-card-eyebrow">INTRODUCTORY OFFER</p>
          <h2>20% off the first order</h2>
          <p>For the first 3 customers, in exchange for honest feedback. Permission to show the finished work is optional.</p>
        </div>
        <p className="rate-offer-note">Applies to launch services and websites, not ad budget. Cannot be combined with another discount; if a package is lower, the package price applies instead.</p>
      </section>

      <section className="rate-section wrap" aria-labelledby="rate-custom-title">
        <SectionHeading eyebrow="06 / On request">
          <span id="rate-custom-title">Custom quotes</span>
        </SectionHeading>
        <div className="rate-custom-grid">
          <article className="rate-custom-card">
            <p className="rate-card-eyebrow">NO PUBLISHED PRICE</p>
            <h3>Websites & custom work</h3>
            <p>Landing pages, business websites and e-commerce sites are quoted after a discussion. Domain and hosting are separate and paid directly by you.</p>
            <p>Logo and brand identity, AI agents, n8n automation and other custom work are also quoted to scope.</p>
            <p>Website quotes cover agreed features, mobile-friendly design and contact/order buttons. Seven days of bug fixes are included after delivery; ongoing maintenance is separate.</p>
          </article>
          <ol className="rate-quote-steps">
            <li><b>Message us</b><span>Messenger or WhatsApp works.</span></li>
            <li><b>Share a few details</b><span>Business type, goal, materials, quantity and deadline.</span></li>
            <li><b>Get a written quote</b><span>Scope, price and timeline within 24 hours. Valid for 7 days.</span></li>
            <li><b>Confirm to begin</b><span>Confirm in writing and pay the advance.</span></li>
          </ol>
        </div>
        <p className="rate-muted">For website quotes, we’ll also discuss site type, pages, features, content/images, design references, domain/hosting status and budget.</p>
      </section>

      <section className="rate-section rate-details-section">
        <div className="wrap">
          <SectionHeading eyebrow="07 / Working terms">
            <span>Timelines, revisions & payment</span>
          </SectionHeading>
          <div className="rate-details-grid">
            <article className="rate-info-card">
              <h3>Typical delivery</h3>
              <p className="rate-muted">Timeline starts after the advance and all materials are received.</p>
              <dl className="rate-dl">
                {timelines.map(([name, time]) => <div key={name}><dt>{name}</dt><dd>{time}</dd></div>)}
              </dl>
              <p className="rate-warning">Rush delivery faster than these timelines costs +30%.</p>
            </article>
            <article className="rate-info-card">
              <h3>Free revision rounds</h3>
              <dl className="rate-dl">
                {revisions.map(([name, count]) => <div key={name}><dt>{name}</dt><dd>{count}</dd></div>)}
              </dl>
              <p>A revision means a small change to text, colour, layout or timing. A new concept, direction or footage is new work. Extra rounds cost 10–20% of the original price, quoted before starting.</p>
            </article>
            <article className="rate-info-card">
              <h3>Payment</h3>
              <ul className="rate-plain-list">
                <li>Orders under ৳3,000: 100% advance.</li>
                <li>Orders of ৳3,000 or more: 50% advance and 50% before final delivery.</li>
                <li>Monthly services: monthly advance.</li>
                <li>Websites: quote-based schedule; default is 50% advance and 50% before delivery.</li>
                <li>Service fees and ad budgets are always separate.</li>
              </ul>
            </article>
            <article className="rate-info-card">
              <h3>What to expect</h3>
              <ul className="rate-plain-list">
                <li>You provide photos, footage, logo and text unless extra creative work is quoted.</li>
                <li>Photography and video shooting are not available at launch.</li>
                <li>Final files are JPG, PNG or MP4; editable source files cost extra.</li>
                <li>Finished work may appear in Pixlo’s portfolio unless you ask otherwise.</li>
                <li>No service guarantees sales, orders or ad results.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <footer className="rate-footer wrap">
        <div>
          <p className="eyebrow"><span className="dot" /> READY WHEN YOU ARE</p>
          <h2 className="h3">Want to discuss an order?</h2>
          <p className="bn">আপনার কাজের details পাঠান — আমরা scope, price আর delivery time নিয়ে কথা বলব।</p>
        </div>
        <div className="rate-actions">
          <a className="btn btn-terra" href={waLink("Assalamu alaikum! I’d like to discuss a Pixlo service.")} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          <a className="btn btn-ghost" href={site.messenger} target="_blank" rel="noopener noreferrer">Messenger</a>
        </div>
        <p className="rate-disclaimer">This unlisted page is for convenient sharing, not access control. Anyone with the URL can view it.</p>
      </footer>
    </main>
  );
}
