# Portfolio V2 — Cinematic World Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the V1 portfolio into one continuous vertical cinematic experience — a fixed shared background that evolves dawn→night, floating liquid-glass, restyled minimal scenes, four immersive project showcases — while keeping the content engine, scene registry, assistant, store, and types intact.

**Architecture:** A single `CinematicWorld` drives vertical Lenis-smoothed scroll and publishes global progress (0..1) + active scene to the zustand store. A `CinematicBackground` and `GlassField` mount once (fixed, full-viewport) and react to progress: backdrops crossfade, a lighting gradient shifts, atmospheric overlays and glass parallax. Scenes are full-height sections restyled for whitespace + large type; their data still comes from `content/` via the existing registry. All backdrop/glass/overlay choices are declared per scene in `content/config.json` and resolved by a pure `worldMap` module.

**Tech Stack:** React 19, TypeScript, Vite 6, Tailwind v4, framer-motion, GSAP + ScrollTrigger (already present; may be dropped if unused after horizontal world removal), Lenis, zustand. Vitest (new, dev-only) for the pure-logic module. ImageMagick `convert` for the asset build.

## Global Constraints

- **Do NOT change architecture.** Keep `src/core/content/*`, `src/core/parser/*`, `useContent`, `sceneRegistry.tsx` (registry pattern), `src/core/assistant/*`, `useWorldStore` public API, and `src/types/content.ts` shapes backward-compatible. Content stays driven by `content/*.md` + `content/config.json`.
- **Assets:** WebP only (no AVIF — no encoder installed). Optimized outputs live in `public/assets/`. Source PNGs in `assets_src/` are git-ignored build inputs.
- **Backdrops:** the 4 hero images only — `desert_sunrise`, `crystal_blue_desert`, `desert_sunset`, `desert_night`.
- **Glass objects:** `sphere`, `lens`, `blob`, `capsule`, `ribbon`, `curved_wave`.
- **Overlays:** engineering — `blueprint_grid`, `api_network`, `world_connection_map`; atmospheric — `dust_particles`, `light_streaks`, `soft_glow`.
- **Theme easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (exported as `EASE` in `src/core/animation/presets.ts`). Reuse it everywhere.
- **Reduced motion:** native scroll, static gradient backdrop, no parallax, plain fades. Honor `prefers-reduced-motion` and the existing `useReducedMotionSync` hook.
- **Performance:** animate only `transform`/`opacity`; single RAF loop (Lenis); lazy-load non-hero assets; target 60fps and hero interactive ~2s.
- **Do not `git commit`.** The user commits manually. Every "Commit" step below is replaced by: stage nothing, just report the task done. (Kept as review checkpoints only.)
- **Verification strategy:** Pure logic (`worldMap`, asset script) has real automated tests. Visual components are verified by `npm run typecheck`, `npm run build`, and a browser screenshot via the `run` skill (dev server + Playwright). "Expected" blocks state exactly what to observe.

## Final scene set (13) — day-cycle mapping

Scroll top→bottom = dawn → day → dusk → night.

| # | id | type | backdrop | glass | overlay |
|---|---|---|---|---|---|
| 0 | boot | BootScene | desert_night | — | — |
| 1 | intro | HeroScene | desert_sunrise | sphere, ribbon | soft_glow |
| 2 | origin | TimelineScene | desert_sunrise | lens | blueprint_grid |
| 3 | journey | CareerScene | crystal_blue_desert | capsule | — |
| 4 | enterprise | StatScene | crystal_blue_desert | blob | api_network |
| 5 | docucaine | ProjectScene | desert_sunset | lens | — |
| 6 | lotvue | ProjectScene | desert_sunset | ribbon | blueprint_grid |
| 7 | squarebox | ProjectScene | desert_sunset | capsule | api_network |
| 8 | tsbpass | ProjectScene | desert_sunset | blob | world_connection_map |
| 9 | impact | ImpactScene | desert_night | ribbon | world_connection_map |
| 10 | arsenal | TechScene | desert_night | sphere | blueprint_grid |
| 11 | philosophy | QuoteScene | desert_night | curved_wave | — |
| 12 | contact | ContactScene | desert_night | capsule | light_streaks |

Backdrop sequence across scenes: night → sunrise → sunrise → blue → blue → sunset → sunset → sunset → sunset → night → night → night → night. Adjacent identical backdrops just hold; different ones crossfade over the scroll span between their scene centers.

## File structure

**Create**
- `scripts/optimize-assets.sh` — PNG→WebP responsive build.
- `public/assets/backgrounds/*.webp`, `public/assets/glass/*.webp`, `public/assets/overlays/*.webp` — generated.
- `src/core/world/worldMap.ts` — pure resolution + math (no React).
- `src/core/world/worldMap.test.ts` — vitest.
- `src/components/common/Picture.tsx` — responsive `<picture>` helper.
- `src/components/backgrounds/CinematicBackground.tsx` — fixed backdrop/lighting/overlay stack.
- `src/components/backgrounds/GlassField.tsx` — floating glass.
- `src/core/scene-engine/CinematicWorld.tsx` — vertical world engine.
- `src/components/layout/LoadingSequence.tsx` — preloader.
- `src/components/layout/ScrollProgress.tsx` — thin progress rail.

**Modify**
- `src/types/content.ts` — extend `SceneConfig` (optional `backdrop`/`glass`/`overlay`); generalize projects frontmatter.
- `content/config.json` — add 3 project scenes; add backdrop/glass/overlay fields to all scenes.
- `content/projects.md` — add highlight frontmatter for lotvue/squarebox/tsbpass.
- `src/store/useWorldStore.ts` — add `pointer` {x,y} for mouse parallax; keep rest.
- `src/App.tsx` — mount `LoadingSequence`, `CinematicBackground`, `GlassField`, `CinematicWorld`, `ScrollProgress`, `WorldHud`, `CommandPalette`.
- `src/components/scenes/ProjectScene.tsx` — render any project by id.
- `src/components/scenes/*.tsx` (all 10 types) — restyle.
- `src/components/layout/SceneShell.tsx` — restyle frame.
- `src/components/layout/WorldHud.tsx` — recede nav.
- `src/components/assistant/CommandPalette.tsx` — hidden-by-default floating button + hotkey.
- `src/index.css` — cinematic restyle.
- `package.json` — add `vitest` devDep, `test` + `assets` scripts.
- `vite.config.ts` — vitest `test` block if needed.

**Delete**
- `src/core/scene-engine/HorizontalWorld.tsx`, `src/core/scene-engine/VerticalWorld.tsx` (replaced by `CinematicWorld`).

---

### Task 1: Asset optimization pipeline

**Files:**
- Create: `scripts/optimize-assets.sh`
- Modify: `package.json` (add `"assets"` script)
- Output: `public/assets/{backgrounds,glass,overlays}/*.webp`

**Interfaces:**
- Produces: WebP files named `public/assets/backgrounds/<name>-<w>.webp` (w ∈ 1280,1920,2560), `public/assets/glass/<name>-<w>.webp` (w ∈ 512,1024), `public/assets/overlays/<name>-<w>.webp` (w ∈ 1024,1536). Names: backgrounds `desert_sunrise|crystal_blue_desert|desert_sunset|desert_night`; glass `sphere|lens|blob|capsule|ribbon|curved_wave`; overlays `blueprint_grid|api_network|world_connection_map|dust_particles|light_streaks|soft_glow`.

- [ ] **Step 1: Write the script**

Create `scripts/optimize-assets.sh`:

```bash
#!/usr/bin/env bash
# Convert the extracted PNG asset pack into responsive WebP used by the site.
# Input:  assets_src/cinematic_portfolio_asset_pack/**   (git-ignored)
# Output: public/assets/{backgrounds,glass,overlays}/<name>-<width>.webp
set -euo pipefail

SRC="assets_src/cinematic_portfolio_asset_pack"
OUT="public/assets"
Q=80

emit() { # emit <src_png> <out_subdir> <space_separated_widths>
  local src="$1" dir="$2"; shift 2
  local base; base="$(basename "$src" .png)"
  mkdir -p "$OUT/$dir"
  for w in "$@"; do
    convert "$src" -resize "${w}x>" -quality "$Q" -define webp:method=6 \
      "$OUT/$dir/${base}-${w}.webp"
    echo "  $dir/${base}-${w}.webp"
  done
}

echo "Backgrounds:"
for f in "$SRC"/01_hero_backgrounds/*.png; do emit "$f" backgrounds 1280 1920 2560; done
echo "Glass:"
for f in "$SRC"/02_liquid_glass_objects/*.png; do emit "$f" glass 512 1024; done
echo "Overlays:"
for f in "$SRC"/03_engineering_overlays/*.png; do emit "$f" overlays 1024 1536; done
for f in "$SRC"/04_atmospheric_overlays/*.png; do emit "$f" overlays 1024 1536; done

echo "Done. Largest files:"
find "$OUT" -name '*.webp' -printf '%s\t%p\n' | sort -rn | head -5 | \
  awk '{printf "  %6.0f KB  %s\n", $1/1024, $2}'
```

