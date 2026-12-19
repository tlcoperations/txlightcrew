# Texas Light Crew website

Shared notes for people and AI agents. Update this file when commands, structure or deployment change.

## Overview
- Static site for Texas Light Crew (Christmas and holiday light installation in Central Texas).
- Main goal: lead generation through quote requests.

## Tech stack
- Eleventy 3 (`@11ty/eleventy`), Node 18 or later
- Nunjucks templates, plain CSS, vanilla JavaScript
- Quote requests link to Jobber client hubs (`src/_includes/quote-modal.njk`)
- Hosting planned on Render.com (not connected yet)

## Locations
- Local folder (Jeremy's Mac): `/Users/jeremytarpley/Documents/Github/txlightcrew`
- GitHub: https://github.com/tlcoperations/txlightcrew
- Render URL: https://txlightcrew.onrender.com/ (not connected to this repo yet)
- `package.json` still uses the name `txlightcrew-11ty`. A separate local folder with that name also exists; it is not the one described here.

## Commands
```bash
npm install      # install dependencies
npm start        # dev server at http://localhost:8080
npm run build    # production build to _site/
```
No test or lint scripts are defined.

## Structure
- `src/index.njk`: homepage
- `src/commercial-christmas-lighting.njk`: commercial and HOA page (`/commercial-christmas-lighting/`, same URL as the old site); photos in `src/images/commercial/`
- `src/professional-christmas-light-installation-in-georgetown-round-rock-pflugerville-tx.njk`: Georgetown / Round Rock / Pflugerville area page (live URL kept). Reuses photos from `src/images/commercial/`; page-only photos in `src/images/georgetown/`. Area-page CSS is under "AREA PAGES" at the end of `main.css` (`.area-info`, `.faq`, `.nearby-areas`), reusable for other city pages.
- `src/christmas-light-options.njk`: Christmas light options page (`/christmas-light-options/`, live URL kept). Illustrations are SVG files in `src/images/options/`, rebuilt from the live page's inline SVGs. Page CSS is under "LIGHT OPTIONS PAGE" at the end of `main.css` (`.options-grid`, `.option-card`).
- `src/projects.njk`: Projects gallery (`/projects/`, live URL kept). All 16 photos from the live page's two paginated pages are on one page, converted to 900px WebP in `src/images/projects/`. Page CSS is under "PROJECTS PAGE" at the end of `main.css` (`.projects__intro`, `.showcase--projects` = 4 columns from 900px). The contact section lists the three area phone numbers, as the live page does; no email (the live page shows none).
- `src/services.njk`: Services page (`/services/`, live URL kept). One section per live service (front roofline, full roof outline, lighted wreaths, driveways/paths, wedding/backyard/event), each a photo row with the lightbox, then "Areas We Serve" links and a contact section with both live emails (bcssales residential, austinsales + (512) 240-9890 commercial). Reuses photos from `src/images/projects/`; page-only photos are 900px WebP in `src/images/services/`. Page CSS is under "SERVICES PAGE" at the end of `main.css` (`.service-block`, `.showcase--five`, `.areas-list`). The live hero has no photo; the new one uses the stone-home photo like other pages.
- `src/about-us.njk`: About Us page (`/about-us/`, live URL kept). Photos in `src/images/about/`; the gallery reuses three photos from `src/images/projects/`. Page CSS is under "ABOUT PAGE" at the end of `main.css` (`.about-history`, `.values-grid`, `.team-grid`, `.team-card`). Email is bcssales, as on the live page.
- `src/contact-us.njk`: Contact page (`/contact-us/`, live URL kept). Hero image `src/images/contact/contact-1200.webp` (from the old site's `contact.jpg`). Lists both live emails (bcssales for residential, austinsales for Austin commercial), phone, address and the SMS consent text. Quote buttons open the Jobber pop-up (`data-quote-trigger`); the page has no per-location links of its own. Page CSS is under "CONTACT PAGE" at the end of `main.css`.
- No links to `/terms/` or `/privacy/` anywhere on the new site (Jeremy's decision, 2026-12-19); the contact page's SMS consent text drops the live "See our SMS Terms and Privacy Policy" sentence.
- `src/_layouts/base.njk`: base layout, includes inlined critical CSS
- `src/_includes/`: header, footer, quote modal
- `src/css/main.css`: full stylesheet
- `src/css/fonts/`: self-hosted Figtree and PT Sans
- `src/js/main.js`: site JavaScript
- `src/images/`: images
- `.eleventy.js`: Eleventy config
- `_site/`: build output. Do not edit.

## Deployment
- As of 2026-12-13, this repo (tlcoperations/txlightcrew) is not connected to Render or the production site. Pushing does not deploy anything.
- Intended Render settings once connected: build command `npm install; npm run build`, publish directory `_site` (from README.md).

## Conventions
- Keep the live WordPress site's URLs for every page (e.g. `/about-us/`, `/contact-us/`, `/services/`, `/projects/`, `/terms/`, `/free-quote/`, `/professional-christmas-light-installation-in-<area>-tx/`). Set `permalink:` in front matter to match. Redirect only when a change is deliberate.
- `/austin-leander/` has been split to match the live site: header and footer now link to the Georgetown/Round Rock/Pflugerville page and to `/professional-christmas-light-installation-in-leander-tx/` (Leander page not built yet).
- Mobile-first. Desktop navigation styles start at 900px.
- Meet WCAG 2.1 AA: semantic HTML, visible focus states, alt text, accessible nav and modal.
- No external CDN resources.
- Keep CSS and JS from blocking rendering; lazy-load below-fold images.
- Some styles are duplicated in the critical CSS in `base.njk`. Check both places when changing above-the-fold styles.
- The quote modal is sized to open without a scrollbar from 1920x1080 down to 360x640 (two-column options from 700px wide; the intro sentence hides below 700px tall). Re-check those sizes if you add an area to `quote-modal.njk`.
- Render's filesystem is case-sensitive: match filename case exactly.

## Known gaps (as of 2026-11-29)
- `src/` has the homepage, the commercial page, the five area pages and the Projects, About Us, Contact, Services and Christmas light options pages. `/services/` now has a source file (`src/services.njk`).
- `package-lock.json` is listed in `.gitignore`.

- Contact details follow the live site: phone 979-436-4278 (Austin-area pages may use (512) 240-9890; see below) and 12850 Old Wellborn Rd, College Station, TX 77845 on every page; email addresses vary by page, so copy them from the matching live page.
- Exception: the Georgetown/Round Rock/Pflugerville page uses the Austin number (512) 240-9890 in its contact section and JSON-LD, matching the live page (decided 2026-12-19). The footer still shows 979-436-4278.
- The live site's `/projects/page/2/` has no equivalent here (all photos are on `/projects/`); add a redirect once hosting is set up.
- The commercial page's stats differ from the homepage; confirm which are current.

## Photo lightbox
- Work-photo galleries open a larger view in a lightbox. Add `data-lightbox="<group>"` to a gallery container; `src/js/main.js` ("PHOTO LIGHTBOX") wraps each `<img>` inside it in a button and builds one shared `<dialog>`. Containers with the same group name on a page are browsed together.
- The viewer shows the image's own file at up to its natural size (max 1200px wide). To show a bigger file than the thumbnail, add `data-full="/images/..."` to the `<img>`.
- Caption: the figure's `<figcaption>` if there is one, otherwise the alt text (hidden from screen readers when it repeats the alt).
- Keyboard: arrows, Home/End, Esc; swipe on touch; clicking outside the photo closes; focus returns to the photo that opened it. CSS is under "PHOTO LIGHTBOX" at the end of `main.css`.
- Used on: homepage Portfolio (`work`) and event photos (`events`), commercial page (`commercial`, both showcase rows), the five area pages' Portfolio (`work`), and `/projects/` (`projects`), `/services/` (one group per service). Not used on the "What We Light" service cards or team photos.

## Secrets
Never put passwords, API keys or tokens in this file or the repo.

## Area pages (built 2026-12-19)
All five live area URLs now have source files in `src/` (`professional-christmas-light-installation-in-<area>-tx.njk`): bryan-college-station, georgetown-round-rock-pflugerville, leander, temple, waco. Each follows its live page's sections and text.
- Shared residential photos are in `src/images/residential/`; Temple photos are in `src/images/temple/`.
- Phone and email follow each live page: BCS 979-436-4278 / bcssales; Waco 979-436-4278 / wacosales; Leander (512) 240-9890 / leandersales; Georgetown (512) 240-9890 / austinsales; Temple (254) 218-5690 / templesales. The College Station address appears on every page.
- The quote modal has a Temple / Belton / Salado option (Jobber hub from the live Temple page). The header dropdown and footer list all five areas; header links set `aria-current` on their own page.
- Google profiles: Temple cid 4987667087936830806; Austin area (Georgetown, Leander) cid 11857068249179463307; Waco and BCS share one profile, cid 8322766863929716250 (confirmed by Jeremy).
- `src/images/residential/novosad-brighter-scaled.jpg` is unused (pages use `novosad-brighter-1200.webp`); Jeremy chose to keep it.
