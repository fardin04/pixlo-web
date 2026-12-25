# Pixlo website — remaining before deploy

Works (portfolio), invoices, services, packages and the rate card are edited in the **admin** (URL in `src/lib/routes.ts`). Other text, links and lists still live in **`src/lib/site.ts`**.

- **Works:** Admin → Works. Each work gets its own page (`/work/<kind>/<name>/`) and shows on `/work/`, its kind's page and the matching service page. Upload pictures and reels with the Upload buttons (they go to Cloudinary).
- **Invoices:** Admin → Invoices. Saved online: open any invoice to edit it, see Paid / Partly paid / Unpaid, and print it as PDF. Each line takes a real price and an optional discount price; the PDF shows them in two columns. Tick “You save” to print that line. The old private invoice URL is gone.

## Before deploy

- [ ] **Test the form once on the live site.** Send a test message → you should see the "Thank you" card, and an email arrives at support.pixlo.agency@gmail.com (check Spam the first time and mark it "Not spam").
- [ ] **Turn on Gmail notifications** for support.pixlo.agency@gmail.com on your phone, so form messages ping you right away (this is the free way to get them "instantly").
- [ ] **Messenger app link (optional, 2 minutes).** Right now the Messenger buttons use `m.me/pixlostudio`. On a computer that always opens messenger.com in the browser (there is no desktop app link). To make phones open the **Messenger app** directly:
  1. Open your Facebook Page → **About** → **Page transparency** → copy the **Page ID** (a long number).
  2. Paste it into `messengerId: ""` in `src/lib/site.ts`.
  - If someone doesn't have the app, it falls back to m.me automatically.
- [x] **Domain.** Set in `url` in `src/lib/site.ts` (https://pixloooo.vercel.app). Change it there if you move to a custom domain; canonical, sitemap, robots and link previews all follow.

## Can the form send to my WhatsApp too? (your question)

**From the WhatsApp Business app: no.** The green WhatsApp Business app on your phone has no API key.

**From the WhatsApp Business Platform (Cloud API): yes, but it's not a simple key.**
- You set it up at developers.facebook.com (Meta Business account → WhatsApp → Cloud API).
- The access token is a **secret**, so it can't go in this website's code (anyone could read it). It needs a small server function (e.g. a Netlify or Cloudflare function) that the form calls.
- Sending yourself a notification is a "business-initiated" message: it needs an **approved message template** and Meta charges a small fee per message.
- Using your current number with the API: check in Meta's setup whether "coexistence" (API + Business app on the same number) is offered for your number; otherwise the API needs a separate number.

**Recommendation:** for now, Web3Forms email + Gmail notifications on your phone gives you the same speed for free. Do the Cloud API later if you get many enquiries. When you want it, ask me and I'll add the server function.

## Later

- [x] Redesign "My projects" with your real work: 15 projects are in Admin → Works.
- [ ] Check every client is OK with their work on the site (projectsection.md checklist). Hide any that aren't in Admin → Works.
- [ ] Add live links for the reels and ESVO's Facebook page (Admin → Works → Live link), if the clients posted them.
- [ ] Client logo links: in `clients` in `src/lib/site.ts`, set `url` to each brand's Facebook page.
- [ ] Testimonials, once clients give them.

## Deploy (Vercel)

The site now has a database and an admin, so it runs on Vercel as a normal Next.js app (no more `out/` folder).

1. Vercel → Project → Settings → Environment Variables: add `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (copy them from `.env.local`).
2. Push to GitHub; Vercel builds it. `vercel.json` runs it in Singapore, next to the Neon database.
3. Prices, packages and rate-card text: edit them in the admin. Pages refresh as soon as you save.
4. New empty database? Run `npm run db:setup` once (creates the tables and the starting content).



SEO and Marketing TODO:
1. Actual case studies: Your portfolio currently presents several items as concepts. Add real client projects, with permission, including what you delivered and the outcome.
2. Testimonials: Collect genuine customer reviews with names or business names and permission to publish.
3. Business identity: Keep the business name, description, email, WhatsApp and social links consistent everywhere. Your website says Pixlo, Facebook says Pixlo Studio, and Instagram uses Pixlo BD.
4. SEO content: Your website needs dedicated, indexable service pages instead of relying primarily on one long homepage.
5. Contact information: Make your business contact details and service coverage easy to find.
6. Trust: Explain who operates Pixlo, how projects are handled, what clients receive, and how revisions work.

B. Create service-specific landing pages (done: /services/<name>/ with prices, work examples, FAQs and WhatsApp; still to add: a "who it's for" line per service)
Instead of depending on one homepage, create pages targeting actual customer searches.

For example:
Page	Target keyword
Facebook Page Setup	Facebook page setup service Bangladesh
Social Media Post Design	Social media post design Bangladesh
Social Media Management	Social media management for small business
Meta Ads Management	Facebook ads management Bangladesh
Website Development	Affordable website development Bangladesh
Reels Editing	Reels editing service Bangladesh

Each page should contain:
- A clear service description.
- Pricing or starting price.
- Who needs the service.
- Examples of your work.
- FAQs.
- A WhatsApp contact link.
Don't create empty pages just to target keywords. Each should provide useful information.
