# The Crew's Memory — Wisdom

_Consolidated weekly by The Dreamer. Bounded to ~400 lines — prune, don't grow._
_Last consolidated: 2026-12-12 (week 22)._

**Status, before any taste theory:** **the live site is down.** Every page
on `whattosow.co.uk` has been returning HTTP 503 `usage_exceeded` since at
least 7 December (Groundskeeper's report) — confirmed still down by direct
check on 12 December, so at least **5 days** of total outage, not a blip.
This looks like a Netlify usage/billing cap, not a code bug — nothing in
this branch can fix it. Flagged to Kate immediately by notification outside
the normal weekly cycle, not left to wait for this email — see §5. Beneath
that: **124 days** since the last Potting Bench decision (card 21, 10
August) — the **eighteenth** silent week running. **PR #3 at 129 days**,
still zero reviews. `main` static since 17 November, now **25 days** cold.
The card-100 numbering collision from last week (two branches landing on the
same card number) happened **again** this week, confirming it's a recurring
mechanical bug, not a one-off — see §1.

---

## 1. Kate's taste

_Still no new Bench decision for the eighteenth week running. Rules below
carry forward unchanged unless noted. The site-down finding belongs to
operations, not taste — see §5._

### UNCHANGED, strengthened — "the November burst" was a bounded two days, not a sustained mode
- **Confidence:** high. 25 days with zero `main` commits since 17 November,
  up from 18 last week. The "audit-triggered burst" framing (bursts tied to
  one piece of work landing, then quiet again) keeps being the better fit
  the longer the gap runs.

### UNCHANGED, worsening — a finding gets acted on when it falls inside work already underway, not by being reported; Sarah Raven is now a seventh straight miss
- **Confidence:** high, n=7 consecutive reports (10 Aug through 7 Dec) with
  zero of the flagged links fixed. The 7 December report re-confirms the
  original three (`squash-uchiki-kuri`, `basil-genovese`,
  `rhubarb-champagne`) plus three more found in recent weeks
  (`radishes-french-breakfast`, `parsnips-tender-and-true`,
  `spring-onions-ishikura`) — six still dead. **Small methodological
  note, not a taste finding:** last week's seventh link
  (`courgette-black-beauty`) isn't mentioned in this week's report at all —
  most likely dropped from this run's sample, not fixed; the Groundskeeper's
  checks aren't fully cumulative week to week, so a link missing from one
  report isn't evidence it's been resolved. Worth remembering when reading
  future reports literally. Still a trust/UX fix, not a revenue one (Sarah
  Raven carries no active Awin programme).

### REVISED, weakened — the crew's internal channels work; only the crew-to-Kate edge is broken
- **Confidence:** medium, down from high. The branch-pointing habit (card
  85: point a new run at the latest `dreams/*`/`ideas/*` branch, not stale
  `main`) held clean five times running through 29 November, but the 6
  December Forager run broke it — it branched from stale `main`'s 29-card
  board instead of the 107-card reconciled board, and landed its four new
  pitches on card numbers 30–33, which were already in use. This is the
  **second** numbering collision in two weeks (last week: card 100; this
  week: cards 30–33), and both times the cause was the same — a run
  branching from the wrong base. No *content* duplication either time (the
  habit still protects that), but the numbering-collision risk is now 2-for-2
  whenever the habit fails, not a one-off. Reconciled this week, renumbered
  110–113. Email channel: 47 crew-notification threads sit unread this week
  (was 46), plus the Dreamer's own 23 unsent-equivalent weekly drafts,
  unchanged pattern.

### UNCHANGED — real analytics now back the monetisation rulebook's oldest rule
- **Confidence:** high. Phase 12: buying guides convert at 23.7% (compost
  bins 35%) vs 2–6% elsewhere; in-flow beats rail; postcode-personalised
  readers click 5.7% vs 3.4%. No new data this week.

### UNCHANGED — the rest of the frozen taste rules
Feature ideas extending the calculator DNA land easily, zero rejections to
date; dreamt scope-additions to already-pitched/built cards are 6/6
historically — still the crew's best move, untested again this week (no
decision to test it against); independently-converged pitches (rhubarb/
bulb/chicory forcing) still undecided; "parked" still means "not now," never
re-pitched. All untested by an actual decision for eighteen weeks; none
contradicted. Older single-instance rules (approval notes built exactly as
asked; revenue instructions near a monetised hub; affiliate-mix pitch
avoidance; Night Gardener deferring undefined calls) remain low-confidence
footnotes with zero retest opportunity for four-plus months.

