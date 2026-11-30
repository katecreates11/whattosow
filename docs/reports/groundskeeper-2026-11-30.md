# The Groundskeeper — weekly site health report
**2026-11-30**

## BROKEN — needs fixing (lost revenue)

**Seven dead Sarah Raven seed-supplier links**, confirmed real (not bot-blocking — see method note below). All seven are supplier buttons on variety pages in `src/data/varieties.ts`, feeding affiliate traffic to a dead end.

| Variety id | Dead Sarah Raven URL | Line | Status |
|---|---|---|---|
| `rhubarb-champagne` | `sarahraven.com/veg-fruit/plants/fruit/rhubarb-champagne.htm` | 2831 | 404 — flagged 10 Aug, **still broken 3+ months** |
| `basil-genovese` | `sarahraven.com/veg-fruit/seeds/herb-seeds/genovese-basil.htm` | 2395 | 404 — flagged 10 Aug, **still broken 3+ months** |
| `squash-uchiki-kuri` | `sarahraven.com/flowers/seeds/seeds-to-order-now/climbing-onion-squash-red-kuri.htm` | 1604 | 404 — flagged 23 Nov, still broken |
| `parsnips-tender-and-true` | `sarahraven.com/products/parsnip-tender-and-true` | 740 | 404 — flagged 23 Nov, still broken |
| `radishes-french-breakfast` | `sarahraven.com/products/radish-french-breakfast` | 303 | 404 — flagged 23 Nov, still broken |
| `spring-onions-ishikura` | `sarahraven.com/products/spring-onion-ishikura` | 817 | 404 — flagged 23 Nov, still broken |
| `courgette-black-beauty` | `sarahraven.com/products/courgette-black-beauty` | 1432 | **New this week.** Resolves to Sarah Raven's generic Black Friday/Cyber Monday sale page — no "Courgette Black Beauty" product, price or basket button anywhere on it. Delisted/renamed, not a promo overlay. |

Every one of these varieties still has a working Thompson & Morgan (and often Suttons) supplier link alongside the dead Sarah Raven one, so the page itself isn't broken for a visitor — but the Sarah Raven button goes nowhere. Worth noting: Sarah Raven isn't on an active Awin programme right now (`src/lib/awin.ts`'s `AWIN_MIDS` list doesn't include it), so these clicks were never tracked/earning commission anyway — fixing or removing them is pure UX upside, no tracking logic to preserve.

**The first two have now sat broken, unseen, since 10 August** — over three and a half months — because (per `docs/dreams/wisdom.md`) Groundskeeper reports land on their own branch and never reach `main`, so only an email alert surfaces them. This is the third week running these two specific links have been reported.

### Method note — how these were confirmed real (not bot-blocking)
This week, `curl` got a blanket `403` from `sarahraven.com`, `suttons.co.uk`, `thompson-morgan.com` and `dobies.co.uk` on **every** request — including each site's own homepage — so status codes alone couldn't distinguish a dead product from a bot wall. Re-checking the Sarah Raven URLs with the `WebFetch` tool (a different fetch path) got through cleanly: it correctly rendered working pages (e.g. `products/tomato-sungold`, `products/summer-squash-tromboncino` — both load fine, genuinely on sale, not broken) alongside clean `404 Not Found` responses for the seven above. Suttons/Thompson & Morgan/Dobies stayed blocked even via that path, so those are reported as unverifiable, not broken (see below).

## UNVERIFIABLE — click-test manually (bot-blocked, not confirmed broken)

**Every** Suttons and Thompson & Morgan link checked this week returned `403` — and critically, so did both sites' own homepages, confirming this is a wholesale bot-block (Cloudflare or similar), not a content problem. Checked via two different fetch methods (`curl` and `WebFetch`) with the same result both ways.

- **116 distinct Suttons (`suttons.co.uk`) links** — every direct product/category URL in `src/data/crops.ts`, `varieties.ts`, `page.tsx` (homepage), `blight-watch`, and the autumn-planting-garlic-onions guide, plus a cross-domain sample of search-style links.
- **119 distinct Thompson & Morgan (`thompson-morgan.com`) links** — same files, including the `tm()` search-helper pattern used across several guide pages (these get auto-repaired into the working `/search-results?q=` shape by `awin.ts`'s `repairMerchantUrl()` regardless of which raw shape is written in source, so no fix needed there even though the shape itself returns 403 unblocked).
- **1 Dobies link** (`dobies.co.uk/potatoes-garlic-onions/onions-shallots/autumn-planting`) in the autumn-planting-garlic-onions guide.

Worth a manual click-through on a handful of these when you have a spare few minutes — especially anything tied to currently-relevant content (autumn garlic/onion planting, winter brassicas) — but nothing here is reportable as a confirmed break.

## SEASONAL

Checked against today's date (30 November, UK — tail end of autumn). `src/app/page.tsx`'s season-aware chrome is computed from `getSeasonalTime()`, not hardcoded, and matches live: hero eyebrow reads "Sow now for autumn & winter" (`nowMonth` 8–10, i.e. Sep–Nov) and the Grow Your Christmas Dinner planner link is showing correctly (its window is 1 Nov–25 Dec, and `nowMonth === 10` is true today). No seasonal mismatches found. Light-touch only, per brief — didn't do a full page-by-page audit.

## OK summary

- **242 pages** checked, all `200`: every non-variety page in the sitemap (216) plus a 26-page spread sample of the 181 variety pages.
- **307 affiliate-link destinations** checked:
  - **40 Amazon UK + 4 Amazon US** (every unique ASIN `dp/` link site-wide, plus a cross-domain search-style sample) — all `200` (two Amazon.com search hits returned transient `503`/`202` on first try; retried clean to `200` seconds later — rate-limiting, not broken).
  - **27 Sarah Raven** — 7 confirmed dead (above), 20 confirmed working via `WebFetch`.
  - **116 Suttons, 119 Thompson & Morgan, 1 Dobies** — all bot-blocked, unverifiable (above).
- **38 Unsplash photo IDs** referenced in code (`src/data/*.ts`) — all `200`.
- **230 local `/photos/...` files** — every path referenced in source resolves to a file on disk; a live sample of 15 all served `200` from the deployed site.
- `robots.txt` and `feed.xml` both `200`.
- Crocus, Primrose and Mr Fothergill's have active Awin merchant IDs configured in `awin.ts` but aren't linked from any page right now — nothing broken, just unused.

## Note on delivery
This report follows the standing instruction: branch only, never `main`, no PR. The email alongside it is the real delivery mechanism — per crew memory, past Groundskeeper branches have gone unseen for months, which is exactly why two of this week's seven dead links are from August.
