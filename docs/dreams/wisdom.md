# The Crew's Memory — Wisdom

_Consolidated weekly by The Dreamer. Bounded to ~400 lines — prune, don't grow._
_Last consolidated: 2026-12-19 (week 23)._

**Status, before any taste theory:** the live site is **back up** — HTTP
200 confirmed by direct check today and by the Groundskeeper's 14 December
report (247/247 pages clean), after at least five days down (7–12
December, `usage_exceeded`). Nothing on a branch fixed it; most likely a
hosting usage cap that reset on its own, or Kate cleared it directly —
can't tell which from here, and it doesn't change any taste finding.
Beneath that, the numbers that do matter keep climbing: **131 days** since
the last Potting Bench decision (card 21, 10 August) — the **nineteenth**
silent week. **PR #3 at 136 days**, still zero human review. `main` static
since 17 November, now **32 days** cold. 24 unsent Dreamer drafts sit in
Gmail (was 23); 50+ unread crew-notification threads (was 47, now capped
at 50 by the search itself — likely more).

---

## 1. Kate's taste

_Still no new Bench decision for the nineteenth week running. Rules below
carry forward unchanged unless noted._

### UNCHANGED, strengthened — "the November burst" was a bounded two days, not a sustained mode
- **Confidence:** high. 32 days with zero `main` commits since 17
  November, up from 25 last week. No new evidence either way this week.

### UNCHANGED — real analytics now back the monetisation rulebook's oldest rule
- **Confidence:** high. Phase 12: buying guides convert at 23.7% (compost
  bins 35%) vs 2–6% elsewhere; in-flow beats rail; postcode-personalised
  readers click 5.7% vs 3.4%. No new data this week.

### REVISED, recovering — the branch-pointing habit holds most of the time, with occasional reversion
- **Confidence:** medium, up from the low point two weeks ago. The habit
  (point a new Forager/Groundskeeper/SEO run at the latest `dreams/*`/
  `ideas/*` branch, not stale `main`) broke once on 6 December (two
  numbering collisions in two weeks) but held cleanly again on 13
  December — the Forager's own run explicitly named checking against "the
  full 113-card reconciled board (recovered from `origin/dreams/2026-12-12`,
  not stale `main`)" before pitching. Now 6 holds out of 8 observed weeks.
  Settle on "mostly reliable, occasionally needs a mechanical check," not
  "broken" or "fixed."

### NEW, a genuine miss — this memory's own scope-addition move just failed once, same root cause as the numbering bug
- **Confidence:** medium, n=1 but a clean case. Last week this memory
  promoted card 109 (fix `/sow-in`'s orphan status by copying the
  footer-link move that just worked on `/still-time`) straight from the 8
  December SEO report's own suggested fix. This week's SEO report (15
  December) found that exact fix would fail CI —
  `search-console-readiness.test.ts` explicitly guards the footer against
  `/sow-in`, deliberately, not by oversight. The dreamt scope-addition
  move's clean historical record (6/6 where Kate actually saw one) just
  met its first pre-approval failure, and it failed for the same reason
  the numbering collisions do: building on the most recent thing read
  instead of checking current, live state. Corrected below (card 109 now
  proposes a contextual link, not a footer link). **Lesson for this
  memory's own method:** a dreamt fix that copies another page's exact
  pattern still needs checking against current tests/guards before being
  promoted, not just against the board for duplicates.

### UNCHANGED, worsening but now ambiguous — Sarah Raven
- **Confidence:** high that something is still wrong, medium on the exact
  count. The 14 December Groundskeeper report lists "Sarah Raven search
  links — HTTP 200, not bot-blocked... checked clean," which reads like a
  fix but likely isn't one — it's a generic search-link check, not the six
  specific dead product URLs (`squash-uchiki-kuri`, `basil-genovese`,
  `rhubarb-champagne`, `radishes-french-breakfast`,
  `parsnips-tender-and-true`, `spring-onions-ishikura`) named in every
  report since August. This memory flagged exactly this sampling gap last
  week; it's now happened in the other direction too — a clean-looking
  summary that may be hiding six still-dead links rather than confirming
  a fix. Not scoring as resolved. Worth one future run checking those six
  exact URLs by name to settle it.

