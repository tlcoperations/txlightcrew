# Your website: owner's guide

Your site is a folder of files that an AI agent can edit for you. You describe what you want, look at a preview, and say yes or no.

**Publishing is not set up yet.** Until it is, changes stay on your computer and on GitHub, and texaslightcrew.com is still the old WordPress site.

## One-time setup
1. Get access to the GitHub repository `tlcoperations/txlightcrew`.
2. Install [Node.js](https://nodejs.org) (the LTS version) and [Git](https://git-scm.com).
3. Use an agent that can open a folder and run commands:
   - **Claude Desktop app:** use the **Code** tab and choose the website folder. The regular chat tab is fine for drafting words, but use Code to change the site.
   - **Claude Code** in a terminal, or another coding agent such as Codex or Cursor.
4. First prompt: "Clone my website from GitHub, install it, start a preview, and tell me how it's organized."

## Making a change
1. "Get the latest version of the site."
2. Describe the change.
3. "Show me the preview." Check it, including on a narrow window like a phone.
4. "Run the checks, then save and publish."

To undo: "Undo the last published change to the website."

## Prompts to copy
- "We're now booking installs starting October 20. Update the site everywhere."
- "Add these photos from a Waco job to the Projects page and the Waco page."
- "Add a page for Killeen. Ask me what you need first."
- "Run the monthly SEO check."
- "Run the yearly seasonal refresh."
- "Why did quote requests drop this month?"

## Yearly calendar
| When | What |
|---|---|
| Monthly | SEO check |
| August | Seasonal refresh; test each quote button |
| October to December | Add new job photos; ask happy customers for Google reviews |
| January | Review the season; note what customers asked that the site didn't answer |
| All year | Keep domain, hosting and software renewals paid |

## Accounts you should own
Keep passwords in a password manager, never in the website folder or a chat.
- Domain name and DNS
- GitHub
- Web hosting
- Google Analytics, Tag Manager and Ads
- Meta (Facebook and Instagram) business account and Pixel
- Google Search Console and Bing Webmaster Tools
- Google Business Profiles
- Jobber
- Zapier (sends leads from Jobber to Meta)
- Facebook, Instagram and the sales mailboxes

## Don't
- Don't let an agent make up prices, reviews or guarantees.
- Don't publish without looking at the preview.
- Don't cancel WordPress hosting until the new site is live, every quote form is tested, and you have copies of your original photos.
- Don't paste customer details into the website folder.

## Before the new site goes live
- Choose hosting and connect it to GitHub.
- Point the domain at it (leave email records alone).
- Send one test quote per market and check it in Jobber.
- Confirm visits and quote clicks show up in Analytics, Ads and Meta.
- Submit the sitemap in Search Console.
- Answer the open questions at the end of `AGENTS.md`.
