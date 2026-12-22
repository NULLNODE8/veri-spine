<p align="center">
  <img src="icon.svg" width="112" height="112" alt="VERI Spine icon">
</p>

<h1 align="center">VERI Spine</h1>

<p align="center">
  <strong>The white-model spine for AI-built interfaces.</strong><br>
  662 pre-written UI building blocks with locked capacity, complete states, and typed references — assemble, don't guess.
</p>

<p align="center">
  <a href="https://github.com/NULLNODE8/veri-spine/stargazers"><img src="https://img.shields.io/github/stars/NULLNODE8/veri-spine?style=flat&color=1E4D35" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/tests-79%2F79%20passing-1E4D35" alt="79 of 79 tests passing">
  <img src="https://img.shields.io/badge/blocks-662-1E4D35" alt="662 blocks">
  <img src="https://img.shields.io/badge/mothers-74%2F74-76A688" alt="74 of 74 mothers">
  <img src="https://img.shields.io/badge/node-%3E%3D18-76A688" alt="Node.js 18 or later">
  <img src="https://img.shields.io/badge/dependencies-0-1E4D35" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/license-TBD-lightgrey" alt="License to be decided">
</p>

<p align="center">
  <a href="https://nullnode8.github.io/veri-spine/examples/canvas.html"><img src="https://img.shields.io/badge/▶%20Live%20Interactive%20Demo-Open%20Canvas-1E4D35?style=for-the-badge" alt="Live Interactive Demo"></a>
  &nbsp;
  <a href="https://nullnode8.github.io/veri-spine/stress/stress-wall.html"><img src="https://img.shields.io/badge/🧱%20Stress%20Wall-662%20Ceiling%20Proofs-76A688?style=for-the-badge" alt="Stress Wall"></a>
</p>

<p align="center">
  <strong>English</strong> · <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#see-the-gate-in-action">Gate in action</a> ·
  <a href="#whats-inside">What's inside</a> ·
  <a href="#cli-reference">CLI</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <img src="examples/intro-en.webp" width="760" alt="VERI Spine intro: spine assembly, overflow, 662 blocks, capacity limits, nodeRef, token reskin">
</p>

---

> [!IMPORTANT]
> **White model first, style second.**
> Structure is decided by the blocks. Looks are decided by tokens.
> The white model sets the floor — complete, aligned, no overflow. Style and taste set the ceiling.

**VERI Spine** is a zero-dependency registry of **662 pre-written UI building blocks** — page skeletons, motion effects, scene carriers, and the node grammar that connects them. Every block declares its slots, states, typed data fields, and **exact capacity limits**.

Programs and AI agents don't invent components on the fly; they assemble from one source of truth and pass through a contract gate. Change a block once, and every renderer — website builder, scene player, or effects preview — stays in sync.

