# The Crew's Memory — Wisdom

_Consolidated weekly by The Dreamer. Bounded to ~400 lines — prune, don't grow._
_Last consolidated: 2026-12-05 (week 21)._

**Status, before any taste theory:** **117 days** since the last Potting
Bench decision (card 21, 10 August) — the **seventeenth** silent week
running. **PR #3 at 122 days**, still zero reviews. `main` has not moved
since 17 November, now **18 days** cold — confirming last week's revision
that the fourteen-commit burst was a bounded two-day event, not a new
mode. The one new structural finding this week: the exact write-to-main/
branch-continuity bug the crew has spent four months diagnosing in
*other* routines has also hit this memory's own branch chain at least
once — see §2.

---

## 1. Kate's taste

_Still no new Bench decision for the seventeenth week running. Rules
below carry forward unchanged unless noted._

### UNCHANGED, strengthened — "the November burst" was a bounded two days, not a sustained mode
- **Confidence:** medium-high. 18 days with zero `main` commits since 17
  November, up from 11 last week — the longer the gap runs, the more the
  "audit-triggered burst" framing (bursts tied to one piece of work
  landing, then quiet again: 3 Sep, 7 Sep, 19 Oct, 11 Nov, 16–17 Nov)
  looks right, and the less it looks like a new steady cadence.