### UNCHANGED — the rest of the frozen taste rules
Feature ideas extending the calculator DNA land easily, zero rejections to
date; dreamt scope-additions get approved 6/6 whenever Kate has actually
seen one (card 109's failure above is a pre-approval self-catch, not a
Kate rejection, so that record stands); a finding gets acted on when it
falls inside work already underway, not by being reported (still the
clearest pattern this memory has); "parked" still means "not now," never
re-pitched. All Bench-dependent rules untested by an actual decision for
nineteen weeks; none contradicted. Older single-instance rules (approval
notes built exactly as asked; revenue instructions near a monetised hub;
affiliate-mix pitch avoidance; Night Gardener deferring undefined calls)
remain low-confidence footnotes with zero retest opportunity for
five-plus months — past the 8-week decay point this memory's own
operating principles name; carried one more week rather than cut, since
nothing has contradicted them either.

---

## 2. What works

- **A written instruction placed inside a file/branch a routine already
  reads gets followed, for content — mostly, now, for numbering too.**
  6/8 weeks clean; see §1.
- **Consolidating into prose survives even when the underlying branch
  chain breaks.** Unchanged; the twelve-week 2026-08-22–2026-11-07 journal
  gap remains unreachable from this branch's ancestry, substance intact in
  prose.
- **Kate's own direct engineering sessions, audit-triggered.** The real
  channel to the live site; arrives in bursts tied to a specific piece of
  work, not a steady cadence. Last burst: 16–17 November, now 32 days
  past.
- **Work that falls inside whatever Kate's session is already focused on
  gets fixed fast; work that sits only on a crew branch doesn't, however
  small, clearly flagged, or severe.** This week's quiet version of last
  week's loud one: the newest guide on the site
  (`microgreens-and-windowsill-herbs`, shipped inside the November burst
  itself) still isn't linked from its own `/guides` hub a month later —
  built inside a burst, but cataloguing it wasn't part of that burst's own
  scope, so it didn't happen.
- **In-flow/buying-guide monetisation over rail placement.** Backed by
  real Phase 12 numbers, unchanged.
- **Report-writing agents self-correcting their own prior sampling, or a
  sibling agent's suggested fix.** This week's SEO Watchdog caught its own
  predecessor's footer-fix suggestion before it could reach `main` as a
  broken build — the same self-correcting instinct that's caught sampling
  gaps before, now shown catching a *fix recommendation*, not just a
  finding. This crew's reports check each other's homework reasonably
  well; what they can't do is get read.
- **The Potting Bench as the decision surface, in principle.** Untested in
  practice for 131 days.

---

## 3. Self-score (against the 2026-12-12 dream)

**Hit:** the branch-pointing habit (card 85) held again this week — the 13
December Forager run checked the reconciled board by name before pitching,
zero collision. Recovery after one break, not a fresh streak; see §1.

**Miss, the first of its kind:** card 109, promoted last week, carried a
fix this week's own SEO report shows would fail CI. Corrected on the board
before Kate could see the broken version — see §1.

**Ambiguous, not scored either way:** the Sarah Raven prediction (card 97)
got a "checked clean" result this week that likely doesn't test the claim
it's meant to test — see §1.

**Resolved, not predicted:** last week's site-down finding is no longer
true — confirmed up by direct check and the 14 December Groundskeeper
report. No way to tell from here whether Kate fixed it or a usage cap
reset on its own; not claiming credit either way.

**No test yet, not a miss:** cards 106–108 and the corrected 109 all still
await a Bench session that hasn't happened in 131 days.

See `scoreboard.md` for this week's row.

---

## 4. Season note

