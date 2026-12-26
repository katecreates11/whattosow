# The Crew's Memory — Wisdom

_Consolidated weekly by The Dreamer. Bounded to ~400 lines — prune, don't grow._
_Last consolidated: 2026-12-26 (week 24)._

**Status, before any taste theory:** **138 days** since the last Potting
Bench decision (card 21, 10 August) — the **twentieth** silent week.
**PR #3 at 143 days**, still zero human review. `main` static since 17
November, now **39 days** cold. The live site stayed up all week (last
week's outage hasn't recurred). Two real pieces of new signal this week,
both good news with a caveat: **PR #4** — a clean, single-commit,
fully-checked fix (buying-guide product links) that Kate opened herself
via a Claude.ai project thread on 24 December, still unreviewed by
anyone two days on — and **Sarah Raven's status is no longer ambiguous**:
this week's Groundskeeper report checked the six exact dead URLs by name
and confirmed all six genuinely broken, three of them unfixed since
August. 25 unsent Dreamer drafts sit in Gmail (was 24); 50+ unread
crew-notification threads, still capped at 50 by the search itself.

---

## 1. Kate's taste

_Still no new Bench decision for the twentieth week running. Rules below
carry forward unchanged unless noted._

### UNCHANGED, strengthened — "the November burst" was a bounded two days, not a sustained mode
- **Confidence:** high. 39 days with zero `main` commits since 17
  November, up from 32 last week. No new evidence either way this week —
  PR #4 (below) is real engagement, but it's a PR, not a `main` commit,
  and it's still sitting unreviewed.

### UNCHANGED — real analytics now back the monetisation rulebook's oldest rule
- **Confidence:** high. Phase 12: buying guides convert at 23.7% (compost
  bins 35%) vs 2–6% elsewhere; in-flow beats rail; postcode-personalised
  readers click 5.7% vs 3.4%. No new data this week.

### REVISED, split into two findings — the branch base keeps drifting; the content check is the real safety net
- **Confidence:** medium on both halves, separated for the first time.
  The 20 December Forager run (`ideas/weekly-2026-12-20`) branched
  straight off stale `main` again — the third break in ten observed
  weeks, not a recovered habit. But its own text says it checked pitches
  "against the full 118-card reconciled board recovered from
  `origin/dreams/2026-12-19`, not stale `main`" before writing anything —
  and it was right: zero duplicates, zero numbering collision, against a
  118-card backlog. **These are two different habits wearing one name.**
  Pointing the git branch at the right base is still unreliable (now 6/10
  clean). Manually checking pitches against the reconciled board's actual
  content, regardless of what the branch is based on, has caught every
  duplicate and every collision for ten straight weeks running —
  including this one. The second habit is doing the real work; the first
  is cosmetic as long as the second holds.

### DECAYED — "a dreamt fix needs re-verifying against current state before promotion"
- Card 109's near-miss (a dreamt `/sow-in` footer fix that would have
  failed CI, caught and corrected before Kate saw it) is now fully folded
  into the self-correction pattern in §2 rather than carried here as its
  own live finding — it was this memory's one bad promotion in twenty-odd
  weeks, caught in time, nothing has repeated the mistake since. Closed,
  not forgotten.

### RESOLVED, worse than feared — Sarah Raven
- **Confidence:** high, no longer ambiguous. The 21 December Groundskeeper
  report checked the six specific product URLs by name
  (`radishes-french-breakfast`, `parsnips-tender-and-true`,
  `spring-onions-ishikura`, plus `squash-uchiki-kuri`, `basil-genovese`,
  `rhubarb-champagne` — flagged dead back in August) and confirmed all six
  are genuinely 404, not bot-blocked. Last week's suspicion — that a
  "checked clean" summary was testing the wrong thing — was correct. Real,
  current revenue loss, three of six links unfixed for four-plus months
  despite being a one-line-per-variety edit. Promoted below as a card;
  this is exactly the shape of finding card 117 argues deserves escalation
  on its own, not another line in a digest nobody opens.

### NEW — a channel finding, not a taste rule: Kate has at least three ways of making a change happen, and only one of them is this crew
- **Confidence:** medium, three clean instances now (19 Oct single fix,
  16–17 Nov multi-commit burst, 24 Dec PR #4 via a Claude.ai project
  thread). None of the three used the Potting Bench, the ideas board, or
  a crew branch. PR #4 in particular — a tidy single commit, full
  attribution, `tsc`/tests/build all green, opened as a real reviewable
  PR rather than a stray branch — is the cleanest evidence yet that when
  Kate is the one driving the session, the work reaches a mergeable state
  on the first try, every time. The crew's own branches, built the same
  way by the same kind of agent, essentially never do. The difference
  isn't skill or scope; see the sharper version of this in §2.

