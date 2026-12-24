# Texas Light Crew website

Instructions for AI agents and people working on this site. Keep this file current when commands, structure or hosting change. The plain-English guide for the owner is `OWNER-GUIDE.md`.

## Overview
- Static site for Texas Light Crew (Christmas and holiday light installation in Central Texas), staffed by local first responders.
- Main goal: leads through Jobber quote requests.
- Production address: https://texaslightcrew.com. Priorities: easy to use for shoppers, SEO and AI-search visibility, accessibility.

## Rules for agents
- The person you are helping may not be a developer. Explain changes in plain English.
- Never invent business facts: prices, discounts, dates, warranty terms, insurance, service towns, reviews, statistics or hours. Ask.
- Show a local preview and get the owner's OK before publishing.
- Run `npm run check` before every commit. Fix all errors.
- Do not change tracking IDs or Jobber form addresses unless the owner asks, then test the quote buttons.
- Do not rename or delete a page without adding a redirect.
- Never put passwords, API keys or tokens in this repo.

## Tech stack
- Eleventy 3, Node 18 or later (`.nvmrc` pins 22), Nunjucks, plain CSS, vanilla JavaScript.
- Hosting is not decided (Cloudflare or GitHub Pages likely). The build must not depend on a host's features.
- Repository: https://github.com/tlcoperations/txlightcrew

## Commands
```bash
npm install      # once, and after dependency changes
npm start        # preview at http://localhost:8080
npm run check    # pre-publish checks (does not touch _site/)
npm run build    # production build to _site/
```

## Skills
Task instructions are in `.agents/skills/` (`.claude/skills` links to it):
- `update-content`: text, stats, contact details, FAQs, photos
- `add-page`: new city or service page
- `seasonal-refresh`: yearly update before the selling season
- `seo-check`: monthly search and AI-search review

## Quotes and tracking
- `src/_data/leads.json` holds each market's Jobber form and the Google Tag Manager, Google Ads and Meta Pixel IDs.
- A page with `market: <key>` in front matter sends every quote button straight to that form. Other pages open the pop-up. `quoteChoices:` limits the pop-up (commercial page).
- `src/js/leads.js` tags the form address with the visitor's source (Google ad, Meta ad or website), records `quote_click` and the Google Ads conversion, and sends Meta `QuoteClick`. The Meta "Lead" event is sent by Zapier when Jobber receives a request; that is configured outside this repo.
- Tracking scripts load only on texaslightcrew.com, so local and test copies record nothing.
- GA4 and phone-number click tracking are configured inside Tag Manager. Its phone trigger matches link text containing "4278", so only the College Station number is counted.
- Tag Manager also has click triggers for `.get_quote` CSS classes. `leads.js` handles quote clicks before they reach it, as the WordPress script did.

