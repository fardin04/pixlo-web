// Creates the tables and fills empty ones with Pixlo's starting content. Safe to re-run.
// Run: npm run db:setup
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

await sql`create table if not exists services (
  id serial primary key,
  slug text unique not null,
  title text not null,
  bn text not null default '',
  blurb text not null default '',
  items jsonb not null default '[]',      -- [{ name, price, unit, time, hide }]
  includes jsonb not null default '[]',   -- chips
  details jsonb not null default '[]',    -- rate card bullet points
  note text not null default '',
  time text not null default '',
  revisions text not null default '',
  mock text not null default 'web',       -- homepage illustration: page | content | reels | ads | web
  sort int not null default 0,
  visible boolean not null default true
)`;

await sql`create table if not exists packages (
  id serial primary key,
  slug text unique not null,
  name text not null,
  tag text not null default '',
  blurb text not null default '',
  price int,                              -- null = "Message for price"
  worth int,                              -- separate value, shown crossed out
  per text not null default '',
  hide boolean not null default false,    -- price only on the rate card
  featured boolean not null default false,
  items jsonb not null default '[]',
  sort int not null default 0,
  visible boolean not null default true
)`;

await sql`create table if not exists projects (
  id serial primary key,
  slug text unique not null,
  type text not null default 'content',   -- web | reels | ads | page | content (same keys as services.mock)
  client text not null default '',
  title text not null,
  summary text not null default '',       -- one line on the card: what we did
  body text not null default '',          -- project page text; blank line = new paragraph
  features jsonb not null default '[]',   -- "What we did" bullets
  stats jsonb not null default '[]',      -- [["316", "conversations"], ...]: real numbers only
  period text not null default '',        -- e.g. "Dec 2026"
  cover text not null default '',         -- main image (websites: a tall full-page screenshot)
  images jsonb not null default '[]',     -- more image URLs
  video text not null default '',         -- reel (mp4)
  url text not null default '',           -- live site / post
  featured boolean not null default false,
  sort int not null default 0,
  visible boolean not null default true
)`;

await sql`create table if not exists invoices (
  id serial primary key,
  no text not null default '',
  client text not null default '',
  phone text not null default '',
  date date not null default current_date,
  items jsonb not null default '[]',      -- [{ title, price, sale, paid, hide }]: price = real price, sale = discount price or null, hide = not in the PDF
  discount int not null default 0,        -- extra discount on the whole invoice
  paid int not null default 0,            -- received so far; status (paid / partly / unpaid) follows from it
  note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
)`;

await sql`create table if not exists settings (key text primary key, value jsonb not null)`;
await sql`create table if not exists login_fails (ip text not null, at timestamptz not null default now())`;

const services = [
  {
    slug: "page-setup-post-design",
    mock: "page",
    title: "Page Setup & Post Design",
    bn: "Page সাজানো থেকে post design, সব এক জায়গায়।",
    blurb: "Your Facebook page set up properly, plus static posts that make people stop scrolling.",
    items: [
      { name: "Facebook page setup & optimisation", price: 800, unit: "", time: "1–2 days" },
      { name: "Post design", price: 200, unit: "/ post", time: "1–2 days" },
      { name: "10-post pack", price: 1800, unit: "", time: "3–5 days" },
    ],
    includes: ["Profile picture & cover", "Bio, category, contact buttons", "Messenger & WhatsApp links", "Facebook & Instagram sizes"],
    details: [
      "Page setup covers profile picture and cover, bio, category, contact buttons, Messenger/WhatsApp links and basic settings.",
      "Posts use your supplied photos, text and logo; larger packs are about ৳180 per post.",
    ],
    time: "1–5 days",
    revisions: "1–2 rounds free",
  },
  {
    slug: "content-creation",
    mock: "content",
    title: "Content Creation",
    bn: "Caption লেখা — বাংলা, Banglish বা English-এ।",
    blurb: "Captions that sound like you and a monthly plan so your page never goes quiet.",
    items: [
      { name: "Captions & copywriting", price: 100, unit: "/ post", time: "1–2 days" },
      { name: "Monthly content plan", price: 1500, unit: "", time: "3 days" },
    ],
    includes: ["12 post ideas & topics", "Posting schedule", "Hashtag suggestions", "Bangla, Banglish or English"],
    details: ["A content plan includes 12 ideas, a posting schedule and hashtag suggestions; captions are separate."],
    time: "1–3 days",
    revisions: "2 rounds free",
  },
  {
    slug: "reels-video",
    mock: "reels",
    title: "Reels & Video",
    bn: "ফোনে তোলা footage-ও হতে পারে দারুণ reel।",
    blurb: "15–30 second reels from your footage or photos, with captions, transitions and royalty-free music.",
    items: [
      { name: "Simple reel (15–30 sec)", price: 700, unit: "/ reel", time: "2–4 days" },
      { name: "Product promo reel", price: 1200, unit: "/ reel", time: "3–5 days" },
    ],
    includes: ["15–30 sec edit", "Captions & transitions", "Royalty-free music", "Extra effects on promo reels"],
    details: ["Edited from your footage or photos, with captions, transitions and royalty-free or platform-library music."],
    time: "2–5 days",
    revisions: "2 rounds of small edits",
  },
  {
    slug: "meta-ads",
    mock: "ads",
    title: "Meta Ads",
    bn: "Boost নয়, ঠিকমতো campaign।",
    blurb: "For sellers who only boost posts today: a proper campaign with the right audience, creative and tracking.",
    items: [
      { name: "Campaign setup", price: 1500, unit: "one time", time: "2–3 days after account access", hide: true },
      { name: "Monthly management", price: 4000, unit: "/ month", hide: true },
    ],
    includes: ["Audience, creative, objective & tracking", "Monitoring & optimisation", "Short monthly summary", "You own the ad account"],
    details: [
      "Monthly management covers up to ৳20,000 monthly ad spend and 2 active campaigns.",
      "Above ৳20,000 spend: add 10% of the amount above ৳20,000.",
      "Each extra active campaign: +৳1,000 per month.",
      "Recommended minimum ad budget: ৳5,000 per month.",
      "You own the ad account and give Pixlo advertiser access.",
    ],
    note: "Ad budget goes directly to Meta. No guarantee of sales or results.",
    time: "2–3 days setup",
    revisions: "Ongoing adjustments",
  },
  {
    slug: "websites",
    mock: "web",
    title: "Websites",
    bn: "আপনার business-এর নিজের website।",
    blurb: "Landing pages, business websites and e-commerce stores, built to the scope we agree on.",
    items: [
      { name: "Landing page", price: null, unit: "" },
      { name: "Business website", price: null, unit: "" },
      { name: "E-commerce store", price: null, unit: "" },
    ],
    includes: ["Mobile-friendly", "Contact & order buttons", "7 days of bug fixes", "Domain & hosting paid by you"],
    details: [
      "Quoted after a short discussion: site type, pages, features, content, design references and budget.",
      "Seven days of bug fixes are included after delivery; ongoing maintenance is separate.",
      "Logo and brand identity, AI agents, n8n automation and other custom work are also quoted to scope.",
    ],
    time: "Agreed in the quote",
    revisions: "2 design rounds + 1",
  },
];

