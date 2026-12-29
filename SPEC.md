# SPEC: alex-cv redesign

A static, prerendered, single-page portfolio. Text is HTML. The painted sea behind
it is decoration, and the page is complete without it.

## 1. Rules

1. `src/content/cv.ts` is the only source of CV facts. The page, JSON-LD, `llms.txt`,
   `resume.md` and spec previews are all generated from it. Never add `public/llms.txt`.
2. No invented systems, dates, roles or metrics. A missing fact is left out.
3. No text in WebGL. Everything in the backdrop is `aria-hidden` and ignores the pointer.
4. No backend and no third-party requests at runtime.
5. Every phase ends with `pnpm typecheck && pnpm lint && pnpm build` passing.
6. Work stays on one branch. Nothing is deployed before Phase 4 passes.

## 2. Design tokens

| Token | Value | Use |
|---|---|---|
| `sky-top` / `sky-low` | `#FAF6EE` / `#DCEAEF` | Hero background, top to bottom |
| `ocean` | `#0B2D39` | -40m |
| `abyss` | `#061B23` | -100m |
| `ink` / `ink-muted` | `#0F2A33` / `#4F6B75` | Text on light |
| `foam` / `foam-muted` | `#F4EFE6` / `#9BBAC2` | Text on dark |
| `accent` | `#C85235` | Borders, dots, underlines, active spec bounds. Never text |
| `accent-fill` | `#BE4E32` | Primary button and active SPEC MODE pill, with `#FAF6EE` text |

- Headings: Fraunces. Body: Plus Jakarta Sans. Technical text: JetBrains Mono,
  11-12px, uppercase, tracked.
- Fonts are self-hosted from `@fontsource-variable/*`, Latin subset, about 104 KB in
  total, with `font-display: swap`. Preload only the heading and body files.
- Focus rings are visible on every background. Touch targets are at least 44px.

## 3. Page

| Depth | id | Nav | Content |
|---|---|---|---|
| 0m / SURFACE | `top` | AV | Hero |
| between | `about` | About | Current paragraphs and three facts |
| -40m / BELOW THE LINE | `experience` | Experience | Roles: title, company, dates if known |
| same zone | `systems` | Systems | Ship Manifests grid, then `skills` |
| below | `testimonial` | none | Kind words |
| -100m / OCEAN FLOOR | `contact` | Contact | Footer |

`#skills` and `#testimonial` remain as ids so old links still work.

**Nav.** Fixed. `AV` left, four links, `[SPEC MODE]` pill far right. On small screens
the links go in a menu; the pill stays visible.

**Hero.** `h1` is `Alex Valle`. In order:
- Status pill `• AVAILABLE FOR Q1 2027`
- Name
- "Deterministic harnesses for non-deterministic systems."
- "React, Vue, R3F, and spec-driven AI agents"
- `Explore Systems`, linking to `#systems`
- `COPY LLMS.TXT →`

No art behind any of it. The rail `0m / SURFACE ↓` sits at the right edge in open sky,
above the waves.

**Ship Manifests.** One `<article>` per system in a horizontal grid with 1px
translucent borders and no shadows. Columns: `System Name`, `Stack / Contract`,
`Role / Outcome`, `Inspect Spec →`. Below 768px each row stacks with visible labels.
`Inspect Spec →` expands the row to show its JSON.

| System | Stack | Role / outcome, from `cv.ts` |
|---|---|---|
| Real-time point of sale, SuperSonic POS | React, GraphQL, React Native | Senior Software Engineer. Real-time features end to end; led the authentication revamp for PCI compliance |
| Department of Defense software, TheIncLab | React, TypeScript | Software Engineer. Delivered mission-critical software; technical lead for junior developers |
| Booking system, The WELL | Nuxt, PostgreSQL, Redis | Frontend Engineer. High-traffic booking with real-time availability; directed the frontend roadmap |
| This site | React, Tailwind CSS, R3F | Prerendered static site; one content source generates the page, JSON-LD and `llms.txt` |
| Spec-Driven Agent Workflow | Claude Code, Firstmate, no-mistakes, SPEC.md | Designer & operator. Directs AI agents through an approved spec, isolated workspaces and automated checks; no change merges without human approval |