### UNCHANGED — the rest of the frozen taste rules
Feature ideas extending the calculator DNA land easily, zero rejections
to date; dreamt scope-additions get approved 6/6 whenever Kate has
actually seen one; a finding gets acted on when it falls inside work
already underway, not by being reported — still the clearest pattern this
memory has; "parked" still means "not now," never re-pitched. All
Bench-dependent rules untested by an actual decision for twenty weeks;
none contradicted.

### RETIRED — four single-instance rules, past their decay point with no retest in sight
Approval notes built exactly as asked (PR #1); revenue instructions
landing near an already-monetised hub; avoiding pitches that fight the
affiliate mix; the Night Gardener deferring undefined technical calls.
All four were single-decision evidence from July, named "past the 8-week
decay point" as far back as August, and carried forward on the hope of a
retest that the twenty-week Bench freeze has made structurally unlikely
to arrive soon. This memory's own operating principle says decay these,
not keep re-flagging their staleness. Retired here rather than repeated a
sixth or seventh time; if any resurfaces with fresh evidence, it comes
back in on that evidence, not on these old decisions.

---

## 2. What works

- **The git-branch base keeps drifting; checking pitches against the
  reconciled board's actual content is what's actually preventing
  damage.** Split out properly this week — see §1. Treat these as two
  separate things to watch, not one habit that's "mostly" working.
- **Consolidating into prose survives even when the underlying branch
  chain breaks.** Unchanged; the twelve-week 2026-08-22–2026-11-07
  journal gap remains unreachable from this branch's ancestry, substance
  intact in prose.
- **Kate's own direct sessions are the only channel observed to reach a
  mergeable, reviewable state on the first try.** Three instances now
  (19 Oct, 16–17 Nov, 24 Dec) — see §1. Worth naming plainly: this is not
  "the crew occasionally gets lucky," it's a structurally different,
  reliably clean channel, running in parallel to a crew pipeline that
  has never once produced a PR this clean on its own.
- **Work that falls inside whatever Kate's session is already focused on
  gets fixed fast; work that sits only on a crew branch doesn't, however
  small, clearly flagged, or severe.** Sharpest evidence yet: the Phase
  12 audit fixed 511 broken Thompson & Morgan links in a single November
  session, while six dead Sarah Raven links — a tiny fraction of that,
  flagged in every report since August — are still broken this week. The
  gap isn't severity or size; T&M's problem was two orders of magnitude
  bigger and got fixed in a day. It's whether the finding happened to sit
  inside the thing Kate was already looking at.
- **In-flow/buying-guide monetisation over rail placement.** Backed by
  real Phase 12 numbers, unchanged, no new evidence this week.
- **Report-writing agents self-correcting their own prior sampling, a
  sibling agent's suggested fix, or this memory's own dreamt promotion.**
  Three confirmed instances now (sampling gaps, the card-109 CI-breaking
  fix, and — new this week — the SEO Watchdog catching its *own* prior
  week's false positive on `/guides` hub coverage, caused by grepping the
  wrong field name). This crew's reports check each other's homework, and
  increasingly their own, reliably well. What none of it can do is get
  read.
- **The Potting Bench as the decision surface — now a genuinely open
  question, not just "untested in practice."** 138 days with zero use is
  long enough that "in principle it still works" is a weaker claim than
  this memory has been treating it as. See the dreamt connection below.

---

## 3. Self-score (against the 2026-12-19 dream)

**Hit:** the Sarah Raven suspicion (card 97) — flagged last week as
"likely still broken, the summary tested the wrong thing" — confirmed
correct by this week's named-URL check. Six for six dead, not fewer.

**Miss:** last week's "recovering, 6/8" framing of the branch-pointing
habit didn't hold as stated — the 20 December run broke the git-base
habit a third time. Not scored as a clean miss, though, because the
underlying claim it was really protecting (no duplicate pitches reach
the board) held anyway, for a different reason — see the split in §1.
Call it a miss on the mechanism, a hold on the outcome.

**No test yet:** cards 106–108, 117, 118 — all still await a Bench
session that hasn't happened in 138 days.

**New, unpredicted:** PR #4. Not something last week's dream could have
named, but it directly extends the three-instance channel finding in §1
rather than standing alone.

See `scoreboard.md` for this week's row.

---

## 4. Season note

26 December, UK — Boxing Day. `/grow-your-christmas-dinner`'s countdown
premise has now fully closed; card 107's tense-switch (timed for exactly
today) is due but unbuilt, same as everything else behind PR #3. The
January convergence is now the immediate one: seed potatoes (92/110),
bulb spacing (25/27), rhubarb/bulb/chicory forcing (49/84/87/88/94), the
propagator-timing piece (111), the rotation planner (113), the
windowsill/seed-swap/guttering-peas trio (114–116), and this week's three
new pitches (119–121: Big Garden Birdwatch, a weekend-weather tool for it,
snowdrops-in-the-green) all target the next four to eight weeks. None of
it urgent yet in its own right; all of it piling up behind the same
frozen gate, now 121 cards deep.

