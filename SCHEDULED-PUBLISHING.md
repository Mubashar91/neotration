# Scheduled blog publishing

New articles are written in advance and go live on their date. The schedule lives in
[src/data/scheduledArticles.ts](src/data/scheduledArticles.ts); article text is in `src/content/blog/*.txt`.

## How it works

- Every build includes only the articles whose publish date (UTC) has arrived. Upcoming articles are
  left out of the blog list, the sitemap, the RSS feed and the prerendered pages.
- When a live article links to one that is not out yet, the link shows as plain text until the
  linked article goes live. No visitor or crawler ever hits a 404.
- At 00:07 UTC every day, the GitHub Actions workflow
  [.github/workflows/publish-scheduled.yml](.github/workflows/publish-scheduled.yml) checks whether
  an article is due. If one is, it:
  1. triggers a Vercel production build,
  2. waits until the article is live,
  3. notifies IndexNow (Bing, Yandex and other engines) using the key file in `public/`.
- `npm run check:content` confirms that no upcoming article has leaked into the build.

## Schedule

| Date (UTC) | Article |
|---|---|
| Dec 17, 2026 | Anti-inflammatory diet grocery list |
| Dec 17, 2026 | New Year's resolutions for women over 50 |
| Dec 17, 2026 | Healthy breakfast ideas for women over 40 |
| Dec 17, 2026 | Sleep hygiene tips for older adults |
| Dec 17, 2026 | Chair exercises for seniors |
| Dec 18 | High-protein breakfasts without eggs |
| Dec 19 | Hot flashes: triggers and what helps |
| Dec 20 | Couch to 5K after 40 |
| Dec 21 | Instant Pot chicken bone broth |
| Dec 22 | How much protein do I need? |
| Dec 23 | Blue Zones diet foods |
| Dec 24 | Healthy smoothie recipes for women over 50 |
| Dec 25 | Best walking shoes for women over 60 |
| Dec 26 | Cottage cheese recipes (rewrite of the existing URL; keeps its May 2026 publish date) |
| Dec 27 | What is Orangetheory? |
| Dec 28 | What is Burn Boot Camp? |
| Dec 29 | Superfoods for women over 50 |
| Dec 30 | Collagen-rich foods |
| Dec 31 | Hobbies for women |
| Jan 1, 2027 | Stretching exercises for flexibility after 50 |
| Jan 2 | Meditation for sleep |
| Jan 3 | Healthy ice cream brands |
| Jan 4 | Balance exercises for seniors |
| Jan 5 | Osteoporosis symptoms and warning signs |
| Jan 6 | Mobility exercises after 60 |
| Jan 7 | Homemade breakfast sausage |
| Jan 8 | Low-impact cardio for women over 60 |

## One-time setup (about 3 minutes)

Without this step, the Dec 17 articles still go live with the next push, but later days will not
publish on their own.

1. **Create a Vercel deploy hook.** In Vercel, open the project, then **Settings → Git → Deploy Hooks**.
   Name it `daily-publish`, choose the branch `la`, and click **Create Hook**. Copy the URL.
2. **Save it as a GitHub secret.** In the GitHub repository, open **Settings → Secrets and variables → Actions →
   New repository secret**. Name it `VERCEL_DEPLOY_HOOK_URL`, paste the URL, and save.
3. **Test it (optional).** In GitHub, go to **Actions → Publish scheduled articles → Run workflow**.
   On a day with no article due, the run simply reports that nothing is scheduled.

GitHub runs scheduled workflows only from the repository's default branch, so `la` must be the
default branch (**Settings → General → Default branch**).

## Getting indexed on Google

Google does not use IndexNow, and it retired its sitemap "ping" in 2023. It finds new pages through
the sitemap and internal links, usually within a few days. To speed things up:

1. In [Google Search Console](https://search.google.com/search-console), add the property
   `https://neotration.vercel.app` if you have not already.
2. Under **Sitemaps**, submit `https://neotration.vercel.app/sitemap.xml`. You only need to do this once;
   Google rereads it regularly.
3. Each publish day, paste the new article's URL into the **URL inspection** bar at the top and click
   **Request indexing**. Google limits how many of these you can send per day, so use it for new
   articles only.

[Bing Webmaster Tools](https://www.bing.com/webmasters) can import a site from Search Console in one
click. That gives you reports on the IndexNow submissions the workflow sends.

## Previewing or changing the schedule

- **Preview a future date locally:** `PUBLISH_DATE=2027-01-08 npm run build` (PowerShell:
  `$env:PUBLISH_DATE='2027-01-08'; npm run build`). The build also rewrites `public/sitemap.xml` and
  `public/feed.xml`, so run a normal `npm run build` (in a fresh terminal) before you commit.
- **Change a date:** edit the date in its `scheduled('YYYY-MM-DD', 'slug', ...)` line. Keep each of those
  calls on one line, because the workflow finds the day's articles with a text search.
- **Publish missed days:** if a daily run fails, the next successful build publishes every article whose
  date has passed. To send a past day to IndexNow, run the workflow manually and enter that date.