**Skills.** All 22 stay, as a `<dl>` with the existing four groups. The filter buttons
and drawn icons go.

**Kind words.** Jeremy Ramos's three excerpts stay word for word, in a `<figure>` with
the LinkedIn source link.

**Footer.** "Let’s build something durable." with `Copy Resume (Markdown)`, Email,
GitHub and LinkedIn. Under GitHub, `VIEW COMMIT HISTORY →` links to
`https://github.com/krystlc/alex-cv/commits/main`.

**Copy buttons.** Each copies its generated file, announces success through
`role="status"`, and offers a link to the file if copying fails. The clipboard call
must start inside the click handler, or Safari can refuse it.

## 4. Backdrop

### Keeping text readable

The waterline is fixed to the bottom of the hero and scrolls with the page. A plain
CSS layer paints the sky above it and the ocean-to-abyss gradient below it. Text is
therefore always on light or on dark, never on a blend, even with no JavaScript.

Back to front: CSS colour, sprites or canvas, front wave (inline SVG in HTML), text.
The front wave stays in HTML so canvas lag during fast scrolling never shows a seam.

### Layers

| Layer | Placement | Motion |
|---|---|---|
| Clouds 1-3 | Right of the hero text; on phones, between text and waves | Drift within a fixed range, never behind text or the rail |
| Waves 1-4, plus front wave | Bottom 30% of the hero | Gentle sine sway |
| Cottage | Far right, between waves 1 and 2 | None |
| Tugboat | Between waves 2 and 3 | `Math.sin(t)` bob and slight tilt |
| Light rays | Ocean zone | Slow opacity change |
| Jellyfish 1-2 | Outer margins of the ocean zone | Drift and pulse |
| Kelp left and right | Bottom corners of the footer | Sway from the root, at most 2 degrees |

- Waves always cover the bottom 15% of the tugboat and the bottom 16% of the cottage.
- Kelp overhangs its cut edges by at least 4%. It never overlaps footer text; on
  phones the footer leaves clear space for it below the text.
- Jellyfish opacity is 8-12%, and 8% on phones. Where rays overlap them behind text,
  the combined opacity stays at or below 12%.

### Rendering modes

| Mode | When | What |
|---|---|---|
| Static | `prefers-reduced-motion: reduce`, or no JavaScript | Sprites, no motion |
| CSS | Touch screens with a short edge under 768px, Save-Data, `deviceMemory` or `hardwareConcurrency` of 4 or less, or no WebGL2 | Sprites with transform-only CSS motion |
| R3F | Everything else | Canvas |

- The prerendered HTML always contains the sprite images. R3F replaces them only
  after it has drawn its first frame.
- R3F textures use those same `<img>` elements, so nothing downloads twice.
- If R3F averages under 45fps for 3 seconds, switch to CSS mode for the visit.
- Pause when the tab is hidden. Cap pixel ratio at 1.5. Respond live if the
  reduced-motion setting changes.

### Keeping R3F out of prerendering and first paint

- `Scene.tsx` is the only file that imports `three` or `@react-three/fiber`.
- `Backdrop.tsx` loads it with `React.lazy`, and only from an effect after first paint.
  Effects do not run in `renderToString`, so prerendering never loads it.
- Register only the needed classes with `extend` and R3F's `createRoot`. Do not use
  `<Canvas>`, which includes all of `three`.
- Pin `@react-three/fiber` 9.8.2 and `three` 0.182.0. Later `three` versions log a
  deprecation warning with this R3F version.

### Sprites

- Originals: `art/sprites/<name>.webp`, committed but not deployed.
- Served: `public/assets/<name>.webp` (large) and `<name>-sm.webp` (small).
- `scripts/encode-sprites.mjs` holds the crops and settings and rebuilds all 18 files.
- `<img>` uses `srcset` and `sizes`, with explicit width and height. Images below the
  hero use `loading="lazy"`.

### Budgets

| Item | Limit |
|---|---|
| First-load JavaScript | 80 KB gzip |
| Scene file, loaded after first paint | 190 KB gzip |
| Hero sprites | 120 KB small, 350 KB large |
| All sprites | 300 KB small, 850 KB large |