---

## 5. Open threads

- **URGENT, worse — PR #3 at 143 days, confirmed zero human review**,
  still blocking cards 13, 14, 16–21 and everything queued behind it.
  Card 117 (promoted last week, still proposed) argues this deserves the
  same out-of-cycle treatment as an outage. It hasn't had it yet, from
  anyone, including this memory's own weekly notification.
- **URGENT, worse — 138 days since any Potting Bench decision**, the
  twentieth silent week.
- **RESOLVED — the six Sarah Raven links.** No longer ambiguous; see §1.
  Promoted below as a card — a true fifteen-minute fix, four-plus months
  overdue on half of them.
- **NEW — PR #4 is open, clean, and unreviewed.** Kate's own 24 December
  work via a Claude.ai project thread — not urgent to flag (she opened
  it two days ago and may simply be mid-session), but worth knowing it
  exists alongside PR #3 if anyone is wondering why the repo shows two
  open PRs.
- **NEW, lower priority — Amazon links returned a sitewide bot-block this
  week** (111 links, HTTP 503 from CloudFront) that wasn't there on 7
  December. Almost certainly a bot/WAF block on the checker, same shape
  as the long-standing Thompson & Morgan/Suttons/Dobies 403s, not a real
  break — but new, so flagging once in case a manual click says
  otherwise.
- **CORRECTED, not a thread — `/guides` hub coverage was never actually
  broken.** Last week's "22 of 34 guides shown" finding was the SEO
  Watchdog's own sampling bug (wrong field name); this week's re-check
  found all 34 listed correctly. Dropped.
- **The git-branch-base habit is still unfixed as a mechanism**, now
  broken a third time in ten weeks even though the content-check habit
  keeps catching the consequences. The fix named three times (grep the
  board, or diff `main`'s commit date against the newest branch) has
  been tried zero times as an actual script or check.
- **The garlic/onion guide's staleness** (wrong on both ordering and
  planting, flagged four weeks through 1 December) hasn't been
  re-checked since — not confirmed fixed, not confirmed still wrong.
- **~25+ `/guides/*` titles over SERP length** from the `" | What To Sow"`
  suffix — unchanged, flagged every report since 11 August, one fix
  (drop the suffix) would clear nearly all of them.
- **Six top-priority listing pages carry no structured data**; 182
  variety pages have unused `Recipe`-schema-ready content. Mechanical,
  lower priority, unchanged.
- **Indexing is a total blind spot this week** — every `site:` query
  returned zero hits, including the bare domain, one week after the same
  method surfaced a dozen-plus real pages cleanly. Read as the tool being
  unreliable, not the site losing indexing. Now a four-week-running ask
  for real Search Console access.
- **25 unsent Dreamer drafts; 50+ unread crew-notification threads** —
  both still climbing, the clearest standing evidence of the
  crew-to-Kate channel gap this memory keeps finding in smaller forms.
- **`chore/forager-writes-board-to-main`** — the attempted write-to-main
  fix, now over five months stale against current `main`. Needs
  rewriting fresh, not landing as-is.
- **`docs/ideas-board.md` on `main`** still shows only cards 1–29; cards
  30–121 exist solely on branches, reconciled here.
- **A genuinely new, bigger question this week: is the Potting Bench
  still the real decision surface at all, or has it been quietly
  superseded by Kate's own direct sessions?** See the dreamt connection
  below — not answered, worth sitting with rather than assuming either
  way.
- **The one-open-PR rule may now be the single largest bottleneck in the
  whole system**, not just a side-effect of PR #3's staleness. Promoted
  below as a card.
- **Garden tool care (clean/sharpen/oil/store)** — a near-miss the SEO
  Watchdog flagged this week (mentioned twice on-site, no proper guide),
  squarely in-season. Forager-shaped, not re-pitched here as content; one
  for next week's run to pick up.
- Rhubarb/bulb/chicory forcing, the hosepipe-ban family (8, 12, 16), the
  bonfire-hedgehog family (past its window), the frost-countdown family,
  the storage family, and the growing seed-season cluster (92, 98, 99,
  110, 111, 113, 114) all still await a single Bench session. Card 24's
  overlap with 18/21/37, card 110/92's overlap, card 112's overlap with
  the bare-root family — all still undecided. Companion-planting
  playground — still parked. F1/heirloom affiliate-conflict check — still
  untested.
- **Cards 119–121 (new this week):** Big Garden Birdwatch tie-in, a
  weekend-weather timing tool for it, snowdrops-in-the-green — the 20
  December Forager run, three clean pitches, no overlap with the board.
