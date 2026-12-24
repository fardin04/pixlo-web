// Shapes of the database rows (see scripts/setup-db.ts).

export type ServiceItem = {
  name: string;
  price: number | null; // null = "Message for price"
  unit: string; // shown after the price, e.g. "/ post"
  time?: string;
  hide?: boolean; // price shown on the rate card only
};

export type Mock = "page" | "content" | "reels" | "ads" | "web";

export type Service = {
  id: number;
  slug: string;
  title: string;
  bn: string;
  blurb: string;
  items: ServiceItem[];
  includes: string[];
  details: string[];
  note: string;
  time: string;
  revisions: string;
  mock: Mock;
  sort: number;
  visible: boolean;
};

export type Package = {
  id: number;
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  price: number | null;
  worth: number | null;
  per: string;
  hide: boolean;
  featured: boolean;
  items: string[];
  sort: number;
  visible: boolean;
};

export type RateCard = Partial<{
  lead: string;
  intro: string;
  capacity: string;
  offer_on: boolean;
  offer_title: string;
  offer_text: string;
  offer_note: string;
  steps: string[]; // "Title | detail"
  payment: string[];
  expect: string[];
  timeline_note: string;
  rush_note: string;
  revision_note: string;
}>;

export type Project = {
  id: number;
  slug: string;
  type: Mock;
  client: string;
  title: string;
  summary: string;
  body: string;
  features: string[];
  stats: [string, string][];
  period: string;
  cover: string;
  images: string[];
  video: string;
  url: string;
  featured: boolean;
  sort: number;
  visible: boolean;
};

export type InvoiceItem = { title: string; price: number | null; sale: number | null; paid?: boolean; hide?: boolean }; // hide = left out of the PDF

export type Invoice = {
  id: number;
  no: string;
  client: string;
  phone: string;
  date: string; // YYYY-MM-DD
  items: InvoiceItem[];
  discount: number;
  paid: number;
  note: string;
};

// What an admin server action hands back to its form.
export type FormState = { error?: string; ok?: string } | null;
