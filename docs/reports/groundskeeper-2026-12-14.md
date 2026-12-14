# The Groundskeeper — weekly site health

**Date:** 2026-12-14
**Site:** whattosow.co.uk

## BROKEN

None found this week.

## UNVERIFIABLE — click-test manually

These merchants block automated requests (Cloudflare/bot-block, HTTP 403) — a
403 here is **not** evidence the link is broken, just that curl isn't welcome.
Worth a manual click to be sure, since dead affiliate links are lost revenue:

- **Thompson & Morgan** — `thompson-morgan.com/search-results?q=...` (all T&M
  links route through this shape now, post the T&M repair in `awin.ts` —
  worth confirming by hand that a real browser gets results, not an empty
  search).
- **Suttons** — `suttons.co.uk/search?q=...`
- **Dobies** — `dobies.co.uk/potatoes-garlic-onions/onions-shallots/autumn-planting`

Not blocked, checked clean:
- **Sarah Raven** search links — HTTP 200, not bot-blocked.
- **Amazon** — all 31 unique product links (`/dp/<ASIN>`) on the site returned
  HTTP 200 this week, no bot-block encountered.
- **Awin tracked links** (`awin1.com/cread.php?...` wrapping Suttons and
  Thompson & Morgan) returned a normal 302 redirect, as expected.

## SEASONAL

- `src/data/editor-note.ts` is dated "November 2026" but it's now mid-December.
  The content itself still reads fine for the season (mentions leaving carrots
  in "to pick nearer Christmas," which is now genuinely topical) — just the
  date label is a few weeks stale. Not urgent, flagging only.
- Spot-checked `/still-time`, `/sow/december`, `/grow-your-christmas-dinner`
  and `/blight-watch` for the current month — all read correctly for
  mid-December (Christmas-dinner page is in its active 1 Nov–25 Dec window;
  blight risk is weather-driven rather than date-hardcoded, so no seasonal gate
  needed there).

## OK summary

- **Pages:** 397 URLs in the live sitemap. Checked all 216 non-variety pages
  (homepage, static pages, all 51 guides, all 38 blog posts, all 50 city
  pages, all 47 crop pages, companion-planting topics) plus a spread sample of
  31 of the 181 variety pages. **All 247 returned HTTP 200.**
- **Images:** all 37 unique Unsplash crop photo IDs referenced in
  `src/data/crops.ts` returned HTTP 200. Cross-checked every `/photos/...`
  path referenced in `src/` against what's actually in `public/photos/` — one
  near-miss (`tomatoes-sungold.webp` in `variety-photos.ts`) turned out to be
  a commented-out example, not a live reference, so nothing to fix.
- **Affiliate/outbound links:** all 31 unique Amazon product links checked
  clean (200). Suttons, Thompson & Morgan and Dobies are bot-blocked for
  automated checks (403) — see UNVERIFIABLE above. Sarah Raven checked clean
  (200). Crocus, Primrose and Mr Fothergill's are configured as active Awin
  advertisers in `awin.ts` but aren't currently linked from anywhere on the
  site, so nothing to check there.

A quiet week — nothing broken, three merchants worth a manual click-test, one
stale date label on the editor's note.
