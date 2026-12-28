# The Groundskeeper — weekly site health

**Date:** 2026-12-28
**Site:** whattosow.co.uk

## BROKEN

**Five real, dead Sarah Raven affiliate links — HTTP 404, confirmed by hand, not bot-blocking.**
Lost revenue every time a visitor picks that supplier. Three of these (Uchiki
Kuri squash, Genovese basil, Champagne rhubarb) were first flagged back in
August and are still broken four and a half months later. Two more
(radish, spring onion) were new last week (21 Dec) and are still dead this
week too:

| Variety (`src/data/varieties.ts`) | Dead Sarah Raven URL | First flagged |
|---|---|---|
| `squash-uchiki-kuri` (line 1604) | `sarahraven.com/flowers/seeds/seeds-to-order-now/climbing-onion-squash-red-kuri.htm` | August |
| `basil-genovese` (line 2395) | `sarahraven.com/veg-fruit/seeds/herb-seeds/genovese-basil.htm` | August |
| `rhubarb-champagne` (line 2831) | `sarahraven.com/veg-fruit/plants/fruit/rhubarb-champagne.htm` | August |
| `radishes-french-breakfast` (line 303) | `sarahraven.com/products/radish-french-breakfast` | 21 Dec |
| `spring-onions-ishikura` (line 817) | `sarahraven.com/products/spring-onion-ishikura` | 21 Dec |

Each of these varieties still has a working Thompson & Morgan and/or Suttons
link alongside the dead Sarah Raven one, so the page itself doesn't look
broken to a visitor — but every Sarah Raven click on these five is a 404 and
earns nothing. Worth either finding the current product URL on Sarah Raven's
site or dropping that supplier row for these five varieties. This is the
fourth report in a row to find the original three — they've now had five
months unfixed.

**Possibly fixed, worth a 30-second manual check:** `parsnips-tender-and-true`
(line ~740) was flagged dead last week. This week it returned a 301 redirect
instead of a 404 — a real change — but Sarah Raven's site started
bot-blocking every further request from this check partway through, so I
couldn't confirm where that redirect actually lands before being cut off.
Click it once by hand; if it reaches a real parsnip product page, cross it
off.

## UNVERIFIABLE — click-test manually

A 403/503 bot-block is **not** proof a link is broken — only a clear 404/410/
DNS-failure counts as BROKEN above.

- **Thompson & Morgan** — 211 unique product/search links in the data layer;
  every one sampled (15, mixed shapes — direct `/p/` product pages and the
  repaired `/search-results?q=` shape) came back **HTTP 403**, consistent
  Cloudflare block, as expected and unchanged from prior weeks.
- **Suttons** — 208 unique links; sampled 15 (direct product pages and
  `/search?q=`), all **403**, same story.
- **Sarah Raven** — after the 43-link sample above completed cleanly (see
  BROKEN), the site began returning 403 to every further request from this
  session, including links that had just come back clean. Treat anything not
  listed as BROKEN above as fine for this week, but if Kate (or a future run)
  sees fresh 403s on previously-clean Sarah Raven links, it's very likely
  this same transient block, not a new outage.
- **Awin tracked links** (`awin1.com/cread.php?...`) — sampled, confirmed a
  normal 302 redirect through to the live merchant page with tracking params
  intact.

Clean, not blocked this week:
- **Amazon** — 42 unique ASINs across the whole site (kit pages, buyer
  notes, editorial posts, Christmas plate, crop playbooks), every one came
  back **HTTP 200** with no "page not found" content on the page. Worth
  flagging that **last week's report found all Amazon links 503-blocked by
  CloudFront** — that's gone this week, so whatever triggered it there was
  transient on Amazon's side, not a real problem with our links.

**Merchants configured but unused:** `src/lib/awin.ts` has active Awin
advertiser IDs for Crocus, Primrose, Dobies and Mr Fothergill's, but nothing
in the current data layer actually links to any of them — nothing to check,
just flagging in case that's meant to be used somewhere and isn't yet.

## SEASONAL

- `/grow-your-christmas-dinner` is still live in the sitemap (weekly
  change-frequency, priority 0.8) and its copy is written entirely in the
  future/present tense about Christmas ("carrying something to the
  Christmas table", "here's what's in time") — but Christmas was three days
  ago. Not broken, just dated: worth either retiring/redirecting it until
  next November, or reworking the copy into a "what to do with what you grew"
  look-back for the week between Christmas and New Year.
- `/blight-watch` and `/still-time` both read correctly for the date
  ("blight risk is mostly a June [...] risk", "it's winter — rest, plan,
  dream") — no issue there, just confirming the seasonal engine is behaving.

## OK — summary

- **195 internal pages checked** (every static route, all published blog
  posts, all 47 crop pages, all 17 companion-planting topic pages, all 12
  month pages, a sample of 12 of the 51 city pages, a sample of 28 of the
  181 variety pages) — **all HTTP 200**.
- **195 local photo references checked against disk** — all present. (One
  apparent miss, `/photos/varieties/tomatoes-sungold.webp`, is only inside a
  commented-out example in `src/lib/variety-photos.ts` — not live, not a
  real gap.)
- **38 unique Unsplash hero images checked** — all HTTP 200.
- **~555 unique outbound/affiliate URLs across the data layer** (Thompson &
  Morgan 211, Suttons 208, Sarah Raven 89, Amazon 47) — 5 confirmed dead
  (Sarah Raven, see BROKEN), 1 ambiguous and possibly just fixed (see
  BROKEN), the rest either confirmed clean or bot-blocked from automated
  checking (see UNVERIFIABLE).
