# Readings

Evidence a claim rests on. Each entry: **source**, **mechanism-level takeaway**,
**spec-impact**.

**A claim with no reachable source is a defect.** An entry whose source was not actually
consumed carries an explicit `NOT READ` caveat. An honest gap is a record; a confident gap
is a lie. The queue below is filed as `SCHOLAR` in `tasks/state.json` — sources a human
must consume — because none of it has been read yet.

---

### R1 — Apparatus (Toby Schachman)

- **Source:** `aprt.us` — a canvas editor where every property is an expression that can
  reference other properties.
- **Takeaway:** `NOT READ` — believed to be the closest existing artifact to D3 (every
  property an AST inside a direct-manipulation editor), including the UI problem of
  *editing* an expression by dragging.
- **Spec-impact:** would inform the leaf set (D3) and the property-panel design. Until
  read, D3's confidence stays at 0.7.

### R2 — Fidget / libfive, and Keeter, *Massively Parallel Rendering of Complex Closed-Form Implicit Surfaces* (SIGGRAPH 2020)

- **Source:** Matt Keeter — the paper plus the two implementations (libfive C++, Fidget Rust).
- **Takeaway:** `NOT READ` — believed to establish interval/affine arithmetic over the
  expression tree as the mechanism that makes SDF evaluation real-time: evaluate over a
  *region*, prune subtrees that cannot affect it, recurse.
- **Spec-impact:** the acceleration structure for D4. Also the reference for what a
  production SDF leaf set actually contains.

### R3 — Blender geometry nodes / Houdini VOPs

- **Source:** the shipping node languages of both tools.
- **Takeaway:** `NOT READ` — the industrial answer to D3's question: which primitives a
  node language actually needs after years of production pressure.
- **Spec-impact:** a sanity check on any leaf set this repo invents. Inventing before
  reading these is how the set ends up both too large and missing something.

### R4 — elm-ui

- **Source:** the Elm layout library.
- **Takeaway:** `NOT READ` — layout as typed values rather than CSS; the "Elm-like
  interface" idea in its structural form rather than just the update loop.
- **Spec-impact:** relevant if layout properties become expressions alongside geometry.

### R5 — Sketchpad (Sutherland, 1963)

- **Source:** the thesis / the 1963 demo film.
- **Takeaway:** `NOT READ` — constraints as first-class objects in a drawing editor,
  before constraints became second-class everywhere else.
- **Spec-impact:** prior art for `[:ref other-shape :w]` as a constraint. Historical, but
  it is the origin of the idea and worth citing correctly.

### R6 — WebGPU browser support

- **Source:** MDN Browser Compatibility Data, key `api.GPU`, retrieved 2026-07-31.
- **Takeaway:** **READ.** Chrome/Edge 113+ (full Linux only since 144); Safari and Safari
  iOS 26 (2025-09-15); Firefox 141 is **Windows-only**, partial on Apple silicon, and has
  no Linux or Android support; Firefox for Android is `false`.
- **Spec-impact:** D5 — a WebGL2 path is required, not optional. This is the one entry
  here that was actually verified.