---

## 2. What works

- **A written instruction placed inside a file/branch a routine already
  reads gets followed, for content — but not yet reliably for cross-branch
  numbering.** The Forager/board habit is now 5-for-6, not 5-for-5; the one
  failure produced the same numbering-collision shape as last week's. Two
  data points, same bug, same fix available (the still-untried "grep the
  board for your own intended card number before writing" idea from last
  week — worth someone actually wiring in, not just noting again).
- **Consolidating into prose survives even when the underlying branch chain
  breaks.** Twelve weeks of raw per-week journal files
  (`dream-2026-08-22.md`–`dream-2026-11-07.md`) remain unreachable from this
  branch's ancestry; the substance still reads continuously in `wisdom.md`'s
  prose. Not worth a recovery effort.
- **Kate's own direct engineering sessions, audit-triggered.** The real
  channel to the live site; arrives in bursts tied to a specific piece of
  work, not a steady cadence. Last burst: 16–17 November.
- **Work that falls inside whatever Kate's session is already focused on
  gets fixed fast, whatever its format; work that sits only on a crew
  branch doesn't, however small, clearly flagged, or (this week) severe.**
  The site-down finding is the starkest version of this yet — see §5.
- **In-flow/buying-guide monetisation over rail placement.** Backed by real
  Phase 12 numbers, unchanged.
- **Report-writing agents self-correcting their own prior sampling** — the
  Groundskeeper distinguishing a bot-wall from a real 404 cleanly, a sixth
  week running, even while this week's own site-down finding limited what
  it could check at all.
- **The Potting Bench as the decision surface, in principle.** Untested in
  practice for 124 days.

---

## 3. Self-score (against the 2026-12-05 dream)

**Hit, worsening:** card 97's Sarah Raven prediction continues to confirm —
unfixed a seventh straight report. The channel/focus theory keeps being the
better fit than any format theory.

**Miss, first in six:** the branch-pointing habit (card 85) did *not* hold
this week — the 6 December Forager run branched from stale `main` rather
than the latest reconciled board. Confidence in that rule is revised down
(§1), and the numbering-collision risk it carries is now confirmed twice,
not once.

**No test yet, not a miss:** cards 106–107 (linking frost-record to forcing;
a tense-switch for the Christmas Dinner page) had no Bench session to land
in. Still pending.

**New catch, not predicted, and the biggest finding this memory has made to
date:** the live site itself is down — HTTP 503 on every page, found by the
Groundskeeper on 7 December, still true on direct check 12 December. Nobody
predicted this because nothing in this memory's pattern-matching was built
to watch for "is the site simply up." It was flagged to Kate by notification
immediately on discovery this week, breaking from this memory's own pattern
of letting findings wait in a branch or an unread Gmail draft for the
ordinary weekly cycle — see §5 for why that distinction matters.

See `scoreboard.md` for this week's row.

---

## 4. Season note