*VERI* comes from *Veritate* (Latin *veritas*, "truth") — one source of truth, shaped like a spine. Built by [**NULLNODE8**](https://github.com/NULLNODE8).

---

## Why VERI Spine?

Most UI code breaks the exact same way: a grid designed for 6 items gets fed 60, edge states (`empty`, `loading`, `error`, `sold-out`) are improvised in production, and every page re-guesses spacing and overflow behavior. AI-generated UI amplifies this — plausible-looking markup with **no structural contract underneath**.

| | Raw AI-generated UI | Component libraries (shadcn / MUI) | **VERI Spine** |
|---|---|---|---|
| **What it ships** | One-off JSX / HTML | Styled UI components ("skin") | **Structural contract ("spine")** |
| **Capacity & overflow** | Guessed per prompt; breaks silently | Left to the developer | **Locked 3-tier limits (`sweet / soft / hard`) + `escalateTo`** |
| **Edge states** | Often missing until bugs appear | Manual per screen | **Declared up front on every block** |
| **Re-skinning** | Rewrite CSS & layout | Override theme / class names | **Swap tokens only — structure never moves** |
| **AI agent consumption** | Unverified free-form output | Docs & examples | **`--json` CLI + typed `nodeRef` + automated gate** |

### Five guarantees enforced by the gate

- **Capacity is locked.** Every block declares `sweet / soft / hard` tiers. Past `soft`, the gate warns. Past `hard`, it blocks — and names the larger block to switch to (`escalateTo`).
- **States are complete.** Empty, loading, error, sold-out, limit-reached — declared up front, never discovered by users.
- **Style is purely a token layer.** Re-skinning swaps tokens; it never touches layout or structure.
- **One reference syntax (`nodeRef`).** Everything uses typed UIDs (`node:card`, `fx:fx-spring`, `web:shop-grid`). Bare IDs and cross-domain mix-ups are rejected; **1,547 / 1,547** references resolve with zero dangling links.
- **Evidence is graded honestly.** Every parameter is labeled **E1–E4** (E1 ruling · E2 design-system spec · E3 per-item measurement · E4 induction). Non-E4 coverage is **554 / 582 (95.2%)**, and the remaining inductions are explicitly marked.

---

## How it works

```mermaid
flowchart LR
  A["AI Agent / App"] -->|"Assemble via CLI (--json) or JS API"| B["Contract Gate v2.3"]
  B -->|"Rejects bad nodeRef, missing states, > hard capacity"| X["Blocked + escalateTo suggestion"]
  B -->|"Validates"| C["VERI Spine Registry\n662 Blocks · 74 Mothers · 645 Formulas"]
  C --> D["Renderers\nWeb · Scene · FX"]
  T["Token Layer\nPalette · Typography · Density"] --> D
  D --> E["Complete, Aligned UI\n(Zero-layout Reskin)"]
```

---

## Quick start

Zero dependencies. Node.js ≥ 18 only.

```bash
git clone https://github.com/NULLNODE8/veri-spine.git
cd veri-spine

node veri.mjs stats              # count check + coverage
node veri.mjs list mother        # list the 74 mother nodes
node veri.mjs get web:shop-grid  # inspect one block's contract
node veri.mjs validate           # run contract v2.3 gate + overflow demo
node test.mjs                    # run full test suite (79 checks)
```

> [!TIP]
> **Want to try it visually? Zero build step required.**
> - Interactive playground: [**Open Live Canvas →**](https://nullnode8.github.io/veri-spine/examples/canvas.html) (or open [`examples/canvas.html`](examples/canvas.html) locally) to test capacity tiers, `nodeRef` validation, and FX intensity live.
> - Ceiling proofs: [**Open Live Stress Wall →**](https://nullnode8.github.io/veri-spine/stress/stress-wall.html) (or open [`stress/stress-wall.html`](stress/stress-wall.html) locally) to inspect rendered hard-limit stress samples across blocks.

---

## See the gate in action

Run `node veri.mjs validate` to see the contract gate enforce capacity limits live:

```text
Contract v2.3.0 validated 662 blocks (582 core + 80 implemented) · 0 errors · 30/30 bad examples blocked
soft warning:  items 13 > soft 12 (hard 24) — getting crowded, consider web:ledger-list / web:data-table
hard block:    items 25 > hard 24 — exceeds ceiling, escalateTo web:ledger-list / web:data-table
```

Every block ships this exact 3-tier capacity contract, measured across two viewports in headless Chrome (`183/183` web blocks):

```jsonc
"capacity": {
  "axis": "item",              // item | row | col | cell | line
  "sweet": 3,                  // ideal visual load
  "soft": 12,                  // still fine — gate warns past this
  "hard": 24,                  // ceiling — gate blocks past this
  "escalateTo": ["web:ledger-list", "web:data-table"],
  "density": { "soft": 10, "hard": 32, "unit": "chars/item" },
  "stressDoc": "stress/stress-wall.html#web:shop-grid"
}
```

---

## What's inside

| Domain | Count | What it covers |
|---|---:|---|
| **Web skeletons** | 183 | Page sections & components — cards, grids, drawers, tables… |
| **Effects** | 185 | Motion blocks — entrance, press, reveal, ceremony… |
| **Nodes** | 195 | Mother nodes, slots, variants — the structural grammar |
| **Scene skeletons** | 19 | Timed scene carriers for narrative playback |
| **Prepared → implemented** | 80 | 24 formerly-reserved mothers + 56 blueprints, now built |
| **Total implemented** | **662** | 582 core + 80 · zero empty mothers (`74/74`) |

Layered on the same registry:

- **74 mother nodes** (36 skeleton + 38 effect) — every block hangs off a mother; variants declare only their delta.
- **31 effect mothers** — motion reduces to simple FX primitives driven by an intensity parameter; rhythm is a formula, never a hard-coded millisecond.
- **645 formulas** — easing, spring, and rhythm expressions modeled as nodes.
- **61 recipe bases (236 recipes)** — ordered, timed compositions generated from base + formula + rhythm.

---

## `nodeRef` — one way to reference anything

```text
node:<mother-id>          a mother node        e.g. node:card
fx:<effect-id>            an effect mother     e.g. fx:fx-spring
node:recipe-<id>          a recipe base        e.g. node:recipe-boss-smite
node:formula-<id>         a formula            e.g. node:formula-bounce-decay
web:<id> / scene:<id>     domain blocks        e.g. web:shop-grid
```

Complexity lives in composition, not in one-off effect code. Pick the simplest FX mother, dial **intensity**, and apply a **rhythm formula**.

---

## Usage

### As a JavaScript library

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

### For AI agents (CLI with `--json`)

```bash
node veri.mjs stats --json              # counts, coverage, capacity tiers
node veri.mjs list mother --json        # 74 mother nodes
node veri.mjs list implemented --json   # all 662 blocks
node veri.mjs get web:shop-grid --json  # slots, states, capacity, escalateTo
node veri.mjs validate --json           # contract v2.3 gate check
node veri.mjs example                   # copy-pasteable examples
```

<details>
<summary><strong>Adopting VERI Spine in an existing codebase</strong></summary>

1. **Inventory** the program's existing components.
2. **Register** each as a white model (slots, states, capacity tiers, `escalateTo`, stress sample). Reuse existing blocks and only add gaps — the spine itself is never rewritten by an adopter.
3. **Assemble** screens from registry blocks; the gate rejects unregistered components and over-capacity usage.
4. **Style** by swapping tokens only.

*Field results:* two existing programs (19 and 14 blocks) were adopted this way with zero feature loss — assembly, not rewrite.

</details>

---

## CLI reference

<details open>
<summary><strong>All commands & exit codes</strong></summary>

| Command | What it does |
|---|---|
| `veri stats [--json]` | Count reconciliation, white-model coverage, capacity tiers |
| `veri list [web\|fx\|node\|scene\|mother\|prepared\|implemented] [--json]` | List definitions by domain |
| `veri get <uid\|id\|canonicalId> [--json]` | Inspect one block (aliases resolve automatically) |
| `veri coverage [--json]` | CLI coverage checklist |
| `veri validate [--json]` | Contract v2.3 validation + gate bad-example checks |
| `veri example [--json]` | Copy-pasteable examples |
| `veri help [--json]` | Help |

Exit codes: `0` ok · `1` check failed / not found · `2` usage error. All commands support `--json`.

</details>

---

## Project layout

<details>
<summary><strong>Inspect directory tree</strong></summary>

```text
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
├── examples/             # interactive canvas.html + intro animations
└── test.mjs              # 79 checks
```

Definitions carry no render code, no CSS, and no hex colors — structure only. Renderers consume definitions; tokens carry the looks.

</details>

---

## FAQ

<details>
<summary><strong>Is this a component library like shadcn or MUI?</strong></summary>

No. Those ship styled components. VERI Spine ships the *contract* underneath — slots, states, capacity, evidence — that any renderer or style layer can sit on. Think **spine, not skin**.

</details>

<details>
<summary><strong>Why "white model"?</strong></summary>

Like an architectural white model: form and proportion are decided before materials and color. If the white model is right, styling is a token swap. If it's wrong, no amount of styling saves it.

</details>

<details>
<summary><strong>Can an AI agent use this directly?</strong></summary>

Yes — that's the point. Every CLI command supports `--json`, references are typed UIDs the gate can verify, and capacity violations fail loudly with a named alternative (`escalateTo`) instead of silently overflowing.

</details>

<details>
<summary><strong>What if my content doesn't fit a block?</strong></summary>

That's signal, not an error to paper over. Either trim the content, or follow `escalateTo` to the block built for that volume. Stuffing past the ceiling is the exact failure mode this system prevents.

</details>

<details>
<summary><strong>Is it production-ready?</strong></summary>

The registry, contract, and gate are complete and tested (`79/79`). Per-item render refinement is ongoing, and visual taste is judged by a human, not a test suite. See [Honest limits](#honest-limits).

</details>

---

## Honest limits

- Per-item render refinement is ongoing; some effects are mother-level approximations and are labeled as such.
- Capacity ceilings for ~160 blocks still rest on induction (`E4`), queued for real-site measurement.
- Passing tests guarantees the floor holds — not that it looks great. Taste stays a human call.
- Real-device / iOS Safari verification is pending.

## Contributing

Issues and pull requests are welcome. Two house rules:

1. **Evidence or label it.** New parameters need a source and an E1–E4 grade. Induction is fine — pretending it isn't, isn't.
2. **Capacity ships with proof.** A new block needs three tiers, an `escalateTo`, and a stress sample. No ceiling claim without the ceiling rendered.

Run `node test.mjs` before opening a PR and keep it at `79/79` (or grow it).

## License

TBD — not yet chosen. Until a license file lands, all rights reserved.

---

<p align="center">
  <sub>Built by <a href="https://github.com/NULLNODE8">NULLNODE8</a> · White model first, style second.</sub>
</p>
