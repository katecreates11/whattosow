# The Groundskeeper — weekly site health

**Date:** 2026-12-21
**Site:** whattosow.co.uk

## BROKEN

**Six real, dead Sarah Raven affiliate links — HTTP 404, confirmed by hand, not bot-blocking.**
Lost revenue every time a visitor picks that supplier. Three of these (Uchiki
Kuri squash, Genovese basil, Champagne rhubarb) were already flagged dead back
in August and are still broken four months later — the other three are new to
this report:

| Variety (`src/data/varieties.ts`) | Dead Sarah Raven URL |
|---|---|
| `radishes-french-breakfast` (line 303) | `sarahraven.com/products/radish-french-breakfast` |
| `parsnips-tender-and-true` (line 740) | `sarahraven.com/products/parsnip-tender-and-true` |
| `spring-onions-ishikura` (line 817) | `sarahraven.com/products/spring-onion-ishikura` |
| `squash-uchiki-kuri` (line 1604) — *flagged in August, still broken* | `sarahraven.com/flowers/seeds/seeds-to-order-now/climbing-onion-squash-red-kuri.htm` |
| `basil-genovese` (line 2395) — *flagged in August, still broken* | `sarahraven.com/veg-fruit/seeds/herb-seeds/genovese-basil.htm` |
| `rhubarb-champagne` (line 2831) — *flagged in August, still broken* | `sarahraven.com/veg-fruit/plants/fruit/rhubarb-champagne.htm` |

Each of these varieties still has a working Thompson & Morgan and/or Suttons
link alongside the dead Sarah Raven one, so the page itself doesn't look
broken to a visitor — but every Sarah Raven click on these six is a 404 and
earns nothing. Worth either finding the current product URL on Sarah Raven's
site or dropping that supplier row for these six varieties.

## UNVERIFIABLE — click-test manually

A 403/503 bot-block is **not** proof a link is broken — only a clear 404/410/
DNS-failure counts as BROKEN above.

- **Amazon** — all 111 unique Amazon product/search links on the site came
  back **HTTP 503 from CloudFront** this week (`x-cache: Error from
  cloudfront`), reproduced on repeat, single-request checks, so it's a bot/WAF
  block on this checker rather than a fluke. **This is new** — last week's
  report (7 Dec) found all 31 (then-)Amazon links clean with no bot-block.
  Worth a manual click on a handful (e.g. the allotment-essentials kit links)
  to confirm real visitors aren't also being blocked by whatever changed.
- **Thompson & Morgan** — all 221 direct product/search links, still routing
  through the search-results fix from last month, still 403 to automated
  checks as expected.
- **Suttons** — all 216 unique links, 403 as expected.
- **Dobies** — the 1 link on site (`autumn-planting-garlic-onions`), 403 as
  expected.

Not blocked, checked clean:
- **Sarah Raven** — 83 of the 89 unique links returned HTTP 200 (the other 6
  are the dead ones above).
- **Awin tracked links** (`awin1.com/cread.php?...`) — sampled and confirmed a
  normal 302 redirect to the live T&M product page with tracking params
  intact, as expected.

## SEASONAL

- `src/data/editor-note.ts` is still dated "November 2026" (flagged last
  week too) — now three weeks stale. The text itself ("I've left some carrots
  in to pick nearer Christmas") still reads fine for the date, just the label
  under it doesn't. Not urgent, flagging again since it wasn't picked up.
- `/still-time`, `/sow/december`, `/grow-your-christmas-dinner` and the
  homepage's "sow now" list all compute the current month/day at request time
  rather than hardcoding a month, so they read correctly for 21 December —
  no seasonal gate issue found.
- `/grow-your-christmas-dinner` copy is explicitly about what's realistically
  still sowable for the table this year (salad leaves, windowsill herbs,
  radishes) vs. what's "sailed" (sprouts, parsnips, red cabbage) — reads
  correctly for four days out from Christmas.

## OK summary

- **Pages:** 398 URLs in the live sitemap (up one from last week's 397).
  Checked all 217 non-variety pages (homepage, static pages, all guides, all
  blog/editorial posts, all city pages, all crop pages, companion-planting
  topics) plus a spread sample of 31 of the 181 variety pages. **All 248
  returned HTTP 200.**
- **Images:** all 38 Unsplash crop photo IDs referenced in `src/data/crops.ts`
  returned HTTP 200. All 196 `/photos/...` paths referenced in `src/` exist in
  `public/photos/` — the one apparent miss (`variety-photos.ts`'s
  `tomatoes-sungold.webp`) is a commented-out example, not a live reference,
  same as last week.
- **Affiliate/outbound links:** 638 unique outbound URLs checked (Thompson &
  Morgan 221, Suttons 216, Sarah Raven 89, Amazon 111, Dobies 1). 6 confirmed
  dead (see BROKEN). Everything else is either clean (Sarah Raven's other 83)
  or bot-blocked for automated checks (see UNVERIFIABLE — that's most of the
  total this week, now including Amazon). Crocus, Primrose and Mr
  Fothergill's remain configured as active Awin advertisers in `awin.ts` but
  aren't linked from anywhere on the site, so nothing to check there.

Six dead affiliate links this week, three of them unfixed since August —
worth Kate's eye directly on this branch. Everything else checked clean or
is bot-blocked, not broken.
