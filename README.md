# MUTATOR — Surrealist Prompt Synthesizer

**Live HTML Version:** https://illsound-cmd.github.io/mutator/

Swiss Brutalist prompt synthesizer built from [`mutator.tsx`](./mutator.tsx) and compiled into a self-contained, zero-dependency single-file HTML application ([`index.html`](./index.html)).

## Features

- **32 Curated Themes** — 24 Anthropomorphic Classic Grotesque archives (`01–24`) + 8 Animal Kingdom Zootomy Bestiary archives (`25–32`) with kingdom filter tabs (`ALL`, `HUMAN`, `BESTIARY`) and quick-index footer matrix.
- **Control Matrix (Variables 01–05)** — Lockable Theme, Antique Object torso/body, Grotesque Anatomy / Bestiary feature, Specific Action / Pose, and Stockings / Legwear / Movement selectors with curated clickable specimen chips.
- **Character State (Mood)** — Lockable expression selector (`NONE`, `SAD`, `HAPPY`, `CUTE`, `ADORABLE`, `MANIC`, `STOIC`).
- **Midjourney Version & CLI Flags (06)** — Dedicated `--v 8.2`, `--v 8.1`, and `--v 7` switcher (automatically strips `--hd` when `--v 7` is active), preset profile chips, and automatic/manual limb suffix mode (`AUTO`, `ZOOTOMY`, `ANTHRO`).
- **One-Click Chaos & Copy** — `CHAOS // RANDOMIZE ALL + AUTO-COPY` and `MUTATE SPECIMEN` triggers, Token X-Ray visualizer, and single-line clipboard sanitation.
- **Light Parchment & Dark Obsidian Themes** — Instant high-contrast theme toggle.

## Running Locally

Open [`index.html`](./index.html) directly in any modern browser — all JavaScript, React, Lucide icons, and Tailwind CSS styles are bundled inline with no server required.
