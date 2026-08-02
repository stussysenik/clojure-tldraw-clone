# The Factory

How this repo is built. Read this to operate it, audit it, or pick it up cold.

`CLAUDE.md` is the law — what must be true. This file is the mechanism — how the law is
executed and how to verify it was. Where the two disagree, `CLAUDE.md` wins and this file
is the bug.

Adapted from `~/Desktop/valoric/DOCS/FACTORY.md`. Valoric runs four roles, six records and
an unattended night runner because it is a compiler at wave 4. This repo is ~1k LOC and
one person. What was ported is the **seven invariants** below; what was dropped
(scholar/teacher/student separation, the night runner, waves, cost accounting) was dropped
deliberately, and re-adding any of it is a decision, not a commit.

## The one-paragraph version

Work happens in units. A unit reads `tasks/state.json`, takes one item from `next`, does
it, proves it with a gate that exits non-zero, writes the result back to disk, and ends.
Nothing load-bearing lives in a conversation. The next session — human or agent, hours or
weeks later — resumes from files alone.

## The seven invariants

These are the whole pattern. Everything else in this file is instantiation.

1. **Disk is the only memory.** Every pass writes before it ends. Conversation history is
   assumed lost between all sessions, attended included.
2. **A gate is a script that exits non-zero**, never a sentence that says "done."
   `verify.sh` is the cumulative gate.
3. **Gates print what they did *not* prove.** A green gate that implies more than it
   tested is worth less than a red one that is honest. See the `NOT PROVEN` block in
   `verify.sh` — it is not decoration, it is the record.
4. **`next` holds only what an agent can close.** Anything needing the user is filed in
   `parked` by **sitting** — the one occasion that closes it. A user item standing in
   `next` is `MISFILED`.
5. **A verdict is written once with its date and re-read**, never re-derived. Re-asking a
   settled question costs the user twice: once to answer, once to notice it was already
   answered.
6. **No visual gate is self-certified.** An agent may build the surface, serve it, and
   stop. It never asserts that it looks right.
7. **One commit per unit, one `session.log` line per commit.** That is what makes
   narrative ↔ diff bidirectional with no index to maintain.

## The records

Three files carry the story, plus two that only exist when they have content.

| Record | Answers | Written by |
|---|---|---|
| `tasks/state.json` | Where the build stands right now | every pass |
| `tasks/session.log` | What happened, in order | every pass |
| `DOCS/DECISIONS.md` | Who decided what, when, at what confidence | any pass; **only the user** promotes to `agreed` |
| `DOCS/READINGS.md` | What evidence a claim rests on | any pass; caveat line if the source was not consumed |
| `openspec/changes/*/` | What exactly gets built — only once a change needs more than one unit | any pass |

Plus git: one commit per completed unit, and the diff is the proof.

### The trace

Any line of code answers "why do you exist?" by walking backwards:

```
line of code
  → the unit in tasks/session.log that added it
  → the state.json next[] item that unit took
  → the DECISIONS.md entry that item cites
  → the READINGS.md entry that decision rests on
  → the source itself
```

And forwards, from any commit:

```
git show <sha> -- tasks/session.log        → the one-line narrative of that commit
git log -S"<phrase>" -- tasks/session.log  → the commit that phrase describes
```

**A claim with no reachable source is a defect**, not a style problem. `READINGS.md`
entries carry an explicit `NOT READ` caveat when the source was not actually consumed. An
honest gap is a record; a confident gap is a lie.

## The roles

Two, not four. They are still never mixed inside one unit.

**Author** — reads, specs, implements, gates, records. Valoric splits this into scholar,
teacher and student because its specs must be implementable by a model that never saw the
conversation. At this size the split costs more than it buys — but the *rule* it protects
survives: a unit either decides what to build or builds it, never both in the same breath.
When a unit discovers mid-implementation that the shape is wrong, it stops and files a
`next` item; it does not improvise a new design under the guise of finishing.

**User** — holds product shape, look and feel, and every one-way door. Promotes decisions
to `agreed`. Runs the live visual review. Commits and merges.

## The loop

Attended only. There is no night runner here, and inventing one before there is a queue
worth running unattended is the scaffolding `CLAUDE.md` forbids. If it is ever added, it
attaches at `tasks/` and must refuse to run outside a `night/*` branch.

```sh
cat tasks/state.json     # what's next
./verify.sh              # what's proven, and what isn't
git log --oneline
```

A unit ends with: gate run, `state.json` updated, one `session.log` line appended — in
that order, with budget left to do it.

## Gates

`verify.sh` is the cumulative suite. Two rules keep it honest:

- **A gate that only passes because a sentence exists is a defective gate.** Fix the gate
  before the surface.
- **Gates print their own gaps.** `verify.sh` currently prints four, including that
  `clj-kondo` is not installed and that hit-testing is AABB-only. Those lines are the
  reason the board can be trusted.

Results are recorded in `state.json.gates` with the number that proved them.

### The queue and the sittings

`state.json` carries two lists and they are not the same kind of thing.

- **`next`** is the work queue: only units an agent can actually close. A session reads
  it, takes one, and ends. It is never a place to leave a question.
- **`parked`** is what is open to the user, filed by **sitting** — the one occasion that
  can close it. The registry is closed:
  - `REVIEW` — the user's eyes on a served surface
  - `DECIDE` — a `DECISIONS.md` promotion
  - `SCHOLAR` — sources a human must consume

`DEVICE` from valoric is omitted: this repo has no built binary. Adding a fourth sitting
is a decision, like a script name.

## Standing bars

- **Representation over machinery.** The thesis of this repo is that the right
  representation deletes the code that would otherwise implement the behaviour. A change
  that adds a subsystem where a better representation would have removed one is off-thesis
  even if it works.
- **Surgical minimalism.** Every line justified or absent. No placeholders, no "temporary"
  code, no steps beyond what the outcome strictly requires.
- **Parity is not the goal.** `tldraw-reference/` is pinned, read-only, and consulted —
  never a checklist to catch up to. Features that teach nothing about representation
  belong in `parked`, permanently if need be.

## Failure modes this system is built against

| Failure | The mechanism that prevents it |
|---|---|
| Work lost when a session ends or compacts | Every unit is resumable from disk alone |
| A decision quietly reversed | `DECISIONS.md` status, user-only promotion to `agreed` |
| A confident claim with no source | `READINGS.md` citation requirement + `NOT READ` caveats |
| A green board that doesn't match reality | `verify.sh` is the board's source; gates print their gaps |
| A test suite that is red and nobody knows | The gate compiles *and runs* tests; a build that cannot run them is a `FAIL`, not a skip |
| A 200-file diff nobody can review | One commit per unit, one `session.log` line per commit |
| An agent asserting the face looks right | No visual gate is self-certifiable |
| A queue that grows into a stream of questions | `next` holds only agent-workable units; user items are `MISFILED` |
| The same verdict re-derived every session | Verdicts written to disk with a date and re-read |
| Ported ceremony nobody needs | What was dropped from valoric is named above; re-adding it is a decision |
