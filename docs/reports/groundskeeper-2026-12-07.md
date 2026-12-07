# The Groundskeeper — weekly site health — 7 December 2026

## 🚨 URGENT — the site is down right now

Every page on `whattosow.co.uk` returned **HTTP 503 `usage_exceeded`** on every check this run — homepage, `/about`, `/crops`, and `/sitemap.xml` itself. Confirmed on repeat tries several minutes apart, with a normal browser user-agent, so it isn't a one-off blip or a bot-block.

```
HTTP 503
{"error":"usage_exceeded","message":"Usage exceeded","request_id":"..."}
```

This is a hosting-level response (Netlify, behind Cloudflare), not an app error — it looks like a usage/bandwidth/function-invocation cap has been hit, not a code bug. **Every visitor is currently seeing this, not just me.** Worth checking the Netlify dashboard (usage/billing panel, and build/function logs) first.

Because of this, I could not HTTP-verify any internal page or any image actually served from the site this week (see "Internal pages" and "Images" below for what I checked instead).

---

## BROKEN — confirmed dead, not bot-blocked (lost revenue)

**6 Sarah Raven product links are dead (404), confirmed clean — Sarah Raven does not bot-block curl, so these are real.** Half of these were already flagged in last week's report and are still unfixed; three more have gone dead since.

| Crop / variety | Dead URL | Location |
|---|---|---|
| Red Kuri / Uchiki Kuri squash | `sarahraven.com/flowers/seeds/seeds-to-order-now/climbing-onion-squash-red-kuri.htm` | `src/data/varieties.ts:1604` — **flagged last week (10 Aug), still broken** |
| Genovese basil | `sarahraven.com/veg-fruit/seeds/herb-seeds/genovese-basil.htm` | `src/data/varieties.ts:2395` — **flagged last week, still broken** |
| Champagne rhubarb | `sarahraven.com/veg-fruit/plants/fruit/rhubarb-champagne.htm` | `src/data/varieties.ts:2831` — **flagged last week, still broken** |
| Radish French Breakfast | `sarahraven.com/products/radish-french-breakfast` | `src/data/varieties.ts:301` — new this week |
| Parsnip Tender and True | `sarahraven.com/products/parsnip-tender-and-true` | `src/data/varieties.ts:738` — new this week |
| Spring onion Ishikura | `sarahraven.com/products/spring-onion-ishikura` | `src/data/varieties.ts:817` — new this week |

Note: Sarah Raven isn't currently an active Awin advertiser in `src/lib/awin.ts` (`AWIN_MIDS`), so these links were already earning no commission even while live — but they're still a dead end for a visitor trying to buy, right under a "buy this" prompt. Worth either fixing the URLs or dropping Sarah Raven as a supplier option for these six varieties until someone has time to re-link them.

No other confirmed-dead links found. Zero broken local images (see below) and zero broken Amazon or Unsplash URLs.

---

## UNVERIFIABLE — bot-blocked, click-test manually

These merchants return 403 to an automated request regardless of whether the page is real — Cloudflare bot protection, not proof of a dead link. Click-test a sample by hand when you have a minute:

- **Thompson & Morgan**: all 110 `/p/...` product pages checked → 403 (blocked, not necessarily broken)
- **Suttons**: all 112 product pages checked → 403
- **Dobies**: 1 page (`/potatoes-garlic-onions/onions-shallots/autumn-planting`) → 403

No way to distinguish a real 404 from a bot-block on these three merchants by curl. If you want a cleaner signal next time, the Night Gardener/Groundskeeper could use a real headless browser with a residential-looking fingerprint, or Kate could spot-check ~10 at random by hand.

---

## OK — clean this week

- **Amazon affiliate links**: 32/32 unique ASINs (`/dp/...`) checked → all 200.
- **Sarah Raven**: 17/23 product links → 200 (6 dead, see BROKEN above).
- **Unsplash crop photos**: 38/38 unique `unsplashId` values used in `src/data/crops.ts` → all 200, none pulled/removed.
- **Local images**: every `/photos/...` and `/images/...` path referenced in `src/` (223 checked) exists on disk in `public/`. Two apparent misses on first pass turned out to be false alarms: a template-literal in `src/app/api/admin/slots/route.ts` (not a literal path) and a commented-out example in `src/lib/variety-photos.ts` (not live code).
- **Seasonal sanity**: homepage hero copy and the Christmas-dinner-planner link are month-driven off `now.getDate()`/`seasonal.monthIndex`, not hardcoded. Today (7 Dec) correctly shows "Planning season — get ahead for spring" and the Christmas planner window (1 Nov–25 Dec) correctly still includes today. Nothing out of season found.

## Internal pages (could not check this week)

`src/app/sitemap.ts` enumerates roughly: ~58 hand-listed pages (home, `/sow`, `/crops`, `/grow`, `/harvest`, `/calendar`, `/frost-map`, `/blight-watch`, all 30+ `/guides/*`, etc.), 48 crop pages, ~181 variety pages, 51 city pages (`/sow-in/<city>`), 12 month pages (`/sow/<month>`), 19 companion-planting topic pages, plus editorial and blog posts — a few hundred routes in total. None could be HTTP-checked this week because the whole site was returning 503 (see top of this report). Worth a re-run once the outage clears.

## Counts checked this run

- Affiliate/outbound links checked: 110 (T&M) + 112 (Suttons) + 23 (Sarah Raven) + 1 (Dobies) + 32 (Amazon) = **278 links**
- Images checked: 223 local paths (existence) + 38 unique Unsplash photo IDs (live fetch) = **261 images**
- Internal pages checked: **0 of ~370+** — site-wide outage, see above.