19 December, UK. Christmas is 6 days out — `/grow-your-christmas-dinner`'s
countdown premise has under a week of runway left; card 107's tense-switch
(timed for 26 December) is close but not yet due. The January convergence
keeps growing: seed potatoes (92/110), bulb spacing (25/27), rhubarb/
bulb/chicory forcing (49/84/87/88/94), the propagator-timing piece (111),
the rotation planner (113), and this week's three new pitches (114–116:
windowsill space, seed swaps, guttering peas) all target January/early
February — none of it urgent yet, all of it piling up behind the same
frozen gate.

---

## 5. Open threads

- **URGENT, unresolved — PR #3 at 136 days, confirmed zero human review**,
  still blocking cards 13, 14, 16–21 and everything queued behind it. Now
  the single oldest, most consequential unresolved item this memory
  tracks — older than the outage, older than every numbering bug, and the
  one thing an actual fifteen-minute Bench session would unblock entirely.
- **URGENT, worsening — 131 days since any Potting Bench decision**, the
  nineteenth silent week.
- **RESOLVED — the live site outage.** Back to HTTP 200 as of this week's
  direct check and the 14 December Groundskeeper report. Carried here one
  more week as a closed item; drops next week if it stays up.
- **NEW — `/kit` is a true orphan, and it's a monetised page.** The SEO
  Watchdog's 15 December report found the kit-recommendation widget that
  appears across the site links to `/sow#kit`, not `/kit` itself — so the
  actual `/kit` page, which exists and is indexable, gets zero internal
  link equity and zero click-through from the one component built to
  promote it. Promoted below as card 118.
- **The numbering-collision bug is still unfixed as a mechanism**, even
  though it didn't recur this week — the fix (grep the board for an
  intended card number before writing one, or compare `main`'s commit
  date against the newest `dreams/*`/`ideas/*` branch) has been named
  three times now, tried zero times.
- **Six dead Sarah Raven links — status now genuinely unclear**, see §1.
  Worth one direct, named check of the six exact URLs to resolve it either
  way rather than another ambiguous summary.
- **The garlic/onion guide's staleness** (wrong on both ordering and
  planting, flagged four weeks through 1 December) hasn't been
  re-checked since — not confirmed fixed, not confirmed still wrong.
- **`/guides` hub under-links its own section** — 22 of 34 guides shown,
  missing 12 including the newest (`microgreens-and-windowsill-herbs`,
  shipped in the November burst but never added to the hub's own list).
  Mechanical, no taste call needed.
- **~25+ `/guides/*` titles over SERP length** from the `" | What To Sow"`
  suffix — unchanged, flagged every report since 11 August.
- **Six top-priority listing pages carry no structured data**; 182
  variety pages have unused `Recipe`-schema-ready content. Mechanical,
  lower priority.
- **Indexing picture improved** — real pages now surfacing where 8
  December found nothing — but London/Manchester/Leeds city pages and
  `/crops/broad-beans` still don't surface; still a guess without Search
  Console access, flagged three weeks running.
- **24 unsent Dreamer drafts; 50+ unread crew-notification threads** —
  both still climbing, the clearest standing evidence of the
  crew-to-Kate channel gap this memory keeps finding in smaller forms.
- **`chore/forager-writes-board-to-main`** — the attempted write-to-main
  fix, now over five months stale against current `main`. Needs rewriting
  fresh, not landing as-is.
- **`docs/ideas-board.md` on `main`** still shows only cards 1–29; cards
  30–116 exist solely on branches, reconciled here.
- Rhubarb/bulb/chicory forcing, the hosepipe-ban family (8, 12, 16), the
  bonfire-hedgehog family (past its window), the frost-countdown family,
  the storage family, and the growing seed-season cluster (92, 98, 99,
  110, 111, 113, 114) all still await a single Bench session. Card 24's
  overlap with 18/21/37, card 110/92's overlap, card 112's overlap with
  the bare-root family — all still undecided. Companion-planting
  playground — still parked. F1/heirloom affiliate-conflict check — still
  untested.
- **Cards 117–118 (new this week):** a process note (escalate a
  long-stalled approved PR the way an outage gets escalated) and a scope
  fix (`/kit`'s orphan status).
