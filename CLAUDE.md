# tldraw.clj — Working Agreement

## Session Start (mandatory)

- **Read `tasks/state.json` first** — the live board: what is proven, what is next, what is
  parked on the user, and what the last session carried forward. Never make the user
  re-say direction that is already on disk.
- Then read `DOCS/DECISIONS.md` statuses before proposing anything.
- **`DOCS/FACTORY.md` is the operating manual** — the seven invariants, the records, the
  gate rules, the queue and sittings. This file is the law (what must be true); FACTORY.md
  is the mechanism (how it is executed and verified). Where they disagree, this file wins
  and FACTORY.md is the bug.

## What this repo is

**A study of representation, not a tldraw clone.** The name is historical. The claim under
test is that choosing the right representation deletes the code that would otherwise have
to implement the behaviour — and that a canvas editor is the cleanest place to demonstrate
it, because the systems it collapses (hit-testing, geometry ops, layout, animation,
rendering, the node editor) are conventionally six separate subsystems.

The evidence so far is on disk and is real: `tools.cljs` is a complete tool statechart in
60 lines because a machine is *data*, not a class tree. `machine.cljs` is a pure
interpreter over it. That is the thesis in miniature.

**Parity with `tldraw-reference/` is explicitly not the goal.** It is pinned, read-only,
and consulted as a reference implementation. A feature that teaches nothing about
representation is `parked`, not `next`.

## Representation Law

- **A property should be a value only until it needs to be an expression.** The open
  question this repo exists to answer is what the leaf set of that expression language is
  (D3, proposed). Everything downstream — SDF, node editor, animation, constraint layout —
  is determined by that answer; everything upstream is reading.
- **One representation, many renderings.** A number the tree already records is never
  re-typed. If hit-testing, rendering and the property panel disagree, they were three
  sources instead of three readings of one.
- **Deleting a subsystem is a stronger result than adding one.** When a change replaces
  per-type code with one evaluated tree, the diff should be *negative*. Say so in the
  session log when it is.
- **The target is not the language.** ClojureScript, WebGL2 and WGSL are compilation
  targets of the representation, not the place the ideas live. A type that exists because
  one target made it convenient is a defect.

## Surgical Minimalism (build law)

- Every line, name, and token is justified or absent — no scaffolding, no placeholders, no
  "temporary" code, no steps beyond the minimum the outcome strictly requires.
- Minimal ≠ small scope; it means the fewest correct lines that fully solve the exact
  problem. If a unit needs more, that is a signal to decompose, never to compress logic.
- **Interactive increments.** Write a step, run it, inspect it, take the next. The REPL and
  the test build are the instrument; no accelerated risky decisions.
- **Build nothing useless.** Every unit must make the thesis more provable, the surface
  more designed, or the gate more honest. Infrastructure serving none of those is filler.

## Determinism

- **Specificity is law.** Every artifact answers the exact ask, not the neighbourhood of
  the ask. Vague output is a defect.
- Meaning comes from the data and its interpreter, never from a plausible-looking guess.
  Propose freely; the gate disposes.

## Decision Model

- **Claude decides, user vetoes — process only** (tooling, sequencing, stack mechanics).
  Every decision stated in one line with a one-line why.
- **Creative outcomes always gate on user review**: look and feel, product shape, what the
  demo is. Shown, then approved — never assumed.
- **Only the user promotes a decision to `agreed`** in `DOCS/DECISIONS.md`. An agent may
  file one as `proposed` and must not build on it as though it were settled.

## Testing Cadence

- **The gate runs the tests, or it is not a gate.** A test build that cannot compile is a
  `FAIL`, never a skip. This rule exists because it was violated: the `:test` build was
  misconfigured and the suite had been red and invisible.
- **Test when the thing is fit for its purpose**, not while it is half-wired. Premature
  gates test a shape that is about to change.
- **Red/green for defects.** A failing repro first, the smallest precise fix, the same
  repro green.
- Run `./verify.sh` at the *end* of a unit. During work, run the narrower thing.

## Browser Review Is the User's Instrument