- [ ] **Step 2: Make executable and add npm script**

Run: `chmod +x scripts/optimize-assets.sh`

In `package.json` `"scripts"`, add: `"assets": "bash scripts/optimize-assets.sh"`

- [ ] **Step 3: Run the pipeline**

Run: `npm run assets`
Expected: prints each generated file; ends with a size table. No errors.

- [ ] **Step 4: Verify outputs and budget**

Run:
```bash
ls public/assets/backgrounds public/assets/glass public/assets/overlays
echo "--- hero 1920 sizes (KB) ---"
find public/assets/backgrounds -name '*-1920.webp' -printf '%f %k KB\n'
```
Expected: 4 backgrounds × 3 widths = 12 files; 6 glass × 2 = 12; 6 overlays × 2 = 12. Each `*-1920.webp` hero should be **< 450 KB**. If any hero exceeds ~450 KB, lower `Q` to 72 and re-run.

- [ ] **Step 5: Checkpoint** — report Task 1 done (no commit).

---

### Task 2: worldMap pure module + tests

**Files:**
- Create: `src/core/world/worldMap.ts`, `src/core/world/worldMap.test.ts`
- Modify: `package.json` (vitest devDep + `test` script), `vite.config.ts` (test block)

**Interfaces:**
- Consumes: `SceneConfig[]` from `@/types/content`.
- Produces:
  - `type AssetKind = 'backgrounds' | 'glass' | 'overlays'`
  - `srcset(kind: AssetKind, name: string, widths: number[]): string` → `"/assets/glass/lens-512.webp 512w, /assets/glass/lens-1024.webp 1024w"`
  - `assetUrl(kind: AssetKind, name: string, width: number): string` → `"/assets/glass/lens-1024.webp"`
  - `WIDTHS: Record<AssetKind, number[]>` = `{ backgrounds:[1280,1920,2560], glass:[512,1024], overlays:[1024,1536] }`
  - `backdropStops(scenes: SceneConfig[]): { name: string; at: number }[]` — one stop per scene at its center position `at = (i + 0.5) / scenes.length`, `name = scene.backdrop`.
  - `backdropOpacity(name: string, progress: number, stops): number` — for a backdrop image `name`, its opacity 0..1 at global `progress`, computed by crossfading between adjacent stops of *different* names. Identical adjacent names hold at 1. Guarantees the sum of visible layers covers the screen (topmost active ≈ 1).
  - `activeSceneIndex(progress: number, count: number): number` = `min(count-1, floor(progress * count))`.

- [ ] **Step 1: Add vitest**

Run: `npm i -D vitest`
In `package.json` `"scripts"` add: `"test": "vitest run"`, `"test:watch": "vitest"`.
In `vite.config.ts`, add a `test` field to the config object:
```ts
test: { environment: 'node', include: ['src/**/*.test.ts'] },
```
(Add `/// <reference types="vitest" />` at the top of `vite.config.ts` if TS complains.)

- [ ] **Step 2: Write the failing tests**

Create `src/core/world/worldMap.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { srcset, assetUrl, WIDTHS, backdropStops, backdropOpacity, activeSceneIndex } from './worldMap';
import type { SceneConfig } from '@/types/content';

const scene = (id: string, backdrop: string): SceneConfig => ({
  id, order: 0, mission: '00', type: 'X', title: id, source: 's', width: 1, background: 'x', backdrop,
});

describe('asset urls', () => {
  it('builds a single url', () => {
    expect(assetUrl('glass', 'lens', 1024)).toBe('/assets/glass/lens-1024.webp');
  });
  it('builds a srcset from widths', () => {
    expect(srcset('glass', 'lens', WIDTHS.glass)).toBe(
      '/assets/glass/lens-512.webp 512w, /assets/glass/lens-1024.webp 1024w',
    );
  });
});

describe('activeSceneIndex', () => {
  it('maps progress to index and clamps', () => {
    expect(activeSceneIndex(0, 4)).toBe(0);
    expect(activeSceneIndex(0.49, 4)).toBe(1);
    expect(activeSceneIndex(1, 4)).toBe(3);
  });
});

describe('backdrop crossfade', () => {
  const scenes = [scene('a', 'night'), scene('b', 'sunrise'), scene('c', 'sunrise'), scene('d', 'sunset')];
  const stops = backdropStops(scenes);

  it('places one stop per scene at its center', () => {
    expect(stops.map((s) => s.at)).toEqual([0.125, 0.375, 0.625, 0.875]);
  });
  it('is fully night at the very top', () => {
    expect(backdropOpacity('night', 0, stops)).toBeCloseTo(1, 2);
    expect(backdropOpacity('sunrise', 0, stops)).toBeCloseTo(0, 2);
  });
  it('crossfades night→sunrise between their centers', () => {
    const mid = (0.125 + 0.375) / 2;
    expect(backdropOpacity('night', mid, stops)).toBeCloseTo(0.5, 1);
    expect(backdropOpacity('sunrise', mid, stops)).toBeCloseTo(0.5, 1);
  });
  it('holds sunrise across the two adjacent sunrise scenes', () => {
    expect(backdropOpacity('sunrise', 0.5, stops)).toBeCloseTo(1, 2);
  });
});
```

- [ ] **Step 3: Run to verify failure**

Run: `npm test`
Expected: FAIL — `worldMap.ts` module not found / exports undefined.

- [ ] **Step 4: Implement `worldMap.ts`**

Create `src/core/world/worldMap.ts`:

```ts
import type { SceneConfig } from '@/types/content';

export type AssetKind = 'backgrounds' | 'glass' | 'overlays';

export const WIDTHS: Record<AssetKind, number[]> = {
  backgrounds: [1280, 1920, 2560],
  glass: [512, 1024],
  overlays: [1024, 1536],
};

export function assetUrl(kind: AssetKind, name: string, width: number): string {
  return `/assets/${kind}/${name}-${width}.webp`;
}

export function srcset(kind: AssetKind, name: string, widths: number[]): string {
  return widths.map((w) => `${assetUrl(kind, name, w)} ${w}w`).join(', ');
}

export function activeSceneIndex(progress: number, count: number): number {
  return Math.max(0, Math.min(count - 1, Math.floor(progress * count)));
}

export interface BackdropStop {
  name: string;
  at: number;
}

export function backdropStops(scenes: SceneConfig[]): BackdropStop[] {
  const n = scenes.length;
  return scenes.map((s, i) => ({ name: s.backdrop ?? 'desert_night', at: (i + 0.5) / n }));
}

/**
 * Opacity 0..1 for one backdrop layer at global `progress`. Each stop owns a
 * center; between two stops of DIFFERENT names we crossfade linearly, so exactly
 * two layers are partly visible during a transition and their opacities sum to 1.
 * Runs of the SAME name hold at full opacity across their whole span.
 */
export function backdropOpacity(name: string, progress: number, stops: BackdropStop[]): number {
  if (stops.length === 0) return 0;
  const p = Math.max(0, Math.min(1, progress));
  // Before first / after last stop: nearest stop owns the screen.
  if (p <= stops[0].at) return stops[0].name === name ? 1 : 0;
  if (p >= stops[stops.length - 1].at) return stops[stops.length - 1].name === name ? 1 : 0;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p >= a.at && p <= b.at) {
      if (a.name === b.name) return a.name === name ? 1 : 0; // hold
      const t = (p - a.at) / (b.at - a.at);
      if (name === a.name) return 1 - t;
      if (name === b.name) return t;
      return 0;
    }
  }
  return 0;
}
```

- [ ] **Step 5: Run tests to verify pass**

