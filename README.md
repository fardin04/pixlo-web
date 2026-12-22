# Pixlo

**Page, post, reel, website: your business, online-ready.**

Pixlo is a small digital studio that helps local shops and small businesses in Bangladesh look as good online as they do in person.

## What we do

Many boutiques and small businesses in Bangladesh sell great products, but people can't find them online, or their page looks unfinished. Pixlo fixes that. We set up your page, design your posts, write your captions, edit your reels, run your ads and build your website, all in one place.

> আপনার business-এর নাম, কাজ আর ছবি আমাদের দিন। বাকিটা আমরা সুন্দর করে সাজিয়ে দেব।

Simple words. Clear prices. No big promises.

## Services

| | Service | What it covers |
|---|---|---|
| 01 | **Page Setup & Post Design** | Facebook page set up properly (profile, cover, bio, contact buttons, Messenger and WhatsApp links), plus static posts sized for Facebook and Instagram. |
| 02 | **Content Creation** | Captions in Bangla, Banglish or English, and monthly content plans with post ideas, a posting schedule and hashtag suggestions. |
| 03 | **Reels & Video** | 15–30 second reels from your footage or photos, with captions, transitions and royalty-free music. |
| 04 | **Meta Ads** | Proper campaigns instead of post boosting: audience, creative, objective, tracking, monitoring and a short monthly summary. You keep ownership of your ad account. |
| 05 | **Websites** | Landing pages, business websites and e-commerce stores: mobile-friendly, with contact and order buttons. |

## How we work

1. **Message us** on WhatsApp or Messenger and tell us what you need.
2. **A few questions** about your business, goal, materials, quantity and deadline.
3. **Written quote** with scope and timeline.
4. **Confirm** and we start.
5. **Preview & delivery**: review the preview, ask for changes, then get your final files.

## Why Pixlo

- We work with only 1–3 clients at a time, so every job gets real attention.
- Replies on WhatsApp usually take minutes.
- Most work includes free revision rounds.
- We talk to you in Bangla, Banglish or English, whichever you prefer.

## Clients

Ayse Jewelleries · ESVO Apparel · Trendings · A.A Art Gallery · Évora · Baby Shop by Tamanna · Zenith

## About this website

This repository is Pixlo's agency website. It is a single-page site that introduces the studio and makes it easy to get in touch. Sections:

- **Hero**: the tagline with an interactive 3D scene and a "Start on WhatsApp" button.
- **About**: who we are, what we do, and a few quick facts.
- **Services**: the five services above, with what each one includes and typical turnaround.
- **Projects**: examples of our work.
- **Clients**: logos of businesses we've worked with.
- **Contact**: a contact form plus WhatsApp, Messenger, email and social links.

The site is bilingual in spirit: English, with Bangla lines throughout for our local audience. It's built with Next.js and React, with React Three Fiber for the 3D hero, written in TypeScript, and runs on Vercel with a Neon Postgres database and Cloudinary for media. Services, packages and the rate card are edited in a private admin dashboard.

### Code layout

```
src/
  app/(site)/        public pages: home, privacy policy
  app/(private)/     unlisted pages: invoice maker, rate card
  app/s/s2/sadmin/   admin dashboard (login, services, packages, rate card)
  components/        site/, admin/, invoice/, ui/
  lib/               db, auth, money maths, site settings, types
scripts/setup-db.ts  creates the database tables (npm run db:setup)
```

## Find us

- Facebook: [@pixlostudio](https://www.facebook.com/pixlostudio)
- Instagram: [@pixlo_bd](https://www.instagram.com/pixlo_bd)
- Email: support.pixlo.agency@gmail.com
