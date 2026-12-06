# How to show your work in the "My projects" section

You have 5 pieces of work, and each one is a different kind of thing:

| # | Work | Type | Best way to show it |
|---|------|------|---------------------|
| 1 | Website #1 | Website | Screenshot in a laptop/phone frame + "Visit site ↗" button |
| 2 | Website #2 | Website | Same as above |
| 3 | Reel for a brand | Video | Short muted autoplay loop in a phone frame + "Watch on Instagram/Facebook ↗" |
| 4 | Page setup | Facebook page | Before → after slider (old page vs. your setup) |
| 5 | Ads for a page | Meta Ads | Ad creative + 2–3 result numbers |

The rule for all of them: **show the result, then say what you did, then give a link.**
A visitor decides in about 3 seconds, so the picture must do most of the talking.

---

## Recommended layout: "case cards" with a filter

```
[ All ]  [ Websites ]  [ Reels ]  [ Page setup ]  [ Ads ]      ← filter chips

┌──────────── big card (featured website) ────────────┐  ┌─ reel card ─┐
│  laptop mockup with screenshot          Brand name  │  │  phone      │
│                                         Website     │  │  frame,     │
│                                         What I did  │  │  video      │
│                                         Visit ↗     │  │  playing    │
└─────────────────────────────────────────────────────┘  └─────────────┘
┌─ page setup card ──────┐ ┌─ ads card ──────────────┐ ┌─ website #2 ──┐
│  before | after slider │ │ ad image + 3 numbers    │ │ screenshot    │
└────────────────────────┘ └─────────────────────────┘ └───────────────┘
```

Every card has the same 4 parts:

1. **Visual** (screenshot, video, before/after, ad creative)
2. **Client name + type** (e.g. "ESVO Apparel · Reel")
3. **One line of what you did** (e.g. "Edited a 20-sec product reel from phone footage")
4. **Link** to the live thing (website, reel post, Facebook page)

---

## 1 & 2. Websites

**What to collect**
- Full-width desktop screenshot (1440×900) and a phone screenshot (390×844) of the home page.
- The live URL.

**How to show**
- Put the desktop screenshot inside a simple browser/laptop frame and the phone screenshot overlapping in the corner. This is what makes it look "real".
- On hover, the screenshot slowly scrolls down (use a tall full-page screenshot), so people see the whole site without leaving.
- Button: **Visit site ↗** (opens in new tab).
- Short text: what kind of site (landing page / business / e-commerce), and 2–3 things you built ("order button to WhatsApp", "product catalogue", "mobile-first").

Make the better website the **featured (big) card**. It is your highest-value service.

---

## 3. The reel you made for a brand

People ask "how do I know you made this?" Answer that on the card:

**What to collect**
- The final reel as MP4 (keep it under ~3 MB: 720p, 8–15 seconds is enough for the preview).
- The link to where the brand posted it (Instagram / Facebook).
- If the brand agrees: a screenshot of the post showing their page name, or a one-line quote from them.

**How to show**
- Phone frame with the video playing **muted, looped, autoplay** (`<video muted loop playsinline autoplay>`). A tap opens the real post.
- Under it: "Reel for **Brand name** · Edited from phone footage · Posted on their page ↗".
- Optional but strong proof: a small **"raw → final"** toggle. Show 3 seconds of the raw footage, then the edited version. This proves the editing was yours, not just "I posted a video".
- If the reel has view counts on the brand's page, show them: "12.4K views".

File placement: `public/projects/brand-reel.mp4` and a poster image `public/projects/brand-reel.jpg` (shown before the video loads).

---

## 4. Page setup

The value of a page setup is the **change**, so show before and after.

**What to collect**
- Screenshot of the page **before** you touched it (if you have it).
- Screenshot of the page **after** (profile, cover, bio, buttons visible). Take it on a phone, because that is how customers see it.
- The page link.

**How to show**
- A **before/after slider**: drag the handle left/right to reveal old vs. new. If you have no "before" screenshot, show the phone screenshot with small numbered labels pointing at what you did: ① cover ② profile picture ③ bio ④ WhatsApp button ⑤ first 6 posts.
- Text: "Set up the page from scratch: cover, profile, bio, contact buttons and the first posts."
- Button: **See the page ↗**

---

## 5. Ads for a page

Ads are proven with numbers. Never show fake or rounded-up numbers.

**What to collect** (from Meta Ads Manager, with the client's OK)
- 1–2 of the ad creatives (image or video).
- 2–3 real results: reach, messages/leads, cost per message, or spend vs. sales. Example: "48K reach · 210 messages · ৳6 per message".
- Time period ("in 14 days").
- A cropped screenshot of the Ads Manager results (hide the account name/ID if the client wants).

**How to show**
- Card with the creative on the left, and 3 big numbers on the right (same style as the "1–3 / Mins / 17h" facts in the About section, so it looks consistent).
- Small text: "Campaign for **Page name** · Messages objective · 14 days".
- If the client does not allow numbers: show the creative and write what you did ("audience research, 3 creatives, A/B tested, weekly optimisation").

---

## Data shape (when you build it)

All projects stay in `lib/site.js`, one entry each. A shape that covers all 5 types (client names and numbers below are placeholders, use your real ones):

```js
export const projects = [
  {
    type: "website",                       // website | reel | page | ads
    client: "Évora",
    title: "E-commerce website",
    did: "Designed and built a mobile-first store with WhatsApp ordering.",
    image: "/projects/evora-desktop.jpg",
    imageMobile: "/projects/evora-mobile.jpg",
    url: "https://...",
    featured: true,
  },
  {
    type: "reel",
    client: "ESVO Apparel",
    title: "Product reel",
    did: "Edited a 20-sec reel from phone footage.",
    video: "/projects/esvo-reel.mp4",
    image: "/projects/esvo-reel.jpg",      // poster frame
    url: "https://instagram.com/reel/...",
    stat: "12.4K views",
  },
  {
    type: "page",
    client: "Ayse Jewelleries",
    title: "Facebook page setup",
    did: "Cover, profile, bio, buttons and first posts.",
    before: "/projects/ayse-before.jpg",
    image: "/projects/ayse-after.jpg",
    url: "https://facebook.com/...",
  },
  {
    type: "ads",
    client: "Trendings",
    title: "Meta Ads campaign",
    did: "Messages campaign, 3 creatives, weekly optimisation.",
    image: "/projects/trendings-ad.jpg",
    stats: [["48K", "reach"], ["210", "messages"], ["৳6", "per message"]],
    period: "14 days",
  },
];
```

The component then picks a card style by `type`. Put files in `public/projects/`.

---

## Checklist before you publish a project

- [ ] Client said yes to showing it (ask on WhatsApp, keep the message).
- [ ] Images are compressed (under ~300 KB each; use squoosh.app).
- [ ] Videos are muted previews under ~3 MB; the full reel stays on Instagram/Facebook.
- [ ] Every number is real and has a time period.
- [ ] Every card has a working link.
- [ ] Remove the 6 "Concept" posters once you have 4+ real projects (or keep 1–2 as "Pixlo launch campaign").
