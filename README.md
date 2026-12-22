<p align="center">
  <img src="icon.svg" width="112" height="112" alt="VERI Spine icon">
</p>

<h1 align="center">VERI Spine</h1>

<p align="center">
  <strong>The white-model spine for AI-built interfaces.</strong><br>
  Pre-written UI building blocks with locked capacity — assemble, don't guess.
</p>

<p align="center">
  <a href="https://github.com/NULLNODE8/veri-spine/stargazers"><img src="https://img.shields.io/github/stars/NULLNODE8/veri-spine?style=flat&color=1E4D35" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/blocks-662-1E4D35" alt="662 blocks">
  <img src="https://img.shields.io/badge/mothers-74%2F74-76A688" alt="74 of 74 mothers">
  <img src="https://img.shields.io/badge/node-%3E%3D18-76A688" alt="Node.js 18 or later">
  <img src="https://img.shields.io/badge/dependencies-0-1E4D35" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/license-TBD-lightgrey" alt="License to be decided">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#whats-inside">What's inside</a> ·
  <a href="#cli-reference">CLI</a> ·
  <a href="#faq">FAQ</a>
</p>


<p align="center">
  <img src="examples/intro-en.webp" width="720" alt="VERI Spine intro: spine assembly, overflow, 662 blocks, capacity limits, nodeRef, token reskin">
</p>

---

**VERI Spine** is a registry of **662 pre-written UI building blocks** —
page skeletons, effects, scene carriers, and the node grammar that ties
them together. Every block declares its slots, states, typed data fields,
and **how much it can hold**. Programs (and AI agents) don't invent
components on the fly; they assemble them from the registry.

> **White model first, style second.** Structure is decided by the blocks.
> Looks are decided by tokens. The white model sets the floor — complete,
> aligned, no overflow. Style and taste set the ceiling.

One registry can serve many renderers: a website builder, a scene player,
and an effects preview all read the same definitions. Change a block once,
every consumer stays in sync. *VERI* comes from *Veritate* (Latin
*veritas*, "truth") — one source of truth, shaped like a spine.

