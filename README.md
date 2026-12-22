# VERI Spine — the white-model spine

<p align="center"><img src="icon.svg" width="96" height="96" alt="VERI Spine icon"></p>

**English** · [繁體中文](README.zh-TW.md)

> VERI (Veritate, Latin *veritas* — "truth") is a registry of pre-written
> UI building blocks with locked capacity, complete states, and typed data
> fields. Programs don't invent components; they assemble them from VERI.
> White model first, style second: structure is decided by the blocks,
> looks are decided by tokens.

VERI is a single source of truth for any program that renders UI:
a website builder, a scene player, and an effects preview can all read
the same registry. One definition, many renderers. Change a block once,
every consumer stays in sync.

By **NULLNODE8**.

## Why

Most UI code fails the same way: a component written for 6 items gets fed
60, states are invented on the fly, and every page re-guesses spacing,
type sizes, and overflow behavior. VERI moves those decisions into the
block definition, where they are written once, measured, and enforced:

- **Capacity is locked.** Every block declares how much it can hold.
  Over the limit, the gate stops you and names the block to use instead.
- **States are complete.** Empty, loading, error, sold-out, limit-reached —
  declared up front, not discovered in production.
- **Style is a token layer.** Re-skinning swaps tokens; it never touches
  structure. The white model sets the floor (complete, aligned, no
  overflow); style and taste set the ceiling.

## What's inside — 662 blocks

| Domain | Count | What it is |
|---|---:|---|
| Web skeletons | 183 | Page sections & components (cards, grids, drawers, tables…) |
| Effects | 185 | Motion blocks (entrance, press, reveal, ceremony…) |
| Nodes | 195 | Mother nodes, slots, variants — the grammar itself |
| Scene skeletons | 19 | Timed scene carriers for narrative playback |
| Prepared → implemented | 80 | Formerly-reserved mothers (24) + blueprints (56), now built |
| **Total implemented** | **662** | 582 core + 80, zero reserved-but-empty mothers (74/74) |

Plus, layered on top of the same registry:

- **74 mother nodes** (36 skeleton + 38 effect) — every block hangs off a
  mother; variants only declare their differences.
- **31 effect mothers** — all motion reduces to simple FX with an
  intensity parameter; rhythm is a formula, never a hard-coded millisecond.
- **645 formulas** — easing/spring/rhythm expressions as nodes.
- **61 recipe bases** (236 recipes total) — ordered, timed compositions;
  variants are generated on site from base + formula + rhythm.
- **Evidence grading** — every parameter is labeled E1–E4
  (ruling / design-system spec / per-item measurement / induction).
  Non-E4 coverage is **554/582 = 95.2%**, and the rest is honestly marked.

## Capacity in three tiers — overflow prevention

Borrowed mechanism, measured values. Every block declares:

```jsonc
"capacity": {
  "axis": "item",              // item | row | col | cell | line
  "sweet": 3,                  // best-looking load
  "soft": 12,                  // still fine — gate warns past this
  "hard": 24,                  // ceiling — gate blocks past this
  "escalateTo": ["web:ledger-list", "web:data-table"],
  "density": { "soft": 24, "hard": 48, "unit": "chars/item" },
  "stressDoc": "stress/stress-wall.html#web:shop-grid"
}
```

- Past **soft**: warning, naming the block and the overflow.
- Past **hard**: blocked, with `escalateTo` naming the bigger block to use.
- Every capacity claim ships a **stress sample** — the ceiling, rendered.
- Web tiers were measured per block (183/183, headless Chrome, two
  viewports); thresholds are declared, not hidden.

## nodeRef — one way to reference anything

References are always typed UIDs. Bare ids and mother/id mix-ups are
rejected by the gate (1,547/1,547 references resolve, zero dangling):

```
node:<mother-id>          a mother node        e.g. node:card
fx:<effect-id>            an effect mother     e.g. fx:fx-spring
node:recipe-<id>          a recipe base        e.g. node:recipe-boss-smite
node:formula-<id>         a formula            e.g. node:formula-bounce-decay
web:<id> / scene:<id>     domain blocks        e.g. web:shop-grid
```

Effects stay simple: pick the simplest FX mother, pull **intensity**,
apply a **rhythm formula**. Complexity lives in composition, not in
one-off effect code.

## Quick start

No dependencies. Node.js only.

```bash
# count check + white-model coverage + capacity tiers
node veri.mjs stats --json

# list the 74 mothers / all implemented blocks
node veri.mjs list mother --json
node veri.mjs list implemented --json

# inspect one block (slots, states, capacity tiers, escalateTo)
node veri.mjs get web:shop-grid --json

# validate the whole registry against the contract (v2.3)
node veri.mjs validate --json

# copy-pasteable examples
node veri.mjs example

# full test suite
node test.mjs
```

Exit codes: `0` ok · `1` check failed / not found · `2` usage error.
All commands support `--json`.

## How a program adopts VERI

1. **Inventory** the program's components.
2. **Register** each as a white model (slots / states / capacity tiers /
   escalateTo / stress sample) — existing blocks are reused, only gaps
   are added. VERI itself is never rewritten by an adopter.
3. **Assemble** the program from registry blocks; the gate rejects
   unregistered components and over-capacity usage.
4. **Style** by swapping tokens only.

Field results: two existing programs (19 and 14 blocks) were adopted
this way with zero feature loss — assembly, not rewrite.

## Honest limits

- Per-item render refinement is ongoing; some effects are mother-level
  approximations, labeled as such.
- Capacity ceilings for ~160 blocks still rest on induction (E4),
  queued for real-site measurement.
- Taste is judged by a human, not by the test suite. Passing tests
  means the floor holds — not that it looks good.
- Real-device / iOS Safari verification pending.

## License

TBD — not yet chosen. Until a license file lands, all rights reserved.