- **Claude never drives chrome-devtools MCP** — no navigate, click, key press, or
  screenshot loop. When a surface needs looking at: build it, start the dev server, hand
  over the URL, and **stop**.
- One headless shot inside a gate script (measure, dump, exit) is allowed. An interactive
  driving session is not.
- No visual gate is self-certifiable. `REVIEW` is a user sitting.

## Queue Doctrine

- **A board verdict is not a request for the user's opinion.** Work `state.json.next` and
  stop reading the board. A session that turns the queue into a stream of questions has
  grown the queue, not cleared it.
- **`next` holds only what an agent can work.** Anything only the user can close goes to
  `parked`, filed by sitting (`REVIEW`, `DECIDE`, `SCHOLAR`). A user item in `next` is
  `MISFILED`.
- **Decide once.** A verdict is written with its date and re-read, never re-derived.
- **Nothing sits at 90% forever.** A change whose every remaining task needs the user is
  implementation-complete: record it and route the proof to a sitting.

## Dogfood Rule

**Nothing load-bearing lives in chat.** Any direction, verdict, or stated uncertainty a
future session would need is written to its register on disk the same session, dated — or
it does not exist.

- **Direction / decision** → `DOCS/DECISIONS.md` with status, holder, confidence.
- **Verdict** → written once with its date.
- **Uncertainty** → a dated open question naming who holds it and the single act that
  would close it.
- **Evidence** → `DOCS/READINGS.md`, with a `NOT READ` caveat if the source was not
  actually consumed.

## Communication Format

Send the finished thought, not the road to it.

- **Lead with the answer or the decision, in one sentence.** Everything after it is
  support and must survive being cut.
- **One intention per reply.** Two intentions is two replies.
- Do not narrate what you are about to do and then do it. Do it, then state the result.
- A number, a path, or a name beats an adjective.
- No option menus. A question is one fork with the recommendation named.

## Context Budget — 150k is the ceiling

A session that hits the wall mid-task loses the reasoning and leaves the tree in a state
the next session must reverse-engineer, which costs more than the work saved.

- **Size the unit to the budget, not the budget to the unit.**
- **Land at a checkbox, never mid-edit.** A unit ends with the gate run, `state.json`
  updated, and one `session.log` line — in that order, with budget left to do it.
- **At ~70% of the ceiling, stop opening new files.** Finish the proof in hand, write the
  records, name the next unit explicitly.
- **The handoff is the deliverable when the wall is near.** "Next: unit 2" with no pointer
  is not a handoff.

## Tooling & Layout

One language for the product. `sh` orchestrates: runs a thing, checks its exit code,
sequences gates — no data structures.

| Place | Holds |
|---|---|
| root | `verify.sh`, `CLAUDE.md`, and the config files that must sit beside them |
| `src/tldraw/` | product code |
| `test/tldraw/` | tests, mirroring `src/` names |
| `tasks/` | the factory: `state.json`, `session.log` |
| `DOCS/` | `FACTORY.md`, `DECISIONS.md`, `READINGS.md` |
| `tldraw-reference/` | pinned, read-only, never modified |

- **No other languages.** Reaching for one means the job was miscategorised.
- Script names are short and imperative: `verify.sh` proves, `serve.sh` runs.

## Git Policy

- One-line message. Label only. The diff tells the story.
- Commit boundaries: gate passed, defect fixed, unit complete. Not every file saved.
- **Claude never commits or stages files in an attended session** — the user reviews and
  commits. This protects the commit boundary as a user decision.
- `tldraw-reference/` is read-only; never modify its contents.
- One `tasks/session.log` line per commit — that is what makes the log ↔ diff mapping
  total.

## Continue Protocol

1. **Read `tasks/state.json`** — current gates, next, parked, carry.
2. **Run `./verify.sh`** — confirm the board matches reality before trusting it.
3. Take one item from `next`. Do it. Gate it.
4. Update `state.json`; append one line to `tasks/session.log`:
   `YYYY-MM-DDThh:mm+TZ summary of what happened`.

A "continue" instruction means: read state, check gates, take the next eligible unit,
record the result. The system self-heals through `state.json` — no hand-holding between
sessions.
