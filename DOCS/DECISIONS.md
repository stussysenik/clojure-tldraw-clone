# Decisions

One row per decision. Status is `proposed` until **the user** promotes it to `agreed` —
no agent may promote, and no agent may build on a `proposed` row as though it were settled.

Confidence is the holder's, at the time of writing, and is not updated silently: a changed
confidence is a new dated line.

| # | Date | Status | Holder | Conf | Decision |
|---|---|---|---|---|---|
| D1 | 2026-07-31 | agreed | user | — | The factory pattern (`CLAUDE.md` law / `FACTORY.md` mechanism / `tasks/state.json` board) is ported from valoric into this repo. |
| D2 | 2026-07-31 | proposed | claude | 0.8 | This repo is a **study of representation**, not a tldraw clone. Parity with `tldraw-reference/` is explicitly not a goal; features that teach nothing about representation are parked. |
| D3 | 2026-07-31 | proposed | claude | 0.7 | The research terminates on one question — **what is the leaf set of the expression language?** — and the cheapest instrument that answers it is a one-property spike (`:w` as an `Expr`), not more reading. |
| D4 | 2026-07-31 | proposed | claude | 0.6 | **SDF is the representation that collapses hit-testing, boolean ops and rendering into one evaluated tree.** Today those are three systems (and hit-testing does not exist beyond AABB). Untested — D3 gates it. |
| D5 | 2026-07-31 | proposed | claude | 0.75 | **WebGL2 first, WGSL second, off the same AST.** WebGPU is Safari 26+ / Chrome 113+ but Firefox 141 is Windows-only with no Linux or Android support (MDN BCD, checked 2026-07-31), so a WebGL2 path is required regardless — and the second backend doubles as the proof that the representation is target-independent. |
| D6 | 2026-07-31 | proposed | claude | 0.9 | The **CPU/GPU agreement gate** — the same expression evaluated on both, agreeing to within epsilon on a sampled grid — is the repo's central gate, because it turns "the representation is target-independent" from a belief into a number that goes red. |
| D7 | 2026-07-31 | agreed | claude | — | Four of valoric's factory mechanisms are **deliberately not ported**: the scholar/teacher/student split, the night runner, waves, and cost accounting. Re-adding any is a decision, not a commit. Reason: at ~1k LOC they cost more than they buy. |

## Open questions

A dated "IDK" naming who holds it and the single act that would close it.

| # | Date | Holder | Question | The one act that closes it |
|---|---|---|---|---|
| Q1 | 2026-07-31 | user | Is D2's reframing right — is this repo the representation study, or does the user want an actual tldraw clone? | The user promotes or vetoes D2. |
| Q2 | 2026-07-31 | claude | Are the 14 test failures a broken implementation or stale tests written against an older shape? | Unit 1: read the assertions against the current source and classify each. |
| Q3 | 2026-07-31 | user | Does the demo want to be a standalone artifact, or does it stay inside this repo? | The user decides after the `:w` spike lands and there is something to look at. |
