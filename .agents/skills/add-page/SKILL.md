---
name: add-page
description: Use to add a new city, service or information page to the Texas Light Crew website.
---

# Add a page

Read `AGENTS.md` first.

## Ask first
The page's purpose, towns covered, phone, email, which Jobber form it uses, and real photos of work there. A city page with copied text and no local detail can hurt search ranking, so ask for something specific to that place.

## Build
1. Copy the closest existing page in `src/` (an area page for a city).
2. Set front matter: `layout`, `permalink` (match the pattern, e.g. `/professional-christmas-light-installation-in-<area>-tx/`), a title of 65 characters or fewer, a description of 70 to 170, `canonical`, `preloadImage`, `contact:`, and `market:` (a key in `leads.json`).
3. One `h1`, headings in order, answer the visitor's main question near the top.
4. JSON-LD: follow "Structured data model" in `AGENTS.md`. Add FAQ markup only for FAQs shown on the page.
5. Link it from `_includes/header.njk` and `footer.njk`, related pages, and `src/llms.njk`. The sitemap updates itself.
6. New market: add it to `leads.json` with the Jobber form address, then check the pop-up at 360x640.
7. Add the page to the Structure list in `AGENTS.md`.

## Finish
Run `npm run check`, preview at 390px and 1280px, click the quote button, and get the owner's OK.