By [**NULLNODE8**](https://github.com/NULLNODE8).

## Quick start

No dependencies. Node.js ≥ 18 only.

```bash
git clone https://github.com/NULLNODE8/veri-spine.git
cd veri-spine

node veri.mjs stats            # count check + coverage
node veri.mjs list mother      # the 74 mother nodes
node veri.mjs get web:shop-grid  # inspect one block
node test.mjs                  # full test suite (79 checks)
```

That's it. If `stats` prints `662` implemented blocks and `test.mjs`
passes, you're in.

Prefer a visual? Open [`examples/canvas.html`](examples/canvas.html) in a
browser — capacity tiers, nodeRef checking, and FX intensity, all
interactive, zero build step.

## Why

Most UI code fails the same way: a component written for 6 items gets fed
60, states are invented on the fly, and every page re-guesses spacing,
type sizes, and overflow behavior. AI-generated UI makes this worse —
plausible-looking structure with no contract underneath.

VERI Spine moves those decisions into the block definition, where they
are written once, measured, and enforced by a gate:

- 🧱 **Capacity is locked.** Every block declares sweet / soft / hard
  tiers. Past soft, the gate warns. Past hard, it blocks — and names the
  bigger block to use instead (`escalateTo`).
- 🔀 **States are complete.** Empty, loading, error, sold-out,
  limit-reached — declared up front, not discovered in production.
- 🎨 **Style is a token layer.** Re-skinning swaps tokens; it never
  touches structure. Restyle a whole product without re-laying-out a page.
- 🔗 **One reference syntax.** Everything is a typed UID (`node:card`,
  `fx:fx-spring`, `web:shop-grid`). Bare ids and mix-ups are rejected;
  1,547/1,547 references resolve with zero dangling.
- 📏 **Evidence is graded.** Every parameter is labeled E1–E4 (ruling /
  design-system spec / per-item measurement / induction).
  Non-E4 coverage: **554/582 = 95.2%**. The rest is honestly marked,
  not hidden.

## What's inside

| Domain | Count | What it is |
|---|---:|---|
| Web skeletons | 183 | Page sections & components — cards, grids, drawers, tables… |
| Effects | 185 | Motion blocks — entrance, press, reveal, ceremony… |
| Nodes | 195 | Mother nodes, slots, variants — the grammar itself |
| Scene skeletons | 19 | Timed scene carriers for narrative playback |
| Prepared → implemented | 80 | 24 formerly-reserved mothers + 56 blueprints, now built |
| **Total implemented** | **662** | 582 core + 80 · zero empty mothers (74/74) |

Layered on the same registry:

- **74 mother nodes** (36 skeleton + 38 effect) — every block hangs off a
  mother; variants declare only their differences.
- **31 effect mothers** — all motion reduces to simple FX with an
  intensity parameter. Rhythm is a formula, never a hard-coded
  millisecond.
- **645 formulas** — easing / spring / rhythm expressions as nodes.
- **61 recipe bases** (236 recipes) — ordered, timed compositions;
  variants are generated on site from base + formula + rhythm.

## Capacity in three tiers

Overflow prevention, borrowed mechanism, measured values. Every block
declares:

```jsonc
"capacity": {
  "axis": "item",              // item | row | col | cell | line
  "sweet": 3,                  // best-looking load
  "soft": 12,                  // still fine — gate warns past this
  "hard": 24,                  // ceiling — gate blocks past this
  "escalateTo": ["web:ledger-list", "web:data-table"],
  "density": { "soft": 10, "hard": 32, "unit": "chars/item" },
  "stressDoc": "stress/stress-wall.html#web:shop-grid"
}
```

- Past **soft**: warning, naming the block and the overflow.
- Past **hard**: blocked, with `escalateTo` naming the block to use.
- Every capacity claim ships a **stress sample** — the ceiling, rendered
  in [`stress/stress-wall.html`](stress/stress-wall.html).
- Web tiers were measured per block (183/183, headless Chrome, two
  viewports). Thresholds are declared, not hidden.

## nodeRef — one way to reference anything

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

## Usage

### CLI

```bash
node veri.mjs stats --json              # counts, coverage, capacity tiers
node veri.mjs list mother --json        # 74 mothers
node veri.mjs list implemented --json   # all 662 blocks
node veri.mjs get web:shop-grid --json  # slots, states, capacity, escalateTo
node veri.mjs validate --json           # contract v2.3 gate check
node veri.mjs example                   # copy-pasteable examples
```

### As a library

```js
import { DEFINITIONS, registrySummary } from './index.mjs';

console.log(registrySummary());
// { skeletons: 183, effects: 185, templates: 6, palettes: 46, fonts: 4, nodes: 195 }

const grid = DEFINITIONS.find(d => d.uid === 'web:shop-grid');
console.log(grid.capacity.sweet, grid.capacity.soft, grid.capacity.hard);
// 3 12 24
console.log(grid.capacity.escalateTo);
// [ 'web:ledger-list', 'web:data-table' ]
```

### Adopting it in an existing program

1. **Inventory** the program's components.
2. **Register** each as a white model (slots / states / capacity tiers /
   escalateTo / stress sample). Existing blocks are reused; only gaps
   are added. The spine itself is never rewritten by an adopter.
3. **Assemble** the program from registry blocks; the gate rejects
   unregistered components and over-capacity usage.
4. **Style** by swapping tokens only.

Field results: two existing programs (19 and 14 blocks) were adopted
this way with zero feature loss — assembly, not rewrite.

## CLI reference

| Command | What it does |
|---|---|
| `veri stats [--json]` | Count reconciliation, white-model coverage, capacity tiers |
| `veri list [web\|fx\|node\|scene\|mother\|prepared\|implemented] [--json]` | List definitions by domain |
| `veri get <uid\|id\|canonicalId> [--json]` | Inspect one block (aliases resolve) |
| `veri coverage [--json]` | CLI coverage checklist |
| `veri validate [--json]` | Contract v2.3 validation + gate bad-example checks |
| `veri example [--json]` | Copy-pasteable examples |
| `veri help [--json]` | Help |

Exit codes: `0` ok · `1` check failed / not found · `2` usage error.
All commands support `--json`, so agents can consume the registry
directly.

## Project layout

```
veri-spine/
├── icon.svg              # spine mark
├── veri.mjs              # CLI entry
├── index.mjs             # library entry
├── definitions.mjs       # 582 core definitions (single source of truth)
├── contract.mjs          # white-model contract v2.3 + gate
├── capacity.mjs          # three-tier capacity + measured values
├── prepared.mjs          # 80 prepared → implemented blocks
├── formula-nodes.mjs     # 645 formulas
├── fx81-nodes.mjs        # 31 effect mothers
├── recipes-recipes.mjs   # 61 recipe bases / 236 recipes
├── web/                  # web registry
├── scene/                # scene skeletons
├── render/               # per-item renderers (368 items)
├── stress/               # ceiling samples, rendered
├── examples/canvas.html  # interactive demo, zero build
└── test.mjs              # 79 checks
```

Definitions carry no render code, no CSS, no hex colors — structure only.
Renderers consume definitions; tokens carry the looks.

## FAQ

**Is this a component library like shadcn or MUI?**
No. Those ship styled components. VERI Spine ships the *contract*
underneath — slots, states, capacity, evidence — that any renderer or
style layer can sit on. Think spine, not skin.

**Why "white model"?**
Like an architectural white model: form and proportion decided before
materials and color. If the white model is right, styling is a token
swap. If it's wrong, no amount of styling saves it.

**Can an AI agent use this directly?**
Yes — that's the point. The CLI is fully `--json`, references are typed
UIDs the gate can verify, and capacity violations fail loudly with a
named alternative instead of silently overflowing.

**What if my content doesn't fit a block?**
That's information, not an error to paper over. Either the content gets
cut, or `escalateTo` points you at the block that fits. Filling past the
ceiling is exactly the failure mode this prevents.

**Is it production-ready?**
The registry, contract, and gate are complete and tested (79/79).
Per-item render refinement is ongoing, and taste is judged by a human,
not the test suite. See honest limits below.

## Honest limits

- Per-item render refinement is ongoing; some effects are mother-level
  approximations, labeled as such.
- Capacity ceilings for ~160 blocks still rest on induction (E4),
  queued for real-site measurement.
- Passing tests means the floor holds — not that it looks good.
  Taste stays a human call.
- Real-device / iOS Safari verification pending.

## Contributing

Issues and pull requests are welcome. Two house rules:

1. **Evidence or label it.** New parameters need a source and an E1–E4
   grade. Induction is fine — pretending it isn't, isn't.
2. **Capacity ships with proof.** A new block needs three tiers,
   an `escalateTo`, and a stress sample. No ceiling claim without
   the ceiling rendered.

Run `node test.mjs` before opening a PR; keep it at 79/79 (or grow it).

## License

TBD — not yet chosen. Until a license file lands, all rights reserved.

---

<p align="center">
  <sub>Built by <a href="https://github.com/NULLNODE8">NULLNODE8</a> ·
  White model first, style second.</sub>
</p>
