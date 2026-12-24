---
name: seasonal-refresh
description: Use once a year, around August, to update dates, offers, stats and photos before the Christmas light season.
---

# Seasonal refresh

## Ask the owner
- Install start date and booking deadline
- Early-booking discount and its cutoff date (or none this year)
- Years in business, crew size, retention, jobs last year
- Warranty, response time, takedown timing
- Towns added or dropped, and any new services
- New photos from last season
- Whether quote forms, phones or emails changed

## Update
Search `src/` for `October`, `discount`, `warranty`, `48`, `mid-`, and any year, then apply answers. Update `stats.json`, FAQ text and its JSON-LD, `llms.njk`, and the dates on Privacy and Terms only if their text changed.

## Finish
Run `npm run check`. Ask the owner to send a test quote from each market after publishing and confirm it arrives in Jobber with the right source. Also remind them to update Google Business Profile hours and photos.
