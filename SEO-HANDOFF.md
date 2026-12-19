# SEO handoff: structured data and on-page fixes

Written 2026-12-19 from an SEO/AEO review of the built site. Read `AGENTS.md` first; its rules win if anything here conflicts.
This plan covers **structured data** and **on-page** fixes only. Content gaps (pricing, permanent lighting, a combined FAQ) are on hold until Jeremy decides; see "Content gaps to discuss" in `AGENTS.md`.

## How to work
- Commit straight to `main` (one commit per section below is fine). Pull first.
- Keep every live URL. Don't change permalinks.
- Use only facts already on the live site or in this repo. Don't invent reviews, prices, hours or addresses.
- Per-location contact details stay in each page's front matter or JSON-LD, not in a shared data file (AGENTS.md).
- After each section: `npm run build`, then check the JSON-LD on every changed page with the Schema.org validator (https://validator.schema.org/) and Google's Rich Results Test (paste the built HTML if the site isn't live yet).
- Tick the boxes in this file as you go, and delete the file when everything is done (move anything unfinished into AGENTS.md).

## Status
- [x] 404 page (`src/404.njk`, built 2026-12-19). `noindex: true` in front matter makes `base.njk` output `noindex, follow` and drop the canonical and `og:url` tags.

---

## A. Structured data

### A1. Remove the fake rating (do this first)
- [x] `src/index.njk`: delete the `aggregateRating` block (5.0 from 100 ratings) from the `LocalBusiness` node.
- Why: the rating appears nowhere on the page, and Google doesn't allow a business to mark up its own reviews for stars. It's the change most likely to avoid a manual penalty.
- Don't add `Review` or `AggregateRating` anywhere else unless Jeremy asks for it.

### A2. One organization, one node per location
Today every page reuses `@id: https://texaslightcrew.com/#business` but gives it a different phone and email, so search engines see one business with conflicting details.

Target model:
- **Homepage** defines the company once:
  `@type: Organization`, `@id: https://texaslightcrew.com/#organization`, name, url, logo, sameAs (Facebook, Instagram), description. Keep the `WebSite` node; point its `publisher` at `#organization`.
- **Each area page** defines its own location:
  `@type: LocalBusiness` (or `HomeAndConstructionBusiness`, a LocalBusiness subtype), `@id: <page URL>#location`, `parentOrganization: {"@id": "https://texaslightcrew.com/#organization"}`, plus that page's own `telephone`, `email`, `address`, `areaServed`, `url` (the area page), `image`, and `hasMap` with the Google profile link.
  The page's `Service` node points `provider` at that `#location`.
- **Pages that aren't about one area** (About, Contact, Services, Projects, Options, Commercial) reference `#organization` instead of embedding a copy of the business. The Contact page keeps its `contactPoint` list, but on the `Organization` node.

| Page | Phone | Email | Google profile (`hasMap`) |
|---|---|---|---|
| Bryan/College Station | +19794364278 | bcssales@ | https://maps.google.com/maps?cid=8322766863929716250 |
| Waco | +19794364278 | wacosales@ | same cid as BCS (shared profile) |
| Temple | +12542185690 | templesales@ | https://maps.google.com/maps?cid=4987667087936830806 |
| Leander | +15122409890 | leandersales@ | https://maps.google.com/maps?cid=11857068249179463307 |
| Georgetown/Round Rock/Pflugerville | +15122409890 | austinsales@ | same cid as Leander (shared profile) |

Check each value against the page's visible contact section before committing. The schema must match what the page shows.

- [x] Homepage: `Organization` node; remove `LocalBusiness`, `telephone`/`email`/`openingHoursSpecification` from it (they move to locations).
- [x] Five area pages: `#location` node as above.
- [x] About, Contact, Services, Projects, Options, Commercial: reference `#organization`; remove embedded `#business` copies.
- [x] `areaServed` lists agree with each page's visible text. The homepage currently leaves out Temple, Belton and Salado; the commercial page names Conroe, The Woodlands, Magnolia, Montgomery and Cypress, which appear nowhere else. Make each page's list match what that page says.
- **Answered (2026-12-19):** Jeremy says some profiles are service-area only but not which. Only the Bryan/College Station node keeps the street address; the other four have `areaServed` only. Confirm which profiles show an address (open question in AGENTS.md). Original question: every location currently shows the College Station street address. Is that the address on each Google profile, or are some profiles service-area only? If a profile shows no address, that location's node should have `areaServed` but no street address.

### A3. Opening hours
- [x] (Jeremy unsure, so hours are removed from the structured data; question added to AGENTS.md) Ask Jeremy whether Mon–Sat 8:00–18:00 is right for every location and matches the Google profiles. If yes, put it on the location nodes and show the hours on the contact page. If unsure, remove `openingHoursSpecification` rather than guess.

### A4. FAQ sections for Temple and Waco
- [x] Add a "Common questions" section and matching `FAQPage` JSON-LD to `professional-christmas-light-installation-in-temple-tx.njk` and `...-waco-tx.njk`, styled like the BCS page (`.faq`).
- Use only facts already on the site: areas served (from the page), whether they light businesses/HOAs (yes, link to the commercial page), when to book (installs start mid-October; discounts before October 15).
- The visible questions and answers must match the JSON-LD word for word.
- Jeremy reviews the wording before commit.

---

## B. On-page

### B1. Social share images
- [x] Create `src/images/social/default-1200x630.jpg` (JPG, not WebP, for widest support) from a strong homepage photo. Optionally one per area page from that page's own photos.
- [x] `base.njk`: add `og:image`, `og:image:width`, `og:image:height`, `og:image:alt` and `twitter:image`, using front matter `ogImage` / `ogImageAlt` with the default as fallback. URLs must be absolute (`{{ site.url }}...`).
- [x] Skip these tags on `noindex` pages if that's simpler.

### B2. Meta descriptions (keep under ~155 characters)
Done (2026-12-19): the six drafts below, plus About and Projects, are applied; Jeremy approved.

| Page | Now | Proposed |
|---|---|---|
| Home | 166 chars | Professional Christmas light installation by local firefighters and first responders across Central Texas. You own your lights, no contracts. Free quotes. (154) |
| Commercial | 176 | Commercial and HOA Christmas lighting for businesses, HOAs and cities from Austin and Bryan/College Station to The Woodlands. Designed, installed and removed. (158) |
| BCS | 172 | Christmas light installation in Bryan, College Station and the Brazos Valley. Local firefighters hang, maintain and take down your lights. Get a free quote. (156) |
| Temple | 172 | Christmas light installation in Temple, Belton and Salado. Local firefighters design, hang, maintain and take down your lights. Get a free quote. (145) |
| Georgetown | 170 | Christmas light installation for homes and businesses in Georgetown, Round Rock and Pflugerville. Local firefighters hang and take down your lights. (148) |
| Contact | generic, says "can not" | Call, text or email Texas Light Crew for Christmas light installation in Bryan/College Station, Waco, Temple and the Austin area. Get a free quote. (147) |

- [x] Also give About and Projects descriptions that name what's on the page (first-responder crew / photo gallery by city).

### B3. Titles
"TLC" also means a TV network, and the Georgetown title has no brand. These titles came from the live site and the pages already rank, so keep the main keywords and change only the brand part.

| Page | Now | Proposed |
|---|---|---|
| BCS | Christmas Light Installation Bryan-College Station \| TLC | Christmas Lights Bryan-College Station \| Texas Light Crew (57) |
| Leander | Christmas Light Installation Leander & Cedar Park \| TLC | Christmas Lights Leander & Cedar Park \| Texas Light Crew (56) |
| Temple | Christmas Light Installation Temple & Belton TX \| TLC | Christmas Lights Temple & Belton TX \| Texas Light Crew (54) |
| Georgetown | Christmas Lights Georgetown, Round Rock & Pflugerville | Christmas Lights Georgetown & Round Rock \| Texas Light Crew (59) |

- [x] Jeremy approved (2026-12-19). Georgetown drops "Pflugerville" from the title to fit; it stays in the H1 and description.

### B4. Link the Christmas light options page
- [x] Add `/christmas-light-options/` to the footer "Pages" list and the header (under Services if there's a dropdown, or as its own item). Today only the area pages and Services link to it.
- [x] Add a link from the homepage "Our Process & Services" section.

### B5. Homepage images
- [ ] The homepage loads ~4.5 MB of full-size JPGs (`home1.jpg` 468 KB, `home4.jpg` 416 KB, etc.). Convert each to 900px WebP (1200px for the hero) like the other pages, with `width`/`height` set, and update `src/index.njk`.
- [ ] Rename camera-style files to descriptive names as you convert them (e.g. `storage-emulated-0-DCIM-Camera-1129201808b-HDR-1.jpg`, `IMG_2174.jpg`).
- [ ] `src/images/IMG-1015.jp` is a stray file with a broken extension. Ask Jeremy before removing it.
- [ ] Check that the homepage LCP image is preloaded (`preloadImage`) at its new path.

---

## Not in this plan, still open
- Old live URLs with no page on the new site: `/professional-christmas-light-installation-in-college-station-tx/` (indexed; redirect to the BCS page), `/free-quote/` (build or redirect), `/privacy/` and `/terms/`. Add entries to `src/_data/redirects.json` once Jeremy decides. SMS opt-in rules usually require a privacy policy; raise this with him.
- After launch: submit the sitemap to Google Search Console and Bing Webmaster Tools; point each Google Business Profile's website link at its own area page.