Run: `npm test`
Expected: PASS — all cases green.

- [ ] **Step 6: Checkpoint** — report Task 2 done.

---

### Task 3: Content types + config + project content

**Files:**
- Modify: `src/types/content.ts`, `content/config.json`, `content/projects.md`

**Interfaces:**
- Produces: `SceneConfig` gains optional `backdrop?: string; glass?: string[]; overlay?: string`. Projects frontmatter gains a typed `projects` list and per-project `highlights`. Config gains scenes `lotvue`, `squarebox`, `tsbpass` (type `ProjectScene`).

- [ ] **Step 1: Extend `SceneConfig` type**

In `src/types/content.ts`, replace the `SceneConfig` interface with:

```ts
export interface SceneConfig {
  id: string;
  order: number;
  mission: string;
  type: string;
  title: string;
  source: string;
  /** Scene width as a multiple of the viewport (legacy horizontal world; unused in V2). */
  width: number;
  /** Procedural background layer name (legacy fallback). */
  background: string;
  /** V2: cinematic backdrop image key (one of the 4 hero images). */
  backdrop?: string;
  /** V2: liquid-glass object keys to float in this scene. */
  glass?: string[];
  /** V2: engineering/atmospheric overlay image key. */
  overlay?: string;
  /** V2: project id for ProjectScene rendering (resolves into projects frontmatter). */
  projectId?: string;
}
```

- [ ] **Step 2: Generalize projects frontmatter type**

In `src/types/content.ts`, replace `ProjectsFrontmatter` with:

```ts
export interface ProjectMeta {
  id: string;
  name: string;
  kind: string;
  role?: string;
  company?: string;
  scene?: string;
}

export interface ProjectDetail {
  tagline: string;
  highlights: string[];
  stack?: string[];
  metric?: { value: string; label: string };
  /** Only Docucaine ships the app-window mock. */
  window?: {
    title: string;
    sidebar: string[];
    workspace: string;
    files: string[];
    assistant: string;
  };
  features?: Feature[];
}

export interface ProjectsFrontmatter {
  projects: ProjectMeta[];
  docucaine: ProjectDetail;
  lotvue: ProjectDetail;
  squarebox: ProjectDetail;
  tsbpass: ProjectDetail;
}
```

- [ ] **Step 3: Add project detail frontmatter to `content/projects.md`**

In the frontmatter of `content/projects.md`, keep the existing `docucaine` block but add `highlights` to it and add three new blocks. Insert after the `docucaine:` block (before the closing `---`):

```yaml
docucaine:
  tagline: "The visual workspace for documents."
  highlights:
    - "Documents on an infinite canvas — edit, convert, compress, collaborate"
    - "Built solo across the entire stack: React 19, Node, FastAPI, Postgres, Redis"
    - "Owns backend, frontend, auth, infra, Docker, workers, and DevOps end to end"
    - "Companion Chrome extension with AI + voice assistant"
  metric: { value: "1", label: "engineer, whole stack" }
  features:
    - { label: "Edit PDFs", icon: "pdf" }
    - { label: "Edit Office Files", icon: "doc" }
    - { label: "AI Assistant", icon: "spark" }
    - { label: "Collaborate", icon: "users" }
    - { label: "Infinite Canvas", icon: "canvas" }
    - { label: "And More", icon: "more" }
  window:
    title: "Docucaine"
    sidebar: ["Projects", "All Documents", "Recent", "Shared", "Starred", "Trash"]
    workspace: "My Workspace"
    files: ["Project Plan.pdf", "Design System.pptx", "Research.docx", "Meeting Notes.txt"]
    assistant: "Ask anything about your documents…"
lotvue:
  tagline: "Enterprise platform for home builders."
  highlights:
    - "Designed the complete Plan Module"
    - "Automated PDF generation with Google Maps + SVG lot/plan overlays"
    - "AI features: chat assistant, document analysis, rewriting, image categorization"
    - "Cut image upload from ~15s to 1–2s; refactored a 10+ year Rails monolith"
  stack: ["Rails", "PostgreSQL", "LLMs", "Background jobs"]
  metric: { value: "180+", label: "customer applications shipped" }
squarebox:
  tagline: "Real-time WhatsApp marketing at scale."
  highlights:
    - "Backend APIs + WebSockets for real-time messaging"
    - "Meta WhatsApp integrations and 7 WhatsApp / AI bots"
    - "High-throughput background jobs and large data imports"
    - "Customer segmentation, Razorpay payments, mailers"
  stack: ["Node", "WebSockets", "Meta API", "Redis"]
  metric: { value: "7", label: "WhatsApp bots in production" }
tsbpass:
  tagline: "Backend for national-scale government infrastructure."
  highlights:
    - "API development and backend architecture for a high-volume platform"
    - "Database design for government-scale data"
    - "Performance optimization under public load"
    - "Production support on a live, citizen-facing system"
  stack: ["Backend", "Database design", "Performance", "Prod support"]
  metric: { value: "State", label: "of Telangana, citizen-facing" }
```

(Leave the Markdown body sections below the frontmatter untouched.)

- [ ] **Step 4: Rewrite `content/config.json` scenes array**

Replace the `"scenes"` array in `content/config.json` with the 13-scene set. Keep every existing field and add `backdrop`/`glass`/`overlay`/`projectId`:

```json
"scenes": [
  { "id": "boot",       "order": 0,  "mission": "01", "type": "BootScene",     "title": "Boot Sequence",          "source": "story.md#boot",          "width": 1.0, "background": "dusk-horizon",   "backdrop": "desert_night" },
  { "id": "intro",      "order": 1,  "mission": "02", "type": "HeroScene",     "title": "Introduction",           "source": "story.md#intro",         "width": 1.3, "background": "dusk-explorer",  "backdrop": "desert_sunrise",       "glass": ["sphere", "ribbon"], "overlay": "soft_glow" },
  { "id": "origin",     "order": 2,  "mission": "03", "type": "TimelineScene", "title": "Origin",                 "source": "story.md#origin",        "width": 1.6, "background": "blueprint",      "backdrop": "desert_sunrise",       "glass": ["lens"],             "overlay": "blueprint_grid" },
  { "id": "journey",    "order": 3,  "mission": "04", "type": "CareerScene",   "title": "Career Journey",         "source": "experience.md",          "width": 1.8, "background": "rail",           "backdrop": "crystal_blue_desert",  "glass": ["capsule"] },
  { "id": "enterprise", "order": 4,  "mission": "05", "type": "StatScene",     "title": "Enterprise Engineering", "source": "stats.md",               "width": 1.6, "background": "isometric-city", "backdrop": "crystal_blue_desert",  "glass": ["blob"],             "overlay": "api_network" },
  { "id": "docucaine",  "order": 5,  "mission": "06", "type": "ProjectScene",  "title": "Docucaine",              "source": "projects.md#docucaine",  "width": 1.8, "background": "infinite-canvas","backdrop": "desert_sunset",        "glass": ["lens"],   "projectId": "docucaine" },
  { "id": "lotvue",     "order": 6,  "mission": "07", "type": "ProjectScene",  "title": "LotVue",                 "source": "projects.md#enterprise", "width": 1.8, "background": "infinite-canvas","backdrop": "desert_sunset",        "glass": ["ribbon"], "overlay": "blueprint_grid", "projectId": "lotvue" },
  { "id": "squarebox",  "order": 7,  "mission": "08", "type": "ProjectScene",  "title": "Squarebox",              "source": "projects.md#squarebox", "width": 1.8, "background": "signal-pulse",   "backdrop": "desert_sunset",        "glass": ["capsule"],"overlay": "api_network",    "projectId": "squarebox" },
  { "id": "tsbpass",    "order": 8,  "mission": "09", "type": "ProjectScene",  "title": "TS-bPASS",               "source": "projects.md#tsbpass",   "width": 1.8, "background": "world-map",      "backdrop": "desert_sunset",        "glass": ["blob"],   "overlay": "world_connection_map", "projectId": "tsbpass" },
  { "id": "impact",     "order": 9,  "mission": "10", "type": "ImpactScene",   "title": "Engineering Impact",     "source": "stats.md#impact",        "width": 1.6, "background": "world-map",      "backdrop": "desert_night",         "glass": ["ribbon"], "overlay": "world_connection_map" },
  { "id": "arsenal",    "order": 10, "mission": "11", "type": "TechScene",     "title": "Technology",             "source": "skills.md",              "width": 1.5, "background": "constellation",  "backdrop": "desert_night",         "glass": ["sphere"], "overlay": "blueprint_grid" },
  { "id": "philosophy", "order": 11, "mission": "12", "type": "QuoteScene",    "title": "Philosophy",             "source": "philosophy.md",          "width": 1.4, "background": "wavefield",      "backdrop": "desert_night",         "glass": ["curved_wave"] },
  { "id": "contact",    "order": 12, "mission": "13", "type": "ContactScene",  "title": "Contact",                "source": "contact.md",             "width": 1.2, "background": "signal-pulse",   "backdrop": "desert_night",         "glass": ["capsule"],"overlay": "light_streaks" }
]
```