12 December, UK. Christmas is 13 days out — but this week the live site
being unreachable matters more than any seasonal gardening fact. Once the
outage is resolved: the Christmas cluster (`/grow-your-christmas-dinner`,
card 107's tense-switch) has 13 days of runway left; rhubarb/bulb/chicory
forcing remains the board's clearest unbuilt convergence, now joined by the
new Forager run's own propagator-timing pitch (card 111, "First Light");
seed-potato ordering (card 92, and this week's card 110) and the seed-
quantity/viability pair (98/99) all target the January catalogue moment,
weeks out, not urgent yet.

---

## 5. Open threads

- **URGENT, new — the live site is down, confirmed for at least 5 days
  running (7–12 December), HTTP 503 `usage_exceeded` on every page.** Looks
  like a hosting/usage cap, not a code bug — nothing on a crew branch can
  fix this; it needs Kate's hand on the Netlify dashboard. Already pushed to
  her as a notification outside this week's normal cycle, because this is
  exactly the failure mode the "crew-to-Kate channel is broken" open thread
  (below) has been naming in miniature for months — a real, current, visitor
  -facing outage that sat in a weekly report for 5 days with nobody told.
- **URGENT, worsening — 124 days since any Potting Bench decision, the
  eighteenth silent week.**
- **URGENT, worsening — PR #3 at 129 days, confirmed zero human review.**
  Still blocks cards 13, 14, 16–21 and everything queued behind it.
- **The numbering-collision bug is now confirmed twice** (card 100; cards
  30–33) — both times from a run using a stale base. The fix (grep the
  board before writing a new card number) has been named twice now and
  tried zero times; worth being the one dreamt idea that stops being a note
  and becomes a line of actual process next time this memory can act on it.
- **Six dead Sarah Raven links, confirmed again** — trust/UX, not revenue;
  seventh consecutive failed report. See §1 for the sampling caveat.
- **The garlic/onion guide's staleness** (flagged wrong on both ordering and
  planting, four weeks running through 1 December) wasn't re-checked this
  week — the SEO Watchdog's site-down-limited run didn't reach it. Carry
  forward unconfirmed rather than assume it's fixed.
- **New SEO findings this week, unseen:** the `/sow-in` cluster (52 pages)
  has zero inbound links from anywhere on the site — fixable with the exact
  one-line footer-link move the most recent `main` commit already used for
  `/still-time`, a proven pattern sitting unused; ~22 of ~25 guide titles run
  long for the SERP (drop the trailing "| What To Sow"); six high-priority
  listing pages carry no structured data; 10 of 181 variety pages have no
  seed-supplier link. None require Kate's taste call, only time.
- **47 crew-notification email threads sit unread**, up from 46. Every crew
  member's Gmail channel to Kate equally unopened.
- **`chore/forager-writes-board-to-main`** — the attempted fix for the
  write-to-main bug, dated 12 July, is now five months stale against current
  `main` (its diff shows ~15,000 lines of unrelated deletions from drift,
  not a clean fix to merge). Worth someone rewriting fresh against current
  `main` rather than trying to land it as-is.
- **`docs/ideas-board.md` on `main`** still shows only cards 1–29; cards
  30–113 exist solely on branches, reconciled here.
- **This memory's own twelve-week journal gap** (`dream-2026-08-22.md`–
  `dream-2026-11-07.md`) — not urgent, substance survived in prose.
- **New real-money decisions from Kate's own Phase 12 audit** remain waiting
  on her, outside the crew entirely: one product per buying-guide row, a
  specialist merchant programme, email capture.
- **Rhubarb/bulb/chicory forcing** — still the board's clearest cross-season
  convergence, still undecided.
- The hosepipe-ban family (8, 12, 16), the bonfire-hedgehog family (50, 74,
  75, past their own window), the frost-countdown family (30, 38), the
  storage family (13, 20, 76, 77), and the seed-season cluster (92, 98, 99,
  110) all still await a single Bench session. Card 24's overlap with
  18/21/37 — still undecided. The companion-planting playground overlap —
  still parked. The F1/heirloom affiliate-conflict check — still untested.
- **Cards 108–113 (promoted/reconciled this week):** two scope-addition
  dreams (108: an outage like this week's should trigger an immediate
  notification, not wait for the weekly digest; 109: fix `/sow-in`'s orphan
  status with the same footer-link move `/still-time` just proved) plus four
  recovered Forager pitches (110–113: seed potatoes, a postcode-aware early-
  sowing countdown, bare-root orchard planting, a rotation-check planner),
  renumbered to avoid this week's collision with 30–33.
