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

// What an admin server action hands back to its form.
export type FormState = { error?: string; ok?: string } | null;