- [ ] **Step 5: Verify config parses and types compile**

Run: `npm run typecheck`
Expected: PASS (ProjectScene/type changes compile; note ProjectScene.tsx still references old shape — that's fixed in Task 9; if typecheck fails only inside `ProjectScene.tsx`, that is expected and resolved there. To keep this task green, temporarily it should still compile because `frontmatter.docucaine` still exists. Confirm no errors outside ProjectScene.)

Run: `node -e "JSON.parse(require('fs').readFileSync('content/config.json','utf8')); console.log('config OK', require('./content/config.json').scenes.length)"`
Expected: `config OK 13`

- [ ] **Step 6: Checkpoint** — report Task 3 done.

---

### Task 4: Store — add pointer for parallax

**Files:**
- Modify: `src/store/useWorldStore.ts`

**Interfaces:**
- Produces: `pointer: { x: number; y: number }` (normalized -1..1, default `{x:0,y:0}`) and `setPointer(x:number,y:number):void`. All existing state/actions unchanged.

- [ ] **Step 1: Add pointer state**

In `src/store/useWorldStore.ts`, add to the `WorldState` interface:
```ts
  /** Normalized pointer position (-1..1) for mouse parallax. */
  pointer: { x: number; y: number };
  setPointer: (x: number, y: number) => void;
```
And in the store body, add:
```ts
  pointer: { x: 0, y: 0 },
  setPointer: (x, y) => set({ pointer: { x, y } }),
```

- [ ] **Step 2: Verify**

Run: `npm run typecheck`
Expected: PASS.

- [ ] **Step 3: Checkpoint** — report Task 4 done.

---

### Task 5: Picture responsive image component

**Files:**
- Create: `src/components/common/Picture.tsx`

**Interfaces:**
- Consumes: `srcset`, `assetUrl`, `WIDTHS`, `AssetKind` from `@/core/world/worldMap`.
- Produces: `export function Picture(props: { kind: AssetKind; name: string; alt?: string; sizes?: string; eager?: boolean; className?: string; draggable?: boolean }): JSX.Element` — renders an `<img>` with `srcSet`, `sizes` (default `100vw`), `loading` (`eager` → `"eager"` else `"lazy"`), `decoding="async"`, `fetchPriority` high when eager, and `src` = largest width fallback.

- [ ] **Step 1: Implement**

Create `src/components/common/Picture.tsx`:

```tsx
import type { CSSProperties } from 'react';
import { srcset, assetUrl, WIDTHS, type AssetKind } from '@/core/world/worldMap';

interface Props {
  kind: AssetKind;
  name: string;
  alt?: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
  draggable?: boolean;
}

/** Responsive WebP <img> backed by the optimized asset pipeline. */
export function Picture({ kind, name, alt = '', sizes = '100vw', eager = false, className, style, draggable = false }: Props) {
  const widths = WIDTHS[kind];
  const fallback = widths[widths.length - 1];
  return (
    <img
      className={className}
      style={style}
      src={assetUrl(kind, name, fallback)}
      srcSet={srcset(kind, name, widths)}
      sizes={sizes}
      alt={alt}
      draggable={draggable}
      loading={eager ? 'eager' : 'lazy'}
      // @ts-expect-error fetchpriority is valid HTML, not yet in React types
      fetchpriority={eager ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
```

- [ ] **Step 2: Verify**

Run: `npm run typecheck && npm run build`
Expected: PASS. (Component unused yet; just compiles.)

- [ ] **Step 3: Checkpoint** — report Task 5 done.

---

### Task 6: CinematicBackground (fixed backdrop / lighting / overlay stack)

**Files:**
- Create: `src/components/backgrounds/CinematicBackground.tsx`
- Modify: `src/index.css` (add `.cine-*` layer styles)

**Interfaces:**
- Consumes: `useConfig` (scenes), `useWorldStore` (`progress`, `pointer`, `reducedMotion`), `backdropStops`, `backdropOpacity` from worldMap, `Picture`.
- Produces: default-exported `CinematicBackground` React component, mounted once by `App`.

- [ ] **Step 1: Implement component**

Create `src/components/backgrounds/CinematicBackground.tsx`:

```tsx
import { useMemo } from 'react';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { backdropStops, backdropOpacity } from '@/core/world/worldMap';
import { Picture } from '@/components/common/Picture';

/**
 * One fixed, full-viewport background shared by the whole world. Backdrops
 * crossfade as global scroll progress moves through the day cycle; a lighting
 * gradient and atmospheric overlays tie the scenes into a single space.
 */
export function CinematicBackground() {
  const { scenes } = useConfig();
  const progress = useWorldStore((s) => s.progress);
  const pointer = useWorldStore((s) => s.pointer);
  const reduced = useWorldStore((s) => s.reducedMotion);

  const stops = useMemo(() => backdropStops(scenes), [scenes]);
  const backdrops = useMemo(
    () => Array.from(new Set(scenes.map((s) => s.backdrop).filter(Boolean))) as string[],
    [scenes],
  );
  const overlays = useMemo(
    () => Array.from(new Set(scenes.map((s) => s.overlay).filter(Boolean))) as string[],
    [scenes],
  );

  // Parallax: backdrop drifts slightly with scroll + pointer. GPU transform only.
  const drift = reduced ? 0 : progress * 40; // px vertical
  const px = reduced ? 0 : pointer.x * 14;
  const py = reduced ? 0 : pointer.y * 10;

  return (
    <div className="cine-bg" aria-hidden>
      <div
        className="cine-backdrops"
        style={{ transform: `translate3d(${px}px, ${-drift + py}px, 0) scale(1.08)` }}
      >
        {backdrops.map((name) => (
          <div key={name} className="cine-layer" style={{ opacity: reduced ? (name === scenes[0].backdrop ? 1 : 0) : backdropOpacity(name, progress, stops) }}>
            <Picture kind="backgrounds" name={name} sizes="100vw" eager={name === scenes[1]?.backdrop} className="cine-img" />
          </div>
        ))}
      </div>

      {/* Lighting gradient driven by progress hue/brightness. */}
      <div
        className="cine-lighting"
        style={{ '--p': progress } as React.CSSProperties}
      />

      {/* Atmospheric overlays: opacity peaks near the scene that declares them. */}
      {!reduced && overlays.map((name, i) => {
        const owner = scenes.findIndex((s) => s.overlay === name);
        const center = (owner + 0.5) / scenes.length;
        const dist = Math.abs(progress - center);
        const op = Math.max(0, 0.5 - dist * 2.2);
        return (
          <div key={name} className={`cine-overlay cine-overlay-${i % 3}`} style={{ opacity: op }}>
            <Picture kind="overlays" name={name} sizes="100vw" className="cine-img" />
          </div>
        );
      })}

      {/* Global dust + vignette are pure CSS, cheap, always on. */}
      <div className="cine-vignette" />
    </div>
  );
}
```

- [ ] **Step 2: Add CSS**

Append to `src/index.css`:

```css
/* --- V2 cinematic background --- */
.cine-bg { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; background: var(--void); }
.cine-backdrops { position: absolute; inset: -6%; will-change: transform; }
.cine-layer { position: absolute; inset: 0; will-change: opacity; }
.cine-img { width: 100%; height: 100%; object-fit: cover; }
.cine-lighting {
  position: absolute; inset: 0; mix-blend-mode: soft-light;
  background: linear-gradient(180deg,
    hsl(28 90% calc(60% - var(--p) * 45%) / 0.55),
    transparent 45%,
    hsl(210 40% calc(20% + var(--p) * 8%) / 0.35));
}
.cine-overlay { position: absolute; inset: 0; will-change: opacity; }
.cine-overlay-0 { mix-blend-mode: screen; }
.cine-overlay-1 { mix-blend-mode: color-dodge; }
.cine-overlay-2 { mix-blend-mode: soft-light; }
.cine-vignette {
  position: absolute; inset: 0;
  background: radial-gradient(120% 80% at 50% 38%, transparent 40%, rgba(6,4,2,0.55) 100%);
}
@media (prefers-reduced-motion: reduce) { .cine-backdrops { transform: none !important; } }
```

- [ ] **Step 3: Verify build**

Run: `npm run typecheck && npm run build`
Expected: PASS.

- [ ] **Step 4: Checkpoint** — report Task 6 done. (Visual verified after Task 8 wires it in.)

---

### Task 7: GlassField (floating liquid-glass)

**Files:**
- Create: `src/components/backgrounds/GlassField.tsx`
- Modify: `src/index.css` (`.glass-*`)

**Interfaces:**
- Consumes: `useConfig`, `useWorldStore` (`progress`, `pointer`, `reducedMotion`, `activeScene`), `Picture`.
- Produces: default-exported `GlassField`, mounted once by `App`. Reads each scene's `glass` array and floats those objects, fading them in near their owner scene.

- [ ] **Step 1: Implement**

Create `src/components/backgrounds/GlassField.tsx`:

```tsx
import { useMemo } from 'react';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { Picture } from '@/components/common/Picture';

interface GlassItem { name: string; scene: number; x: number; y: number; size: number; depth: number; }

// Deterministic pseudo-random placement so layout is stable across renders.
function place(seed: number) {
  const r = (n: number) => (Math.sin(seed * 999 + n * 57.3) + 1) / 2;
  return { x: 12 + r(1) * 70, y: 18 + r(2) * 55, size: 200 + r(3) * 220, depth: 0.3 + r(4) * 0.9 };
}

export function GlassField() {
  const { scenes } = useConfig();
  const progress = useWorldStore((s) => s.progress);
  const pointer = useWorldStore((s) => s.pointer);
  const reduced = useWorldStore((s) => s.reducedMotion);

  const items = useMemo<GlassItem[]>(() => {
    const list: GlassItem[] = [];
    scenes.forEach((s, i) => (s.glass ?? []).forEach((name, k) => {
      const p = place(i * 10 + k);
      list.push({ name, scene: i, ...p });
    }));
    return list;
  }, [scenes]);

  if (reduced) return null;

  return (
    <div className="glass-field" aria-hidden>
      {items.map((it, idx) => {
        const center = (it.scene + 0.5) / scenes.length;
        const dist = Math.abs(progress - center);
        const opacity = Math.max(0, 0.9 - dist * 3.4);
        const par = (progress - center) * 260 * it.depth; // scroll parallax (px)
        const mx = pointer.x * 26 * it.depth;
        const my = pointer.y * 20 * it.depth;
        return (
          <div
            key={`${it.name}-${idx}`}
            className="glass-obj"
            style={{
              left: `${it.x}%`, top: `${it.y}%`,
              width: it.size, height: it.size, opacity,
              transform: `translate3d(${mx}px, ${par + my}px, 0)`,
              animationDelay: `${idx * -3.1}s`,
            }}
          >
            <Picture kind="glass" name={it.name} className="glass-img" />
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: CSS**

Append to `src/index.css`:

```css
/* --- V2 floating glass --- */
.glass-field { position: fixed; inset: 0; z-index: 1; pointer-events: none; overflow: hidden; }
.glass-obj { position: absolute; will-change: transform, opacity; animation: glass-drift 14s ease-in-out infinite alternate; }
.glass-img { width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 30px 60px rgba(0,0,0,0.35)); }
@keyframes glass-drift {
  from { translate: 0 -10px; rotate: -3deg; }
  to   { translate: 0 14px;  rotate: 3deg; }
}
@media (prefers-reduced-motion: reduce) { .glass-field { display: none; } }
```

- [ ] **Step 3: Verify**

Run: `npm run typecheck && npm run build`
Expected: PASS.

- [ ] **Step 4: Checkpoint** — report Task 7 done.

---

### Task 8: CinematicWorld engine + App wiring

**Files:**
- Create: `src/core/scene-engine/CinematicWorld.tsx`
- Modify: `src/App.tsx`
- Delete: `src/core/scene-engine/HorizontalWorld.tsx`, `src/core/scene-engine/VerticalWorld.tsx`

**Interfaces:**
- Consumes: `scenes`, `renderScene`, `useWorldStore` (`setProgress`, `setActiveScene`, `setPointer`, `registerScrollToScene`, `reducedMotion`), `activeSceneIndex`.
- Produces: `export function CinematicWorld(props: { scenes: SceneConfig[]; renderScene: (s: SceneConfig, i: number) => ReactNode; smooth: boolean }): JSX.Element`.

- [ ] **Step 1: Implement CinematicWorld**

Create `src/core/scene-engine/CinematicWorld.tsx`:

```tsx
import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useWorldStore } from '@/store/useWorldStore';
import { activeSceneIndex } from '@/core/world/worldMap';
import type { SceneConfig } from '@/types/content';

