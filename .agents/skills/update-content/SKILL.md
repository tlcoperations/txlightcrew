---
name: update-content
description: Use to change text, stats, contact details, FAQs or photos on the Texas Light Crew website.
---

# Update website content

Read `AGENTS.md` first. Ask for any fact you were not given.

## Find every copy
Search all of `src/` for the old value. A fact often appears in visible text, front matter, JSON-LD and `src/llms.njk`.

| Change | Where |
|---|---|
| Stats | `src/_data/stats.json` |
| Phone or email | the page's `contact:` front matter and JSON-LD; `_includes/footer.njk` for the footer; `llms.njk` |
| Quote form or market | `src/_data/leads.json` |
| Benefits, residential steps | `_includes/values.njk`, `_includes/process-residential.njk` |
| FAQ | the page's visible text **and** its `FAQPage` JSON-LD, word for word |

## Photos
1. Ask for the city and what was lit. Only use photos the company has the right to publish, with no readable house numbers, license plates or faces of people who have not agreed.
2. iPhone HEIC files: `sips -s format jpeg in.heic --out in.jpg` (Mac).
3. Resize and convert, which also removes location data:
   ```bash
   npm install --no-save sharp
   node -e "require('sharp')('in.jpg').rotate().resize({width:1200,withoutEnlargement:true}).webp({quality:80}).toFile('out.webp')"
   ```
4. Save under `src/images/<page>/` with a descriptive lowercase name. Add real `width` and `height`, alt text that describes the picture, and `loading="lazy"` below the fold.

## Finish
Run `npm run check`, preview at phone and desktop widths, summarize what changed, and wait for the owner's OK before committing.