## 5. Depth and SPEC MODE

- `src/state/depth.ts` is a small store read with `useSyncExternalStore`. Depth is
  0 at the top, -40 when `#experience` reaches the top of the screen and -100 at the
  end of the page, linear in between. The backdrop, rail and overlay all read it.
- `[SPEC MODE]` is a button with `aria-pressed`; Escape also closes it. Its code loads
  on first use.
- The overlay shows live depth, FPS, viewport size, outlines and names of the section
  components, and compact JSON for the active section. The JSON is built from `cv.ts`.
- Overlay text sits on `abyss` panels at 86% opacity or more. The overlay does not block
  scrolling or clicks. On phones it is one bottom panel. FPS is measured only while open.

## 6. Generated files

- `llms.txt`: summary, availability, experience, systems, AI-agent workflow, skills,
  recommendation, contact. Workflow claims come from `cv.ts` and this repo only.
- `resume.md`: the CV sections only.
- JSON-LD stays a `ProfilePage` whose `mainEntity` is the `Person`.
- `pnpm dev` serves both text files too.
- Deploy with `gh-pages -d dist --nojekyll`.

## 7. Phases

### Phase 2: Canvas
**Scope:** dependencies, tokens, fonts, sprites, depth store, backdrop; remove `src/ocean`.
**Files:** `package.json`, `pnpm-lock.yaml`, `vite.config.ts` (CSS path fix, font
preload), `index.html` (fonts), `src/index.css` (tokens), `src/App.tsx`,
`src/content/cv.ts` (remove `scene`), `src/state/depth.ts`, `src/backdrop/*`,
`scripts/encode-sprites.mjs`, `art/sprites/*`, `public/assets/*`.
**Accept when:**
- `dist/index.html` has the sprite images, no `<canvas>`, and no reference to the scene file.
- The scene file is requested only after first paint, and never in static or CSS mode.
- Served under `/alex-cv/`, there are no 404s, console errors or hydration warnings.
- Tugboat water, the island edge and kelp cuts stay hidden through a full motion cycle
  at 390, 768, 1440 and 1920px.
- Budgets are met. Typecheck, lint and build pass.

### Phase 3A: Layout and content
**Scope:** nav, hero, About, Experience, Ship Manifests, Skills, Kind words, footer.
**Files:** `src/content/cv.ts`, `src/App.tsx`, `src/index.css`, `src/ui/*`.
**Accept when:**
- All section 3 text is in the prerendered HTML, with one `h1` and ordered headings.
- All 22 skills and all three excerpts are present.
- Every nav link and old `#` link works, by keyboard too.
- Typecheck, lint and build pass.

### Phase 3B: Spec mode and generated files
**Starts after 3A.** **Scope:** overlay, copy buttons, `resume.md`, `llms.txt`, JSON-LD.
**Files:** `src/ui/SpecOverlay.tsx`, `src/ui/SpecToggle.tsx`, `src/ui/CopyButton.tsx`,
`src/content/specs.ts`, `src/prerender.ts`, `vite.config.ts`, and small edits to mount
them in the 3A components.
**Accept when:**
- The overlay reads 0m at the top, -40m at Experience and -100m at the end.
- Copied text matches the generated files byte for byte; a blocked clipboard shows the link.
- `llms.txt` and `resume.md` load in both dev and build.
- JSON-LD parses. Typecheck, lint and build pass.

### Phase 4: QA and release preparation
**Scope:** fixes only, plus `README.md`, a new `public/og.jpg` (1200x630, from the new
hero) and matching alt text, and `--nojekyll` in the deploy script.
**Accept when:**
- No overflow, clipping or art behind hero text at 390, 768, 1440 and 1920px.
- Text contrast is at least 4.5:1, measured on screenshots, including over jellyfish and rays.
- R3F holds 60fps on a desktop. CSS mode holds 60fps on a real mid-range phone.
- Reduced motion shows no movement. With JavaScript off, all content is readable.
- Lighthouse mobile: accessibility and SEO 100, performance 90 or more.
- Typecheck, lint and build pass. Deployment is a separate, approved step.