interface Props {
  scenes: SceneConfig[];
  renderScene: (scene: SceneConfig, index: number) => ReactNode;
  smooth: boolean;
}

/**
 * The V2 camera: one vertical scroll through a stack of full-height scenes.
 * Publishes global progress (0..1), active scene, and pointer to the store so
 * the fixed CinematicBackground and GlassField can react. Lenis smooths input
 * unless reduced motion is set.
 */
export function CinematicWorld({ scenes, renderScene, smooth }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const setProgress = useWorldStore((s) => s.setProgress);
  const setActiveScene = useWorldStore((s) => s.setActiveScene);
  const setPointer = useWorldStore((s) => s.setPointer);

  useEffect(() => {
    let lenis: Lenis | undefined;
    let rafId = 0;

    if (smooth) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true, prevent: (n) => !!n.closest('.palette') });
      const raf = (t: number) => { lenis!.raf(t); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(p);
      setActiveScene(activeSceneIndex(p, scenes.length));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const onPointer = (e: PointerEvent) => {
      setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    useWorldStore.getState().registerScrollToScene((index) => {
      const el = document.getElementById(`scene-${scenes[index]?.id}`);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [scenes, smooth, setProgress, setActiveScene, setPointer]);

  return (
    <div ref={rootRef} className="cine-world">
      {scenes.map((scene, i) => (
        <section key={scene.id} id={`scene-${scene.id}`} data-scene-index={i} className="cine-scene" aria-label={scene.title}>
          {renderScene(scene, i)}
        </section>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Rewrite App.tsx**

Replace `src/App.tsx` with:

```tsx
import { useConfig } from '@/hooks/useContent';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useReducedMotionSync } from '@/hooks/useReducedMotion';
import { CinematicWorld } from '@/core/scene-engine/CinematicWorld';
import { resolveScene } from '@/core/scene-engine/sceneRegistry';
import { CinematicBackground } from '@/components/backgrounds/CinematicBackground';
import { GlassField } from '@/components/backgrounds/GlassField';
import { LoadingSequence } from '@/components/layout/LoadingSequence';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { WorldHud } from '@/components/layout/WorldHud';
import { CommandPalette } from '@/components/assistant/CommandPalette';
import type { SceneConfig } from '@/types/content';

export default function App() {
  const { scenes } = useConfig();
  const reduced = useReducedMotionSync();
  const isMobile = useIsMobile();

  const renderScene = (scene: SceneConfig, index: number) => {
    const Scene = resolveScene(scene.type);
    return <Scene key={scene.id} scene={scene} index={index} />;
  };

  return (
    <main className="app-root">
      <a href="#scene-contact" className="skip-link">Skip to contact</a>
      <LoadingSequence />
      <CinematicBackground />
      <GlassField />
      <CinematicWorld scenes={scenes} renderScene={renderScene} smooth={!reduced && !isMobile} />
      <ScrollProgress />
      <WorldHud />
      <CommandPalette />
    </main>
  );
}
```

(If `LoadingSequence`/`ScrollProgress` are not yet created, create empty stub components returning `null` now and fill them in Tasks 9/14; or reorder so App is finalized after them. Simplest: create stubs here.)

- [ ] **Step 3: Add CSS for the world + z-index layering**

Append to `src/index.css`:
```css
/* --- V2 world --- */
.app-root { position: relative; }
.cine-world { position: relative; z-index: 2; }
.cine-scene { position: relative; min-height: 100vh; display: flex; align-items: center; padding: clamp(4rem, 8vh, 8rem) clamp(1.5rem, 6vw, 8rem); }
```

- [ ] **Step 4: Delete legacy worlds**

Run: `rm src/core/scene-engine/HorizontalWorld.tsx src/core/scene-engine/VerticalWorld.tsx`
Then remove any remaining imports (there should be none after App rewrite). If `gsap`/`ScrollTrigger` are now unused project-wide, leave the dependency but ensure no dead imports.

- [ ] **Step 5: Verify build + visual**

Run: `npm run typecheck && npm run build`
Expected: PASS.
Then use the `run` skill to start `npm run dev` and screenshot. Expected: page scrolls vertically; a cinematic desert backdrop is visible behind content and changes as you scroll; glass shapes float. (Scenes still old-styled — that's fixed next.)

- [ ] **Step 6: Checkpoint** — report Task 8 done.

---

### Task 9: Generalize + restyle ProjectScene (4 showcases)

**Files:**
- Modify: `src/components/scenes/ProjectScene.tsx`, `src/index.css`

**Interfaces:**
- Consumes: `useProjects`, `scene.projectId`, `ProjectDetail`, `Picture`, animation presets.
- Produces: `ProjectScene` renders the project named by `scene.projectId` (fallback `docucaine`). Docucaine keeps the app-window mock; others render a large stat + highlight list. Registry entry unchanged.

- [ ] **Step 1: Rewrite ProjectScene**

Replace `src/components/scenes/ProjectScene.tsx` with a version that reads `scene.projectId`:

```tsx
import { motion } from 'framer-motion';
import { useProjects } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { ProjectDetail, ProjectsFrontmatter, SceneConfig } from '@/types/content';

export function ProjectScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useProjects();
  const id = (scene.projectId ?? 'docucaine') as keyof ProjectsFrontmatter;
  const p = frontmatter[id] as unknown as ProjectDetail;
  const setAssistant = useWorldStore((s) => s.setAssistant);

  return (
    <div className="project-showcase">
      <motion.p className="eyebrow" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
        {scene.mission} · Project
      </motion.p>
      <motion.h2 className="display-xl" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        {scene.title}
      </motion.h2>
      <motion.p className="lede" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
        {p.tagline}
      </motion.p>

      {p.metric && (
        <motion.p className="project-metric" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
          <span className="metric-value">{p.metric.value}</span>
          <span className="metric-label">{p.metric.label}</span>
        </motion.p>
      )}

      <motion.ul className="project-highlights" variants={stagger(0.09, 0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        {p.highlights.map((h) => (
          <motion.li key={h} variants={revealUp}>{h}</motion.li>
        ))}
      </motion.ul>

      {p.stack && (
        <motion.ul className="project-stack" variants={stagger(0.05)} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {p.stack.map((s) => <motion.li key={s} variants={revealUp}>{s}</motion.li>)}
        </motion.ul>
      )}

      <motion.button className="btn-ghost" onClick={() => setAssistant(true)} variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Ask about {scene.title} <Icon name="arrow" size={17} />
      </motion.button>
    </div>
  );
}
```

(Docucaine's app-window mock is intentionally dropped in favor of a cleaner, less-boxy showcase per brief §1/§6. If the app-window is still wanted for Docucaine specifically, gate it behind `id === 'docucaine' && p.window` and render below the highlights — optional.)

- [ ] **Step 2: CSS for showcase**

Append to `src/index.css`:
```css
/* --- V2 project showcase --- */
.project-showcase { max-width: 60rem; display: flex; flex-direction: column; gap: 1.4rem; }
.project-metric { display: flex; align-items: baseline; gap: 0.8rem; margin: 0.5rem 0; }
.project-metric .metric-value { font-family: var(--font-display); font-size: clamp(3rem, 9vw, 7rem); line-height: 0.9; color: var(--accent); }
.project-metric .metric-label { color: var(--ink-muted); max-width: 14rem; }
.project-highlights { list-style: none; display: flex; flex-direction: column; gap: 0.9rem; font-size: clamp(1.05rem, 1.6vw, 1.4rem); color: var(--ink); }
.project-highlights li { padding-left: 1.4rem; position: relative; }
.project-highlights li::before { content: ''; position: absolute; left: 0; top: 0.6em; width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--accent); }
.project-stack { list-style: none; display: flex; flex-wrap: wrap; gap: 0.6rem; }
.project-stack li { font-family: var(--font-mono); font-size: 0.8rem; color: var(--ink-muted); border-bottom: 1px solid var(--line); padding-bottom: 2px; }
```

- [ ] **Step 3: Verify build + typecheck (unblocks Task 3's note)**

Run: `npm run typecheck && npm run build`
Expected: PASS — ProjectScene now matches the generalized frontmatter type.

- [ ] **Step 4: Visual check**

`run` skill: dev server; scroll to scenes 06–09. Expected: four distinct showcases (Docucaine, LotVue, Squarebox, TS-bPASS), each with big title, tagline, a large metric, highlight bullets — no card/window boxes.

- [ ] **Step 5: Checkpoint** — report Task 9 done.

---

### Task 10: Global CSS foundation + SceneShell restyle

**Files:**
- Modify: `src/index.css`, `src/components/layout/SceneShell.tsx`

**Goal:** Establish the reduced-UI, big-type visual language used by all scenes: display type scale, `.eyebrow`, `.display-xl`, `.lede` utilities; remove card/border/box chrome from `SceneShell`; ensure scenes read on top of the cinematic background (text legibility scrim).

**Interfaces:**
- Produces: CSS utility classes `.display-xl`, `.display-lg`, `.eyebrow`, `.lede`, `.text-scrim`; restyled `SceneShell` that no longer renders its own per-scene `background` (the world owns the background now) and drops boxed framing.

- [ ] **Step 1: Restyle SceneShell**

Replace `src/components/layout/SceneShell.tsx` with:

```tsx
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { revealUp } from '@/core/animation/presets';

interface Props {
  mission: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Minimal scene frame for V2: a small mission eyebrow and a breathing content
 * column. The background is owned globally by CinematicBackground, so scenes no
 * longer render their own — they just compose content over the shared world.
 */
export function SceneShell({ mission, title, children, className }: Props) {
  return (
    <div className={cn('scene-shell', className)}>
      <motion.p className="eyebrow" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
        <span className="eyebrow-num">{mission}</span>
        <span className="eyebrow-title">{title}</span>
      </motion.p>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Add foundation utilities**

Append to `src/index.css`:
```css
/* --- V2 typography + layout foundation --- */
.scene-shell { position: relative; width: 100%; max-width: 68rem; display: flex; flex-direction: column; gap: 1.5rem; }
.eyebrow { display: inline-flex; align-items: center; gap: 0.7rem; font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--accent); }
.eyebrow-num { opacity: 0.8; }
.eyebrow-title { color: var(--ink-muted); }
.display-xl { font-family: var(--font-display); font-weight: 600; line-height: 0.95; letter-spacing: -0.02em; font-size: clamp(2.6rem, 8vw, 6.5rem); color: var(--ink); text-wrap: balance; }
.display-lg { font-family: var(--font-display); font-weight: 600; line-height: 1; letter-spacing: -0.015em; font-size: clamp(2rem, 5vw, 4rem); color: var(--ink); }
.lede { font-size: clamp(1.1rem, 1.8vw, 1.6rem); line-height: 1.5; color: var(--ink-muted); max-width: 40ch; }
.text-scrim { /* apply on dense text blocks for legibility over imagery */ background: radial-gradient(120% 140% at 0% 0%, rgba(8,5,3,0.5), transparent 60%); border-radius: 1.5rem; }
```

- [ ] **Step 3: Verify build**

Run: `npm run typecheck && npm run build`
Expected: PASS. Note: scenes still importing `BackgroundLayer`/old `SceneShell` `background` prop will now fail typecheck because the prop was removed — those imports are fixed per-scene in Tasks 11 & 13. If typecheck fails ONLY in scene files not yet migrated, that is expected; proceed and it clears by Task 13. To avoid a red build mid-plan, migrate scenes in the same session before running a final build.

- [ ] **Step 4: Checkpoint** — report Task 10 done.

---

### Task 11: Restyle Hero + Boot scenes

**Files:**
- Modify: `src/components/scenes/HeroScene.tsx`, `src/components/scenes/BootScene.tsx`, `src/index.css`

**Goal:** Hero dominates: one big headline, minimal subtitle, one CTA, breathing space; drop the `Explorer`/split-grid card. Boot becomes a short cinematic loading-flavored intro over the night backdrop.

- [ ] **Step 1: Rewrite HeroScene**

Replace `src/components/scenes/HeroScene.tsx`:

```tsx
import { useStory, useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Reveal } from '@/components/common/Reveal';
import { Icon } from '@/components/common/Icon';
import type { SceneConfig } from '@/types/content';

export function HeroScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStory();
  const intro = frontmatter.intro;
  const { person } = useConfig();
  const scrollToScene = useWorldStore((s) => s.scrollToScene);

  return (
    <div className="hero">
      <p className="eyebrow">{scene.mission} · {person.title}</p>
      <AnimatedHeading as="h1" lines={intro.headline} emphasis={intro.emphasis} className="display-xl hero-headline" />
      <Reveal delay={0.4}><p className="lede">{person.tagline}</p></Reveal>
      <Reveal delay={0.6}>
        <button className="btn-primary" onClick={() => scrollToScene(2)}>
          {intro.cta.label} <Icon name="arrow" size={18} />
        </button>
      </Reveal>
    </div>
  );
}
```

- [ ] **Step 2: Rewrite BootScene**

Open `src/components/scenes/BootScene.tsx`. Keep its existing data reads (`frontmatter.boot`) and boot behavior (it sets `booted`), but strip boxed chrome: render the monogram + a single line + `welcome` over empty space; remove any panel/border classes. Keep the `useEffect` that calls `setBooted(true)`. Replace the returned JSX container classes with `.boot` (new, minimal) and use `.display-lg` for the headline. (Concrete: change the outer wrapper to `<div className="boot">`, keep the loading lines list but style them as mono ticker text, no border.)

- [ ] **Step 3: CSS**

Append to `src/index.css`:
```css
/* --- V2 hero + boot --- */
.hero { max-width: 22ch; display: flex; flex-direction: column; gap: 1.6rem; }
.hero-headline { margin: 0.2rem 0; }
.boot { display: flex; flex-direction: column; gap: 1rem; font-family: var(--font-mono); color: var(--ink-muted); }
.btn-primary { align-self: flex-start; display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.9rem 1.5rem; border-radius: 999px; background: var(--accent); color: var(--void); font-weight: 600; border: 0; cursor: pointer; transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s; box-shadow: 0 10px 30px -8px var(--accent-deep); }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 18px 40px -10px var(--accent-deep); }
```

- [ ] **Step 4: Verify**

Run: `npm run typecheck && npm run build`, then `run` skill screenshot of the top of the page.
Expected: huge hero headline over the sunrise backdrop, one tagline, one pill CTA; boot intro minimal.

- [ ] **Step 5: Checkpoint** — report Task 11 done.

---

### Task 12: Restyle remaining scenes (Timeline, Career, Stat, Impact, Tech, Quote, Contact)

**Files:**
- Modify: `src/components/scenes/TimelineScene.tsx`, `CareerScene.tsx`, `StatScene.tsx`, `ImpactScene.tsx`, `TechScene.tsx`, `QuoteScene.tsx`, `ContactScene.tsx`, `src/index.css`

**Goal:** Apply the minimal language to every remaining scene: remove `BackgroundLayer` usage and the old `SceneShell` `background` prop, lead with `.eyebrow` + `.display-lg`, one supporting `.lede`, progressive reveal of details; strip cards/borders/boxes. Counters (StatScene/ImpactScene) animate on enter via the existing `Counter` component.

- [ ] **Step 1: Migrate each scene off `BackgroundLayer`**

For each of the 7 files: remove the `import { BackgroundLayer }` line and remove the `background={<BackgroundLayer .../>}` prop from `SceneShell` (the shell no longer accepts it). Keep all content/data reads.

- [ ] **Step 2: Apply the type scale**

In each scene, change the primary heading wrapper to use `.display-lg` and intro copy to `.lede`; replace bordered/carded list containers with flex/grid + whitespace. Concretely per scene:
- **TimelineScene** (`origin`): heading via `AnimatedHeading className="display-lg"`; render `timeline` nodes as a horizontal/vertical set of year+label with a thin connecting line (SVG or a 1px div), no boxes.
- **CareerScene** (`journey`): companies as a vertical list, each row = role · company · period in large type; current role marked with an accent dot; no cards.
- **StatScene** (`enterprise`): metrics as a sparse grid; each metric value uses `.display-lg` + `Counter`; label in `--ink-muted`; no card backgrounds.
- **ImpactScene** (`impact`): same treatment; `impact` features as a clean list; keep `Counter` where numeric.
- **TechScene** (`arsenal`): skill groups as flowing tag rows (mono), grouped by heading; no boxed chips with borders — use subtle underline or spacing.
- **QuoteScene** (`philosophy`): the `creed`/tenets as one large centered pull-quote in `.display-lg`, tenets revealed beneath as plain lines.
- **ContactScene** (`contact`): big "let's talk" headline, email as a large link, `pills`/links as minimal inline row; one primary CTA.

Keep animation via existing presets (`revealUp`, `stagger`, `Reveal`, `Counter`).

- [ ] **Step 3: Add/trim CSS**

Append minimal layout CSS to `src/index.css` for `.timeline-v2`, `.career-list`, `.stat-grid`, `.tech-groups`, `.quote-pull`, `.contact-v2` as needed (flex/grid, gaps, no borders). Remove now-unused legacy scene CSS blocks (old `.hero-grid`, `.project-scene`, `.app-window`, `.feature-chip`, `.scene-bg`, card/border rules) to reduce clutter — search `index.css` and delete rules only referenced by removed markup.

- [ ] **Step 4: Verify full build (this clears any mid-plan typecheck reds)**

Run: `npm run typecheck && npm run build`
Expected: PASS with zero errors across all scenes.

- [ ] **Step 5: Visual sweep**

`run` skill: scroll the whole page top→bottom, screenshot each scene.
Expected: every scene minimal, big type, no boxes; background continuous; counters animate on enter.

- [ ] **Step 6: Checkpoint** — report Task 12 done.

---

### Task 13: LoadingSequence (preloader) + boot handoff

**Files:**
- Create/replace stub: `src/components/layout/LoadingSequence.tsx`
- Modify: `src/index.css`, `src/store/useWorldStore.ts` (reuse existing `booted`)

**Interfaces:**
- Consumes: `useConfig` (scene[1].backdrop = hero image), `useWorldStore` (`booted`, `setBooted`), `assetUrl`.
- Produces: full-screen overlay shown until the hero backdrop image loads (or a 2.5s cap), then fades out and sets `booted`.

- [ ] **Step 1: Implement**

Replace `src/components/layout/LoadingSequence.tsx`:

```tsx
import { useEffect, useState } from 'react';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { assetUrl, WIDTHS } from '@/core/world/worldMap';

/** Cinematic preloader: hold on a dark veil until the hero backdrop is ready. */
export function LoadingSequence() {
  const { scenes, person } = useConfig();
  const booted = useWorldStore((s) => s.booted);
  const setBooted = useWorldStore((s) => s.setBooted);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const hero = scenes[1]?.backdrop ?? 'desert_sunrise';
    const img = new Image();
    img.src = assetUrl('backgrounds', hero, WIDTHS.backgrounds[1]);
    const done = () => setBooted(true);
    img.onload = done;
    img.onerror = done;
    const cap = setTimeout(done, 2500);
    return () => clearTimeout(cap);
  }, [scenes, setBooted]);

  useEffect(() => {
    if (!booted) return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [booted]);

  if (gone) return null;
  return (
    <div className={`loader ${booted ? 'loader-out' : ''}`} aria-hidden={booted}>
      <span className="loader-mono">{person.shortName}</span>
      <span className="loader-bar"><span className="loader-fill" /></span>
    </div>
  );
}
```

- [ ] **Step 2: CSS**

Append to `src/index.css`:
```css
/* --- V2 loader --- */
.loader { position: fixed; inset: 0; z-index: 60; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.2rem; background: var(--void); transition: opacity 0.7s ease; }
.loader-out { opacity: 0; pointer-events: none; }
.loader-mono { font-family: var(--font-mono); letter-spacing: 0.3em; text-transform: uppercase; color: var(--ink-muted); font-size: 0.8rem; }
.loader-bar { width: 160px; height: 2px; background: var(--line); overflow: hidden; }
.loader-fill { display: block; height: 100%; width: 100%; background: var(--accent); transform-origin: left; animation: loader-load 2.2s cubic-bezier(0.16,1,0.3,1) forwards; }
@keyframes loader-load { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

- [ ] **Step 3: Verify**

Run: `npm run typecheck && npm run build`; `run` skill reload page.
Expected: brief dark loader with name + progress bar, then fade to hero.

- [ ] **Step 4: Checkpoint** — report Task 13 done.

---

### Task 14: WorldHud recede + ScrollProgress

**Files:**
- Modify: `src/components/layout/WorldHud.tsx`, `src/index.css`
- Create/replace stub: `src/components/layout/ScrollProgress.tsx`

**Goal:** Navigation recedes (brief §9): keep the scene dots but make them minimal and low-contrast until hover; keep the mission label subtle. Add a thin top scroll-progress bar.

- [ ] **Step 1: ScrollProgress**

Replace `src/components/layout/ScrollProgress.tsx`:

```tsx
import { useWorldStore } from '@/store/useWorldStore';

/** Thin ambient progress rail pinned to the top edge. */
export function ScrollProgress() {
  const progress = useWorldStore((s) => s.progress);
  return (
    <div className="scroll-progress" aria-hidden>
      <span className="scroll-progress-fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
```

- [ ] **Step 2: Recede WorldHud**

In `src/components/layout/WorldHud.tsx`, keep the component but: drop the big top-right percent block (superseded by ScrollProgress) or keep it very subtle; keep `hud-dots` nav. Add class `hud-recede` to the root elements. Ensure dots are tiny and dim by default.

- [ ] **Step 3: CSS**

Append to `src/index.css`:
```css
/* --- V2 progress + receding hud --- */
.scroll-progress { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 40; background: transparent; }
.scroll-progress-fill { display: block; height: 100%; width: 100%; transform-origin: left; background: linear-gradient(90deg, var(--accent), var(--accent-glow)); }
.hud.hud-dots { z-index: 40; }
.hud-dots .dot { opacity: 0.35; transition: opacity 0.3s, transform 0.3s; }
.hud-dots:hover .dot { opacity: 0.7; }
.hud-dots .dot.active { opacity: 1; }
```

- [ ] **Step 4: Verify**

Run: `npm run typecheck && npm run build`; screenshot.
Expected: thin top progress bar fills as you scroll; nav dots dim, brighten on hover.

- [ ] **Step 5: Checkpoint** — report Task 14 done.

---

### Task 15: CommandPalette — hidden by default, floating button + hotkey

**Files:**
- Modify: `src/components/assistant/CommandPalette.tsx`, `src/index.css`

**Goal:** Assistant hidden by default; a small floating button (bottom-right) + `⌘K`/`Ctrl+K` opens it (brief §10). Keep ALL existing search/NLP/command logic.

- [ ] **Step 1: Add floating trigger + hotkey**

In `CommandPalette.tsx`: confirm it reads `assistantOpen`/`toggleAssistant` from the store. Add a global keydown listener for `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'` → `preventDefault()` + `toggleAssistant()` (the config hotkey is `mod+k`). Render, when closed, a small floating button `.palette-fab` (bottom-right) with a `⌘K` hint that calls `setAssistant(true)`. Keep the palette panel markup for the open state; ensure it mounts/unmounts via `AnimatePresence` so it is truly hidden by default.

- [ ] **Step 2: CSS**

Append to `src/index.css`:
```css
/* --- V2 assistant fab --- */
.palette-fab { position: fixed; right: 1.4rem; bottom: 1.4rem; z-index: 45; display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.6rem 0.9rem; border-radius: 999px; background: color-mix(in oklab, var(--surface-raised), transparent 10%); border: 1px solid var(--line); color: var(--ink-muted); backdrop-filter: blur(10px); cursor: pointer; transition: transform 0.3s, color 0.3s; }
.palette-fab:hover { transform: translateY(-2px); color: var(--ink); }
.palette-fab kbd { font-family: var(--font-mono); font-size: 0.7rem; }
```

- [ ] **Step 3: Verify**

Run: `npm run typecheck && npm run build`; `run` skill.
Expected: no palette on load, only a small FAB; `⌘K`/`Ctrl+K` and clicking the FAB open it; existing search/commands still work; scrolling inside it does not move the world (existing `.palette` prevent rule).

- [ ] **Step 4: Checkpoint** — report Task 15 done.

---

### Task 16: Micro-interactions, reduced-motion audit, performance, final verification

**Files:**
- Modify: `src/index.css` (polish), any scene needing hover depth; verify `useReducedMotionSync` wiring.

**Goal:** Add subtle micro-interactions (button hover depth already added; add glass reflection on hover for interactive elements, blur-reveal already via presets, gradient movement on hero); confirm reduced-motion path; confirm perf.

- [ ] **Step 1: Reduced-motion audit**

Force `prefers-reduced-motion: reduce` (DevTools rendering emulation, or set `reducedMotion` true). Verify: native scroll (no Lenis), `GlassField` returns null, `.cine-backdrops` transform disabled, backdrop shows scene[0] statically, scenes still readable, no animation jank.
Expected: everything legible and static-but-elegant.

- [ ] **Step 2: Micro-interaction polish**

Add subtle ambient gradient movement behind the hero and hover depth on `.btn-ghost`/links (reuse `EASE`). Keep everything under ~250ms–600ms and `transform`/`opacity` only. Add `@media (prefers-reduced-motion: reduce)` guards to any new keyframe animation.

- [ ] **Step 3: Performance check**

Run: `npm run build` and inspect output sizes.
Expected: no single JS chunk unreasonably large; images are the WebP assets from `public/assets` (served, not bundled). Then `run` skill + Chrome DevTools Performance: scroll and confirm ~60fps (frames mostly green, no long tasks > 50ms during scroll). If a layer janks, ensure it uses `transform`/`opacity` and `will-change`.

- [ ] **Step 4: Full regression sweep**

Run: `npm run typecheck && npm test && npm run build`
Expected: all PASS.
`run` skill: full top→bottom scroll on desktop viewport, then a mobile viewport (e.g. 390×844). Expected desktop: continuous cinematic world, floating glass, 13 scenes minimal + big type, 4 project showcases, loader, progress bar, receding nav, hidden assistant with FAB + ⌘K. Expected mobile: vertical scroll (smooth off), scenes stack and remain legible, glass hidden or reduced.

- [ ] **Step 5: Checkpoint** — report Task 16 done. Implementation complete; hand back to user for commit.

---

## Self-review notes

- **Spec coverage:** world engine (T8), continuity background (T6), assets/optimize (T1), day-cycle mapping (T3), glass (T7), scene restyle all 13 (T10–T12), 4 project showcases (T3+T9), loading (T13), scroll progress + receding nav (T14), assistant FAB+hotkey (T15), micro-interactions + perf + reduced-motion (T16), kept-intact engine (constraints + T3/T9 keep registry & content). All spec sections map to a task.
- **Type consistency:** `srcset/assetUrl/WIDTHS/backdropStops/backdropOpacity/activeSceneIndex` defined in T2 and consumed unchanged in T5/T6/T7/T8/T13. `SceneConfig.backdrop/glass/overlay/projectId` defined in T3 and consumed in T6/T7/T3-config/T9. `pointer/setPointer` defined in T4, consumed in T6/T7/T8. `ProjectDetail` defined in T3, consumed in T9.
- **Known cross-task typecheck ordering:** removing `SceneShell`'s `background` prop (T10) and `BackgroundLayer` usage transiently breaks scene files until migrated (T11–T12). Execute T10→T12 in one session before treating a red typecheck as failure; T12 Step 4 is the gate that must be green.
- **Testing honesty:** real automated tests exist only for pure logic (T2) and asset output (T1). Visual tasks are verified by typecheck + build + browser observation, as stated in Global Constraints — no fake "renders without crashing" tests.