const packages = [
  { slug: "launch-starter", name: "Launch Starter", tag: "Go online", price: 2800, worth: 3200, per: "one time", items: ["Page setup", "8 posts", "8 captions"] },
  { slug: "monthly-content", name: "Monthly Content", tag: "Stay active", price: 4800, worth: 6200, per: "/ month", featured: true, items: ["Content plan", "12 posts with captions", "2 reels"] },
  { slug: "sales-boost", name: "Sales Boost", tag: "Sell more", price: 8000, worth: 10200, per: "/ month", hide: true, items: ["Everything in Monthly Content", "Meta Ads campaign setup", "Monthly ads management"] },
  { slug: "custom-website", name: "Custom Website", tag: "Your own site", price: null, worth: null, per: "", items: ["Landing page, business site or e-commerce", "Designed for your brand", "Mobile-friendly & fast", "7 days of bug fixes"] },
];

const ratecard = {
  lead: "আপনার business-এর জন্য page, post, reel ও ads — কাজ শুরুর আগে scope, price আর timeline পরিষ্কার।",
  intro: "Starting prices are shown below. Your final written quote depends on quantity, complexity, deadline and the materials available.",
  capacity: "We work with 1–3 customers at a time; new orders depend on current capacity.",
  offer_on: true,
  offer_title: "20% off the first order",
  offer_text: "For the first 3 customers, in exchange for honest feedback. Permission to show the finished work is optional.",
  offer_note: "Applies to launch services and websites, not ad budget. Cannot be combined with another discount; if a package is lower, the package price applies instead.",
  steps: [
    "Message us | Messenger or WhatsApp works.",
    "Share a few details | Business type, goal, materials, quantity and deadline.",
    "Get a written quote | Scope, price and timeline within 24 hours. Valid for 7 days.",
    "Confirm to begin | Confirm in writing and pay the advance.",
  ],
  payment: [
    "Orders under ৳3,000: 100% advance.",
    "Orders of ৳3,000 or more: 50% advance and 50% before final delivery.",
    "Monthly services: monthly advance.",
    "Websites: quote-based schedule; default is 50% advance and 50% before delivery.",
    "Service fees and ad budgets are always separate.",
  ],
  expect: [
    "You provide photos, footage, logo and text unless extra creative work is quoted.",
    "Photography and video shooting are not available at launch.",
    "Final files are JPG, PNG or MP4; editable source files cost extra.",
    "Finished work may appear in Pixlo’s portfolio unless you ask otherwise.",
    "No service guarantees sales, orders or ad results.",
  ],
  timeline_note: "Delivery time starts after the advance and all materials are received.",
  rush_note: "Rush delivery faster than these timelines costs +30%.",
  revision_note: "A revision means a small change to text, colour, layout or timing. A new concept, direction or footage is new work. Extra rounds cost 10–20% of the original price, quoted before starting.",
};

const [{ n: svcCount }] = await sql`select count(*)::int as n from services`;
if (!svcCount) {
  for (const [i, s] of services.entries())
    await sql`insert into services (slug, mock, title, bn, blurb, items, includes, details, note, time, revisions, sort)
      values (${s.slug}, ${s.mock}, ${s.title}, ${s.bn}, ${s.blurb}, ${JSON.stringify(s.items)}, ${JSON.stringify(s.includes)},
              ${JSON.stringify(s.details)}, ${s.note ?? ""}, ${s.time}, ${s.revisions}, ${i})`;
  console.log(`services: added ${services.length}`);
} else console.log(`services: kept ${svcCount} existing`);

const [{ n: pkCount }] = await sql`select count(*)::int as n from packages`;
if (!pkCount) {
  for (const [i, p] of packages.entries())
    await sql`insert into packages (slug, name, tag, price, worth, per, hide, featured, items, sort)
      values (${p.slug}, ${p.name}, ${p.tag}, ${p.price}, ${p.worth}, ${p.per}, ${!!p.hide}, ${!!p.featured}, ${JSON.stringify(p.items)}, ${i})`;
  console.log(`packages: added ${packages.length}`);
} else console.log(`packages: kept ${pkCount} existing`);

await sql`insert into settings (key, value) values ('ratecard', ${JSON.stringify(ratecard)}) on conflict (key) do nothing`;
console.log("settings: ratecard ready");