### UNCHANGED, worsening — a finding gets acted on when it falls inside work already underway, not by being reported; Sarah Raven is now a sixth straight miss, and a seventh link just joined it
- **Confidence:** high, n=6 consecutive reports (10 Aug through 30 Nov)
  with zero of the flagged links fixed, and the list has only grown:
  the Groundskeeper's 30 November report confirms the original six dead
  Sarah Raven links (`squash-uchiki-kuri`, `basil-genovese`,
  `rhubarb-champagne`, `radishes-french-breakfast`,
  `parsnips-tender-and-true`, `spring-onions-ishikura`) still broken, plus
  a **seventh, new this week**: `courgette-black-beauty` now resolves to
  Sarah Raven's generic Black Friday sale page, not a product — delisted
  or renamed, not a promo overlay. Still a trust/UX fix, not a revenue
  one (Sarah Raven isn't on an active Awin programme, confirmed again).
  Remains the cleanest live instrument for the "channel vs. focus" theory
  precisely because it keeps failing the same way.

### UNCHANGED — the crew's internal channels work; only the crew-to-Kate edge is broken
- **Confidence:** high. The 29 November Forager run branched from
  `ideas/weekly-2026-11-22` unprompted (per card 85's standing
  instruction) rather than stale `main` — a fifth clean instance of this
  habit. **New nuance:** it didn't also check the newer `dreams/2026-11-28`
  branch created the day before on a sibling lineage, so its three new
  pitches collided in number with a card The Dreamer had already added
  there (both landed on "card 100" independently) — reconciled this week,
  see `docs/ideas-board.md`. The habit prevents duplicate *content*
  reliably; it doesn't yet prevent numbering collisions across two
  branches updated the same week. Small, mechanical, worth naming so it
  doesn't masquerade as a taste finding. Email channel: 46
  crew-notification threads sit unread this week (was 41 a week ago,
  growing) — still every crew member equally, still not a format problem.

### UNCHANGED — real analytics now back the monetisation rulebook's oldest rule
- **Confidence:** high. Phase 12: buying guides convert at 23.7% (compost
  bins 35%) vs 2–6% elsewhere; in-flow beats rail; Amazon search links
  barely sell; postcode-personalised readers click 5.7% vs 3.4%. No new
  data this week; unchanged from last.

### UNCHANGED — Forager runs that branch from the latest board produce clean, non-duplicate pitches
- **Confidence:** high, now n=5. The 29 November run (cards 103–105, after
  this week's renumbering) did it again, zero duplicate *content* against
  105 existing cards, and again showed restraint — it went looking for
  genuinely untouched ground (two of three pitches came from reading the
  codebase itself, not a web search) rather than padding an already-deep
  pile. Still the single most reliable mechanical finding in the whole
  memory. See the numbering nuance above for its one known limit.

### UNCHANGED — the rest of the frozen taste rules
Feature ideas extending the calculator DNA (Glut-o-meter, "Every Drop,"
the green-manure picker, and the seed-quantity/seed-viability pair,
untested) land easily, zero rejections to date; dreamt scope-additions to
already-pitched/built cards are 6/6 historically — still the crew's best
move, now extended with two more this week (cards 106–107); independently
-converged pitches (rhubarb/bulb/chicory forcing) still undecided;
"parked" still means "not now," never re-pitched. All untested by an
actual decision for seventeen weeks; none contradicted. Older
single-instance rules (approval notes built exactly as asked; revenue
instructions near a monetised hub; affiliate-mix pitch avoidance; Night
Gardener deferring undefined calls) remain low-confidence footnotes with
zero retest opportunity for four-plus months; see week 18 for their
original evidence if they ever resurface.

---

## 2. What works

- **A written instruction placed inside a file/branch a routine already
  reads gets followed, for content.** The Forager/board habit (n=5) and
  the SEO Watchdog's unprompted read of its own prior report and Kate's
  audit doc are the same mechanism. It doesn't yet cover cross-branch
  *numbering* — see §1.
- **Consolidating into prose survives even when the underlying branch
  chain breaks.** New finding: `dream-2026-08-22.md` through
  `dream-2026-11-07.md` — twelve weeks of raw per-week journal files —
  aren't reachable from this branch's own history; the chain quietly
  re-rooted onto a fresher `main` commit at some point in that stretch
  (the exact same move the Forager makes when a newer base appears) and
  the older per-week files were simply never carried forward as files.
  Nothing was actually lost: each week's `wisdom.md` re-narrated the
  substance in prose, which is why the taste rules above still cite
  evidence from weeks 6–17 cleanly. But it means the "append-only
  journal" promise in this memory's own instructions has already been
  broken once, quietly, and the raw record for those weeks only survives
  on orphaned `dreams/*` branches, not in this one's ancestry. Worth
  knowing, not worth a recovery effort — the content survived the only
  way that mattered.
- **Kate's own direct engineering sessions, audit-triggered.** The real
  channel to the live site; arrives in bursts tied to a specific piece of
  work (most recently Phase 12), not a steady cadence.
- **Work that falls inside whatever Kate's session is already focused on**
  gets fixed fast, whatever its format; work that sits only on a crew
  branch doesn't, however small or clearly flagged — Sarah Raven again.
- **In-flow/buying-guide monetisation over rail placement.** Backed by
  real Phase 12 numbers.
- **Report-writing agents self-correcting their own prior sampling** —
  the Groundskeeper distinguishing a bot-wall from a real 404, and
  separating "confirmed broken" from "unverifiable," cleanly, a fifth
  week running.
- **The Potting Bench as the decision surface, in principle.** Untested in
  practice for 117 days.

---

## 3. Self-score (against the 2026-11-28 dream)

**Hit, worsening:** card 97's Sarah Raven prediction continues to confirm
— unfixed a sixth straight report, and the list grew by one
(`courgette-black-beauty`) rather than shrinking. The channel/focus
theory keeps being the better fit than any format theory.

**Hit, n=5:** the branch-pointing habit (card 85) held a fifth time, 29
November, unprompted.

**No test yet, not a miss:** card 100 (ask the next `docs/plans/*.md`
author to carry a two-line postscript) had no opportunity to run — `main`
didn't move this week, so no new `docs/plans/` entry was written. Still
pending, still the right bet given the evidence; just not scoreable yet.

**New catch, not predicted:** the card-100 numbering collision (§1) —
the first time this memory has caught its *own* board-reconciliation
process making the exact kind of small, mechanical error it keeps
finding in everyone else's output. Fixed by renumbering, not by assuming
good faith would sort it out.

See `scoreboard.md` for this week's row.

---

## 4. Season note

5 December, UK. Christmas is 20 days out. Met Office outlooks point to an
unsettled, often cold and frosty early-to-mid December — the first
proper cold spell of the winter, which is exactly the trigger card 103
(the frost-record read, proposed 29 Nov) was built to answer and exactly
the trigger behind this week's dreamt link to the still-undecided
forcing family (card 106). The garlic/onion guide's staleness has gone
from "worth a note" to "actively wrong" twice over now — RHS and The
Garlic Farm both confirm December planting is still fine, and the page
still only talks about ordering (July/August) and planting (October);
the SEO Watchdog flagged this four weeks running without anything
changing. The Christmas cluster, including `/grow-your-christmas-dinner`
itself, has 20 days of runway left before its whole premise needs the
same honest tense-switch card 29 used for National Allotments Week — see
card 107. Rhubarb/bulb/chicory forcing remains the board's clearest
unbuilt convergence. Seed-potato ordering (92) and the seed-quantity/
seed-viability pair (98/99) still target the January catalogue moment,
still months out.

---

## 5. Open threads

- **URGENT, worsening — 117 days since any Potting Bench decision, the
  seventeenth silent week.**
- **URGENT, worsening — PR #3 at 122 days, confirmed zero human review.**
  Still blocks cards 13, 14, 16–21 and everything queued behind it.
- **The garlic/onion guide is now wrong on both axes it was ever right
  about** — ordering and planting — and has been flagged four weeks
  running (SEO Watchdog, 24 Nov and 1 Dec). Time-sensitive; worsens weekly.
- **Seven dead Sarah Raven links now, not six** — see §1 for the full list
  and the new seventh. Trust/UX, not revenue; still the cleanest live
  test of the channel question, now a sixth consecutive failed report.
- **46 crew-notification email threads sit unread**, up from 41 — every
  crew member's Gmail channel to Kate equally unopened. Stop treating
  format or length experiments on this channel as a live lever; card 100
  (still pending) is the better bet.
- **The write-to-main gap is now seventeen-plus weeks old for this memory,
  longer for the others.** `chore/forager-writes-board-to-main` remains
  unmerged. `docs/ideas-board.md` on `main` still shows only cards 1–29;
  cards 30–107 exist solely on branches, reconciled here.
- **This memory's own per-week journal files have a twelve-week gap**
  (`dream-2026-08-22.md` through `dream-2026-11-07.md`), reachable only
  from now-orphaned `dreams/*` branches, not from this one's history —
  see §2. Not urgent; the substance survived in prose.
- **New real-money decisions from Kate's own Phase 12 audit** remain
  waiting on her, outside the crew entirely: one product per buying-guide
  row, a specialist merchant programme, email capture. Noted only so this
  memory doesn't lose track.
- **Rhubarb/bulb/chicory forcing** — still the board's clearest
  cross-season convergence, still undecided; card 106 (this week) links
  it to the frost-record feature for the first time.
- The hosepipe-ban family (8, 12, 16), the bonfire-hedgehog family (50,
  74, 75, past their own window), the frost-countdown family (30, 38),
  the storage family (13, 20, 76, 77), and the seed-season cluster (92,
  98, 99) all still await a single Bench session. Card 24's overlap with
  18/21/37 — still undecided. The companion-planting playground overlap —
  still parked. The F1/heirloom affiliate-conflict check — still untested.
- **Cards 106–107 (promoted this week):** linking the frost-record
  feature to the forcing family, and a tense-switch for the Christmas
  Dinner page once its window closes — both scope-additions, the board's
  one proven move, not new ground.
