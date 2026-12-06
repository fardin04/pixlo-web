# Pixlo website — remaining before deploy

All text, prices, links and lists live in **`lib/site.js`**.

## Before deploy

- [ ] **Test the form once on the live site.** Send a test message → you should see the "Thank you" card, and an email arrives at support.pixlo.agency@gmail.com (check Spam the first time and mark it "Not spam").
- [ ] **Turn on Gmail notifications** for support.pixlo.agency@gmail.com on your phone, so form messages ping you right away (this is the free way to get them "instantly").
- [ ] **Messenger app link (optional, 2 minutes).** Right now the Messenger buttons use `m.me/pixlostudio`. On a computer that always opens messenger.com in the browser (there is no desktop app link). To make phones open the **Messenger app** directly:
  1. Open your Facebook Page → **About** → **Page transparency** → copy the **Page ID** (a long number).
  2. Paste it into `messengerId: ""` in `lib/site.js`.
  - If someone doesn't have the app, it falls back to m.me automatically.
- [ ] **Domain.** When you have it (e.g. pixlo.agency), add `metadataBase: new URL("https://pixlo.agency")` to `metadata` in `app/layout.js`, so WhatsApp/Facebook link previews show the image.

## Can the form send to my WhatsApp too? (your question)

**From the WhatsApp Business app: no.** The green WhatsApp Business app on your phone has no API key.

**From the WhatsApp Business Platform (Cloud API): yes, but it's not a simple key.**
- You set it up at developers.facebook.com (Meta Business account → WhatsApp → Cloud API).
- The access token is a **secret**, so it can't go in this website's code (anyone could read it). It needs a small server function (e.g. a Netlify or Cloudflare function) that the form calls.
- Sending yourself a notification is a "business-initiated" message: it needs an **approved message template** and Meta charges a small fee per message.
- Using your current number with the API: check in Meta's setup whether "coexistence" (API + Business app on the same number) is offered for your number; otherwise the API needs a separate number.

**Recommendation:** for now, Web3Forms email + Gmail notifications on your phone gives you the same speed for free. Do the Cloud API later if you get many enquiries. When you want it, ask me and I'll add the server function.

## Later

- [ ] Redesign "My projects" with your real work: see `projectsection.md`.
- [ ] Client logo links: in `clients` in `lib/site.js`, set `url` to each brand's Facebook page.
- [ ] Testimonials, once clients give them.

## Deploy

```bash
npm run build      # writes the static site to /out
```

Upload the `out/` folder to Netlify, Cloudflare Pages or Vercel (free). Drag-and-drop on Netlify works.
