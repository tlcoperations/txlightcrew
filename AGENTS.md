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
- Mobile-first. Desktop navigation styles start at 900px.
- Meet WCAG 2.1 AA: semantic HTML, visible focus states, alt text, accessible nav and modal.
- No external CDN resources.
- Keep CSS and JS from blocking rendering; lazy-load below-fold images.
- Some styles are duplicated in the critical CSS in `base.njk`. Check both places when changing above-the-fold styles.
- Render's filesystem is case-sensitive: match filename case exactly.

## Known gaps (as of 2026-11-29)
- `src/` has only the homepage and the commercial page. The header, footer and modal link to pages such as `/services/`, `/bcs/` and `/contact/` that have no source file here.
- `package-lock.json` is listed in `.gitignore`.

- Contact details follow the live site: phone 979-436-4278 and 12850 Old Wellborn Rd, College Station, TX 77845 on every page; email addresses vary by page, so copy them from the matching live page.
- The commercial page's stats differ from the homepage; confirm which are current.

## Secrets
Never put passwords, API keys or tokens in this file or the repo.