## Structure
- `src/index.njk`: homepage
- `src/commercial-christmas-lighting.njk`: commercial and HOA page (`/commercial-christmas-lighting/`, same URL as the old site); photos in `src/images/commercial/`
- `src/professional-christmas-light-installation-in-georgetown-round-rock-pflugerville-tx.njk`: Georgetown / Round Rock / Pflugerville area page (live URL kept). Reuses photos from `src/images/commercial/`; page-only photos in `src/images/georgetown/`. Area-page CSS is under "AREA PAGES" at the end of `main.css` (`.area-info`, `.faq`, `.nearby-areas`), reusable for other city pages.
- `src/christmas-light-options.njk`: Christmas light options page (`/christmas-light-options/`, live URL kept). Illustrations are SVG files in `src/images/options/`, rebuilt from the live page's inline SVGs. Page CSS is under "LIGHT OPTIONS PAGE" at the end of `main.css` (`.options-grid`, `.option-card`).
- `src/projects.njk`: Projects gallery (`/projects/`, live URL kept). All 16 photos from the live page's two paginated pages are on one page, converted to 900px WebP in `src/images/projects/`. Page CSS is under "PROJECTS PAGE" at the end of `main.css` (`.projects__intro`, `.showcase--projects` = 4 columns from 900px). The contact section lists the three area phone numbers, as the live page does; no email (the live page shows none).
- `src/services.njk`: Services page (`/services/`, live URL kept). One section per live service (front roofline, full roof outline, lighted wreaths, driveways/paths, wedding/backyard/event), each a photo row with the lightbox, then "Areas We Serve" links and a contact section with both live emails (bcssales residential, austinsales + (512) 240-9890 commercial). Reuses photos from `src/images/projects/`; page-only photos are 900px WebP in `src/images/services/`. Page CSS is under "SERVICES PAGE" at the end of `main.css` (`.service-block`, `.showcase--five`, `.areas-list`). The live hero has no photo; the new one uses the stone-home photo like other pages.
- `src/about-us.njk`: About Us page (`/about-us/`, live URL kept). Photos in `src/images/about/`; the gallery reuses three photos from `src/images/projects/`. Page CSS is under "ABOUT PAGE" at the end of `main.css` (`.about-history`, `.values-grid`, `.team-grid`, `.team-card`). Email is bcssales, as on the live page.
- `src/contact-us.njk`: Contact page (`/contact-us/`, live URL kept). Hero image `src/images/contact/contact-1200.webp` (from the old site's `contact.jpg`). Lists both live emails (bcssales for residential, austinsales for Austin commercial), phone, address and the SMS consent text. Quote buttons open the Jobber pop-up (`data-quote-trigger`); the page has no per-location links of its own. Page CSS is under "CONTACT PAGE" at the end of `main.css`.
- `src/privacy.njk` and `src/terms.njk`: Privacy Policy (`/privacy/`) and SMS/website Terms & Conditions (`/terms/`), live URLs kept, text copied verbatim from the live pages (both "Last updated: September 23, 2026"). No hero; the article uses `.legal` classes ("LEGAL PAGES" at the end of `main.css`). The footer's bottom bar (`.footer-legal` in `footer.njk`) links to both on every page. The contact page's SMS consent text still omits the live "See our SMS Terms and Privacy Policy" sentence; add the links there if wanted.
- Homepage hero video: `src/video/hero.mp4` (1280px wide, no audio, about 1.3 MB, re-encoded from the live site's `Christmas-light-installation-h264.mp4`, which stays in `src/video/` but is not copied to the build). The `<video id="hero-video">` sits under the hero image in `index.njk`; `main.js` ("HERO VIDEO") starts it after page load, skips it for reduced-motion, Save-Data, 3G-or-slower and low-bandwidth (Chromium-only checks) visitors, falls back to the photo if it can't play through within 4 seconds or stalls twice in the first 10 seconds, and shows a pause/play button (WCAG 2.2.2). The hero image stays as the LCP image and fallback.
- `src/_layouts/base.njk`: base layout, includes inlined critical CSS. Social share image tags (`og:image`, `twitter:image`) default to `src/images/social/default-1200x630.jpg`; a page can set front matter `ogImage` (root-relative path), `ogImageAlt`, `ogImageWidth`, `ogImageHeight` to override. Skipped on `noindex` pages.
- `src/_includes/`: header, footer, quote modal
- `src/css/main.css`: full stylesheet
- `src/css/fonts/`: self-hosted Figtree and PT Sans
- `src/js/main.js`: site JavaScript
- `src/images/`: images
- `.eleventy.js`: Eleventy config
- `_site/`: build output. Do not edit.
- `src/_includes/contact-section.njk`: shared "Get in Touch" contact section used on 10 pages (not the homepage or `/contact-us/`, which have their own layouts). Each page sets its own email, phone, labels and wording under `contact:` in its front matter, so locations can differ; the College Station address is added by the partial. Usage notes are in the comment at the top of the partial. Write plain text in front matter (`&`, not `&amp;`).
- `src/_includes/values.njk`: "Benefits & Values" section, shared by the commercial page and the five area pages. Edit the text once there.
- `src/_includes/process-residential.njk`: residential "How It Works" steps for the five area pages. Front matter `bookingNote: true` shows the "Installs start mid-October" note (BCS, Georgetown, Leander); `processTitle` overrides the heading (Georgetown says "home or business"). The homepage and commercial page keep their own process steps.
- `src/_includes/stats.njk`: the shared stats grid (`<dl class="stats-grid">`), used on the homepage, commercial page and all area pages. Each page keeps its own `<section class="stats-bar">` wrapper and optional heading. In body text use `{{ stats.years.number }}`, `{{ stats.jobs.number }}` etc. rather than typing numbers.
- `src/_data/leads.json`: Jobber quote forms per market and tracking IDs (see "Quotes and tracking"). The quote pop-up is built from it.
- `src/_includes/tracking.njk`, `src/js/leads.js`: tracking tags and quote routing.
- `scripts/check.mjs`: pre-publish checks (`npm run check`).
- `src/_data/site.json`: site name and production URL (`https://texaslightcrew.com`). Use `{{ site.url }}` for absolute URLs in new templates.

## Sitemap, robots.txt and redirects (generated by Eleventy, host-independent)
- `src/sitemap.njk` builds `/sitemap.xml` from `collections.all` on every build, so added, moved or removed pages update automatically. To leave a page out, add `sitemapExclude: true` to its front matter (pages with `permalink: false` are skipped anyway).
- `<lastmod>` comes from each page's last git commit (`addGlobalData("date", "git Last Modified")` in `.eleventy.js`). The build must have full git history: on GitHub Actions use `actions/checkout` with `fetch-depth: 0`; with a shallow clone every page gets the same date. Check Cloudflare Pages' clone depth if building there.
- `src/404.njk` builds `/404.html` (front matter `noindex: true`; keep its links root-relative).
- `src/robots.njk` builds `/robots.txt`, which allows everything and points to the sitemap.
- `src/llms.njk` builds `/llms.txt` (summary and page links for AI tools). It is hand-written, so update it when pages are added, removed or renamed, or when phone numbers or service areas change.
- `src/redirects.njk` + `src/_data/redirects.json`: each `{ "from", "to" }` entry builds an HTML page at the old URL with an instant meta refresh, a canonical link to the new URL and `noindex`. Works on any static host. When you move a page, change its `permalink` and add an entry here. `src/_redirects` adds real 301s for Cloudflare Pages (same entries, copied to `_site/`). When you add a redirect, add it to both files; the build must not rely on `_redirects` alone.
- `src/_headers` is copied to `_site/` for Cloudflare Pages (security headers and cache times: CSS/JS 1 hour, images 1 week, fonts 1 year). Other hosts ignore it.
- `src/.nojekyll` is copied to `_site/` so GitHub Pages serves the build without Jekyll processing; other hosts ignore it.
- These three templates set `eleventyExcludeFromCollections: true`, so they never appear in the sitemap.

## Conventions
- Keep the live WordPress site's URLs for every page (e.g. `/about-us/`, `/contact-us/`, `/services/`, `/projects/`, `/terms/`, `/free-quote/`, `/professional-christmas-light-installation-in-<area>-tx/`). Set `permalink:` in front matter to match. Redirect only when a change is deliberate.
- Mobile-first. Desktop navigation styles start at 900px.
- Meet WCAG 2.1 AA: semantic HTML, visible focus states, alt text, accessible nav and modal.
- No external CDN resources for design or function. The only outside scripts are the tracking tags in `tracking.njk`.
- Keep CSS and JS from blocking rendering; lazy-load below-fold images.
- Some styles are duplicated in the critical CSS in `base.njk`. Check both places when changing above-the-fold styles.
- The quote modal is sized to open without a scrollbar from 1920x1080 down to 360x640 (two-column options from 700px wide; the intro sentence hides below 700px tall). Re-check those sizes if you add a market to `leads.json`.
- Hosting filesystems are case-sensitive: match filename case exactly.

## Structured data model
- The homepage defines the company once: `Organization` with `@id` `https://texaslightcrew.com/#organization` (plus `WebSite` and `Service`). Never add `Review` or `AggregateRating` markup unless the owner asks and real, visible reviews back it.
- Each of the five area pages defines its own `LocalBusiness` node, `@id` `<page URL>#location`, with `parentOrganization` pointing at `#organization`, that page's own phone, email, `areaServed`, `image` and `hasMap` (Google profile). Its `Service` node's `provider` points at that `#location`. Per-location contact details stay in each page's JSON-LD and front matter, not in a shared data file.
- Pages that aren't about one area (About, Contact, Services, Projects, Options, Commercial) just reference `#organization`. The Contact page also defines a small `Organization` node holding the `contactPoint` list.
- Keep each page's `areaServed` in step with the cities its visible text names. FAQ sections (BCS, Georgetown, Leander, Temple, Waco) must match their `FAQPage` JSON-LD word for word.
- Homepage images are WebP in `src/images/home/` (shared with the area and commercial pages). Keep existing `width`/`height` attributes; the CSS crops to them.

## Photo lightbox
- Work-photo galleries open a larger view in a lightbox. Add `data-lightbox="<group>"` to a gallery container; `src/js/main.js` ("PHOTO LIGHTBOX") wraps each `<img>` inside it in a button and builds one shared `<dialog>`. Containers with the same group name on a page are browsed together.
- The viewer shows the image's own file at up to its natural size (max 1200px wide). To show a bigger file than the thumbnail, add `data-full="/images/..."` to the `<img>`.
- Caption: the figure's `<figcaption>` if there is one, otherwise the alt text (hidden from screen readers when it repeats the alt).
- Keyboard: arrows, Home/End, Esc; swipe on touch; clicking outside the photo closes; focus returns to the photo that opened it. CSS is under "PHOTO LIGHTBOX" at the end of `main.css`.
- Used on: homepage Portfolio (`work`) and event photos (`events`), commercial page (`commercial`, both showcase rows), the five area pages' Portfolio (`work`), and `/projects/` (`projects`), `/services/` (one group per service). Not used on the "What We Light" service cards or team photos.

## Publishing
- This repo is not connected to a host yet, so pushing does not publish anything. Update this section when it is.
- Host settings: build command `npm install && npm run build`, publish directory `_site`, full git history (see Sitemap section).
- `wrangler.jsonc` can deploy `_site` as a Cloudflare Worker (`npx wrangler deploy` after a build). Its name, `txlightcrew-11ty`, was used for a test copy.
- `_site/` is committed to the repo. Do not edit it by hand.
- Git: pull before starting, commit to `main`, and write a short message saying what changed. Commit under your own name.
- After launch: submit `https://texaslightcrew.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools, test one quote per market, and point each Google Business Profile at its area page.

## Contact details
- Phone 979-436-4278 (College Station), (512) 240-9890 (Austin area), (254) 218-5690 (Temple). Address: 12850 Old Wellborn Rd, College Station, TX 77845.
- Email and phone differ by page. Each page sets its own under `contact:` in front matter and in its structured data. Do not move them into one shared file.
- Stats are in `src/_data/stats.json` only.
- Do not label commercial lighting "Austin Commercial Lighting" on pages; it is not only for Austin. (`Austin Commercial` is an internal market key.)

## Open questions for the owner
Do not build or publish these until the owner answers.
- Pricing: publish a range, a "starting at" price, or what drives the price?
- Permanent lighting: is it sold? If so it needs its own page.
- One combined FAQ page or section?
- Opening hours for each location (none are published).
- Which Google Business Profiles are service-area only (affects which pages show a street address in structured data).
- Customer retention: the site says 96%; the WordPress site said 90%. Which is right?
- Photo captions with city and light type on the Projects page.
- Desktop navigation between 900px and 1179px has not been checked in a browser.
