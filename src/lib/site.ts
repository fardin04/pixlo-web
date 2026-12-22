// Site-wide settings and content not yet in the admin. See remaining.md for what still needs filling in.

export const site = {
  name: "Pixlo",
  // Live site, no trailing slash. Used for canonical URLs, sitemap, robots and Open Graph.
  url: "https://pixloooo.vercel.app",
  tagline: "Page, post, reel, website: your business, online-ready.",
  // WhatsApp 01973688263, digits only with country code
  whatsapp: "8801973688263",
  // Web3Forms access key (public by design: it can only send mail to support.pixlo.agency@gmail.com)
  web3formsKey: "d3f3fc8c-2b12-4ea7-95e3-50c7f3456983",
  email: "support.pixlo.agency@gmail.com",
  facebook: "https://www.facebook.com/pixlostudio",
  messenger: "https://m.me/pixlostudio",
  // TODO(remaining.md): numeric Facebook Page ID, lets phones open the Messenger app directly
  messengerId: "",
  instagram: "https://www.instagram.com/pixlo_bd",
  facebookHandle: "@pixlostudio",
  instagramHandle: "@pixlo_bd",
  reply: "within minutes",
  quote: "17 hours",
  advance: "40%",
  payments: ["bKash", "Nagad", "Rocket", "Bank transfer"],
};

export const waLink = (text = ""): string =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// Services, packages and the rate card live in the database: edit them in the admin.

export const steps = [
  { t: "Message us", d: "On WhatsApp or Messenger. Tell us what you need." },
  { t: "A few questions", d: "Business type, goal, materials, quantity, deadline." },
  { t: "Written quote", d: `Scope, price and timeline within ${site.quote}.` },
  { t: `${site.advance} advance`, d: `Confirm, pay ${site.advance} by bKash, Nagad, Rocket or bank, and we start.` },
  { t: "Preview & delivery", d: "Review the preview, ask for changes, then get final files." },
];

// Pixlo launch-campaign posters as concept work for now.
// TODO(remaining.md): add real client projects (thumbnail in public/projects/, url = live link).
export const projects = [
  { title: "Online business setup", category: "Concept · Campaign", thumb: "/poster-01-online-setup.webp", url: "" },
  { title: "Social content design", category: "Concept · Post design", thumb: "/poster-02-content-design.webp", url: "" },
  { title: "Reels & video editing", category: "Concept · Reels", thumb: "/poster-03-reels-editing.webp", url: "" },
  { title: "Website development", category: "Concept · Website", thumb: "/poster-04-website-development.webp", url: "" },
  { title: "Monthly content", category: "Concept · Content", thumb: "/poster-05-monthly-content.webp", url: "" },
  { title: "Meta Ads", category: "Concept · Ads", thumb: "/poster-06-meta-ads.webp", url: "" },
];

// Logos live in public/clients/ (square, ~320px). `url` = their page, optional.
export const clients = [
  { name: "Ayse Jewelleries", logo: "/clients/ayse-jewelleries.webp", url: "" },
  { name: "ESVO Apparel", logo: "/clients/esvo-apparel.webp", url: "" },
  { name: "Trendings", logo: "/clients/trendings.webp", url: "" },
  { name: "A.A Art Gallery", logo: "/clients/aa-art-gallery.webp", url: "" },
  { name: "Évora", logo: "/clients/evora.webp", url: "" },
  { name: "Baby Shop by Tamanna", logo: "/clients/baby-shop-by-tamanna.webp", url: "" },
  { name: "Zenith", logo: "/clients/zenith.webp", url: "" },
];
