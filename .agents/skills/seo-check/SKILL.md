---
name: seo-check
description: Use for the monthly review of search rankings, AI-search answers, site health and leads for texaslightcrew.com.
---

# Monthly SEO and AI-search check

Report findings first. Change the site only after the owner agrees.

## Gather
Use connectors if available, otherwise ask the owner for exports or screenshots. Never guess numbers.
- Search Console: last 28 days against the previous 28 days and the same period last year (the business is seasonal). Queries, pages, indexing problems.
- Analytics: visits and quote clicks by source.
- Jobber: quote requests by market and source.
- Google Business Profiles: views, calls, new reviews.

## Check the site
- `npm run check`
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` load on the live site.
- PageSpeed Insights on the homepage and one area page.
- Structured data in Google's Rich Results Test.

## Check AI and search answers
Search the web, or ask the owner to ask ChatGPT, Gemini, Claude and Perplexity, the same questions each month:
1. Who installs Christmas lights in College Station? (repeat for Waco, Temple, Leander, Georgetown)
2. How much does Christmas light installation cost in Central Texas?
3. Is Texas Light Crew any good?
4. Who does commercial or HOA holiday lighting near Austin?
Record whether the company appears, whether facts are right, and who else is named.

## Report
Append a dated entry to `docs/seo-log.md`: what changed, the three most useful actions, and questions for the owner. No guarantees about rankings.
