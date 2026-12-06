// All editable site content lives here. See remaining.md for what still needs filling in.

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

export const waLink = (text = "") =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// `price: null` = "Message for price".
export const services = [
  {
    id: "page",
    no: "01",
    title: "Page Setup & Post Design",
    bn: "Page সাজানো থেকে post design, সব এক জায়গায়।",
    blurb:
      "Your Facebook page set up properly, plus static posts that make people stop scrolling.",
    items: [
      { name: "Facebook page setup & optimisation", price: "৳800" },
      { name: "Post design", price: "৳200 / post" },
      { name: "10-post pack", price: "৳1,800" },
    ],
    includes: [
      "Profile picture & cover",
      "Bio, category, contact buttons",
      "Messenger & WhatsApp links",
      "Facebook & Instagram sizes",
    ],
    time: "1–5 days",
    revisions: "1–2 rounds free",
  },
  {
    id: "content",
    no: "02",
    title: "Content Creation",
    bn: "Caption লেখা — বাংলা, Banglish বা English-এ।",
    blurb:
      "Captions that sound like you and a monthly plan so your page never goes quiet.",
    items: [
      { name: "Captions & copywriting", price: "৳100 / post" },
      { name: "Monthly content plan", price: "৳1,500" },
    ],
    includes: ["12 post ideas & topics", "Posting schedule", "Hashtag suggestions", "Bangla, Banglish or English"],
    time: "1–3 days",
    revisions: "2 rounds free",
  },
  {
    id: "reels",
    no: "03",
    title: "Reels & Video",
    bn: "ফোনে তোলা footage-ও হতে পারে দারুণ reel।",
    blurb:
      "15–30 second reels from your footage or photos, with captions, transitions and royalty-free music.",
    items: [
      { name: "Simple reel", price: "৳700" },
      { name: "Product promo reel", price: "৳1,200" },
    ],
    includes: ["15–30 sec edit", "Captions & transitions", "Royalty-free music", "Extra effects on promo reels"],
    time: "2–5 days",
    revisions: "2 rounds of small edits",
  },
  {
    id: "ads",
    no: "04",
    title: "Meta Ads",
    bn: "Boost নয়, ঠিকমতো campaign।",
    blurb:
      "For sellers who only boost posts today: a proper campaign with the right audience, creative and tracking.",
    items: [
      { name: "Campaign setup", price: null },
      { name: "Monthly management", price: null },
    ],
    includes: [
      "Audience, creative, objective & tracking",
      "Monitoring & optimisation",
      "Short monthly summary",
      "You own the ad account",
    ],
    note: "Ad budget goes directly to Meta. No guarantee of sales or results.",
    time: "2–3 days setup",
    revisions: "Ongoing adjustments",
  },
  {
    id: "web",
    no: "05",
    title: "Websites",
    bn: "আপনার business-এর নিজের website।",
    blurb:
      "Landing pages, business websites and e-commerce stores, built to the scope we agree on.",
    items: [
      { name: "Landing page", price: null },
      { name: "Business website", price: null },
      { name: "E-commerce store", price: null },
    ],
    includes: ["Mobile-friendly", "Contact & order buttons", "7 days of bug fixes", "Domain & hosting paid by you"],
    time: "Agreed in the quote",
    revisions: "2 design rounds + 1",
  },
];

// `price: null` = "Message for price".
export const packages = [
  { name: "Launch Starter", tag: "Go online", price: "৳2,800", per: "one time", worth: "৳3,200", items: ["Page setup", "8 posts", "8 captions"] },
  { name: "Monthly Content", tag: "Stay active", price: "৳4,800", per: "/ month", worth: "৳6,200", items: ["Content plan", "12 posts with captions", "2 reels"] },
  { name: "Sales Boost", tag: "Sell more", price: null, items: ["Everything in Monthly Content", "Meta Ads campaign setup", "Monthly ads management"] },
  { name: "Custom Website", tag: "Your own site", price: null, items: ["Landing page, business site or e-commerce", "Designed for your brand", "Mobile-friendly & fast", "7 days of bug fixes"] },
];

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
