# Portfolio V2 — Cinematic World (Design Spec)

Date: 2026-07-09
Branch: `v2-cinematic`
Status: Approved (design), pending implementation plan

## Goal

Turn the V1 portfolio (a section-based site with animations) into an interactive
product experience — Apple-keynote / AAA-game-website feeling. Less UI, more
storytelling. One continuous cinematic world instead of jumping between sections.

**Hard constraint (from brief):** Do NOT change the architecture. Keep the
content engine, the Markdown/JSON-driven system, the scene registry, the
assistant logic, the store, and the types. V2 improves visual direction,
composition, motion, and UX only.

## Decisions (locked)

1. **Assets** — Optimize the 21 source PNGs to WebP at responsive widths. No AVIF
   (no encoder installed; WebP has ~96% browser support). Lazy-load per scene.
2. **Scroll model** — Replace the desktop horizontal pinned-camera world with a
   single **vertical cinematic scroll**, unified for desktop and mobile. One fixed
   background stack behind all scenes provides continuity.
3. **Scope** — Build new shared world/motion systems, then restyle all 10 scenes.
   Keep content engine, config, scene registry, assistant, store, types intact.

## Architecture (what changes, what stays)

### Stays (do not touch behavior)
- `src/core/content/loader.ts`, `src/core/parser/frontmatter.ts`, `useContent`
- `src/core/scene-engine/sceneRegistry.tsx` (registry pattern; type→component)
- `src/core/assistant/*` (nlp, searchIndex, commands)
- `src/store/useWorldStore.ts` (extend if needed, keep API)
- `src/types/content.ts` (extend config types, backward-compatible)
- `content/*.md` and `content/config.json` content values (extend config schema
  with optional fields only; existing values keep working)

### Replaced / new
- **Remove** `HorizontalWorld.tsx` from the desktop path.
- **New** `src/core/scene-engine/CinematicWorld.tsx` — vertical Lenis-smoothed
  scroll; full-height sections; publishes global scroll progress (0..1) and active
  scene to the store. Native scroll + simple fades under reduced motion.
- Keep `VerticalWorld.tsx` only if it already implements the vertical path cleanly;
  otherwise fold it into `CinematicWorld`. Decide during planning.

## The cinematic background system

`src/components/backgrounds/CinematicBackground.tsx` (fixed, full-viewport, behind
everything, mounted once):

- **Backdrop layers** — the four hero images stacked; opacity crossfades driven by
  scroll progress so adjacent scenes blend (dawn→day→dusk→night). Never hard-swap.
- **Lighting gradient** — a scroll-driven gradient overlay tints the whole world
  through the day cycle, tying scenes into one continuous space.
- **Parallax** — backdrop translates slightly slower than content.
- **Atmospheric overlays** — `dust_particles`, `light_streaks`, `soft_glow`
  composited globally (screen/soft-light blend), opacity modulated by progress.
- Existing `ParticleField` retained as an optional ambient accent.

`src/components/backgrounds/GlassField.tsx`:
- Floating liquid-glass objects (sphere, lens, blob, capsule, ribbon, curved_wave).
- Slow autonomous drift + mouse parallax + scroll parallax. GPU transforms only.
- Positioned intentionally per scene via config, not random.

## Narrative: one day cycle (asset mapping)

Scrolling top→bottom travels dawn → day → dusk → night — the journey arc.

| # | Scene (id) | Backdrop | Signature glass | Overlay |
|---|---|---|---|---|
| 0 | boot | desert_night | — | — |
| 1 | intro (hero) | desert_sunrise | sphere + ribbon | soft_glow |
| 2 | origin | sunrise→day blend | lens | blueprint_grid |
| 3 | journey (career) | crystal_blue_desert | capsule | — |
| 4 | enterprise | crystal_blue_desert | blob | api_network |
| 5 | docucaine | desert_sunset | lens | — |
| 6 | impact | desert_sunset | ribbon | world_connection_map |
| 7 | arsenal (tech) | desert_sunset (deep) | sphere | blueprint_grid |
| 8 | philosophy | desert_night | curved_wave | — |
| 9 | contact | desert_night | capsule | light_streaks |

Config drives this. `content/config.json` scene objects gain optional fields:
`backdrop` (image key), `glass` (array of object keys + placement hints),
`overlay` (image key). Existing `background` (procedural layer name) stays valid as
a fallback so nothing breaks if a field is absent.

## Scene restyle (all 10)

Principles applied to every scene component (they keep their registry types and
data contracts; only presentation changes):
- Kill cards, borders, boxes. Compose with whitespace and large display type.
- One headline + one supporting sentence + progressive reveal on scroll.
- Content reveals on enter (IntersectionObserver / framer-motion `whileInView`),
  blur-reveal + fade + subtle rise. Counters animate on enter.

Project scenes become **immersive product showcases**, not cards:
- Docucaine → "launching a product" reveal.
- LotVue → enterprise-software framing.
- TS-bPASS → national-infrastructure scale.
- Squarebox → real-time communication platform.

(Project content is one `ProjectScene` type reused; showcase styling is driven by
config/content, staying registry-compatible.)

## Chrome: nav, assistant, loading, progress

- **LoadingSequence** (`src/components/layout/LoadingSequence.tsx`) — preloads the
  hero backdrop; boot-style reveal; hands off to the world when ready.
- **Navigation** recedes (brief §9): minimal, non-distracting; reveals on intent.
- **ScrollProgress** — thin ambient progress indicator.
- **CommandPalette** — keep all existing logic. Presentation: hidden by default,
  small floating button + `⌘K` / `Ctrl+K` to open. Cleaner, smaller.

## Micro-interactions (brief §11)

Button hover depth, glass reflections on hover, mouse parallax, smooth easing
(`cubic-bezier(0.16, 1, 0.3, 1)` from theme), blur reveals, gradient movement,
counter animations, ambient lighting. All subtle.

## Asset pipeline

Script `scripts/optimize-assets.sh` (ImageMagick `convert`, already installed):

- Backgrounds (3840×2160 source) → WebP at 1280, 1920, 2560 widths, q80.
- Glass (1024²) → WebP at 512, 1024, preserving alpha.
- Overlays (1536×1024) → WebP at 1024, 1536, preserving alpha.
- Output to `public/assets/{backgrounds,glass,overlays}/`.
- Naming: `<name>-<width>.webp`.
- Consumed via `<picture>`/`srcset` with `sizes`, `loading="lazy"`,
  `decoding="async"`. Hero backdrop eager-loaded through LoadingSequence.
- Target: hero WebP < ~400KB at 1920w; hold 60fps.

`assets_src/` (extracted PNGs) is a build input, git-ignored. The zip stays
untracked.

## Performance

- Only GPU-friendly transforms (`transform`, `opacity`) in animation loops.
- Lazy-load non-hero backdrops/glass as their scene approaches.
- Respect reduced motion: static gradient, no parallax, plain fades, native scroll.
- Single RAF loop (Lenis) drives scroll; avoid layout thrash in scroll handlers.

## Out of scope

- No architecture rewrite, no new content model, no backend.
- No AVIF (no encoder available).
- No changes to assistant NLP/search behavior (styling only).

## Success criteria

- First impression reads as a premium product/game site, not a portfolio.
- Continuous background — no visible section jumps while scrolling.
- All 10 scenes restyled: minimal UI, big type, progressive reveal.
- Real assets composed intentionally per the mapping above.
- 60fps on a mid laptop; hero interactive within ~2s on broadband.
- Content still fully driven by `content/` (edit Markdown/JSON → site changes).
- Reduced-motion and mobile paths both work.
