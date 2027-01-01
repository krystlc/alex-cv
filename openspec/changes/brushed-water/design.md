# Design

## Context

- `scenes.ts` has the data. `streams.ts` has the one formula for all lines. `Sprites.tsx` draws the still version as
  SVG in the prerendered page. `Scene.tsx` measures those elements and draws the same data with shaders.
  `backdrop.css` has the places, and the motion of the CSS mode.
- The base commit is `cb3ffa7`.
- The planning environment could not start a browser. The pictures and numbers below come from a prototype that
  calculates each pixel from the real `scenes.ts` and `streams.ts`. Its picture of the present site shows the same
  edge, marks and lines as the picture in BAD-77. The code in this file did not run in a browser.

### The present lines against the goal picture (BAD-75)

All sizes are in CSS pixels. The goal picture has a density of 2.

| | Present site | Goal picture | Version B |
|---|---|---|---|
| Width of a line, median | 1.3 (waves), 2.6 to 3.2 (curtain) | 4.1 to 4.7 | 4.2 to 4.9 |
| Width along one line, 5% to 95% | Smooth change, one slow wave | 3.6 to 5.2, irregular | 3.1 to 5.7, irregular |
| Small bends (RMS) | 0.02 (waves), 0.1 (top of the curtain) | 0.5 to 0.8 | 0.5 to 0.8 |
| Distance between lines | 2 to 19 in a curtain; they come together in knots | 27 to 35, almost even | 17 to 40 |
| Strength along one line | Constant | Changes by 20 to 35% | Changes by 20 to 40% |
| Color of a line | Near black (`#35112f`) at 0.9 | The water color, darker (`#7b3852` on `#bd748f`) | `#4a1438` at 0.74 |
| Strength near the text | Lines of 0.12 cross the text | 61, 54, 48, 38, 18, then 4 levels | 0.74 to 0.06 in 11 lines |
| Behind the text | 10 to 40 thin lines | Streams 75 to 120 high, with a step of 8 to 12 levels | The same streams, no lines |
| Paper grain (standard deviation) | 0.7 (color gradient only) | 1.9 | 2.0 |

### What draws the edge at the waterline (BAD-77)

The mean step of brightness across the waterline, at 1440px, with one part at a time:

| Part | Step | Why |
|---|---|---|
| Glints | 28.9 | 110 bright patches (`#dcfff3`) start at 2% of their box. The front wave, which is in front, cuts them straight |
| Rays | 9.4 | `fade` starts at 0.45 exactly at the waterline |
| Lines of `about-body` | 4.4 | The first levels are less than `amp` below the top, so the edge cuts them too |
| All three | 33.7 | |
| None of them | 1.2 | The water colors already agree |

So the glints are the largest part. The curtain and the end of the surface scene do not cause the edge.

### What turns now (BAD-76)

15 animals have `motion: 'swim'`. In canvas mode, ten of them turn (`scale.x` goes through 0). The five riders of the
curtains do not turn there, but they do in CSS mode (`about-turn`). No other animal turns to its other side:
squids, octopus, jellyfish and bubbles tilt by 3 degrees or less. The three swimmers over a title already cross.

## Goals / Non-Goals

**Goals:** brush lines as in the goal picture, no turns, and no edge at the waterline, with one picture in all modes.

**Non-Goals:** new paintings, new section colors, foam or splashes, lines that react to the pointer, a change to the
swimmers over the titles. No picture or design from a film is a source: only "more life" is.

## Decisions

1. **Version B.** The prototype had three versions. A (2.3px lines, 16 in a curtain) still looks clean. C (5.2px, 9 lines,
   more swell) is too heavy on a phone. B is nearest to the goal. The owner can choose a different one: only numbers change.
2. **Brush numbers are in pixels.** A bend of 1.8px must not become 5px in a high box. The shader knows the size of its
   box. The still version cannot, so each band with lines has a height that changes little between screens, and `tall`
   gives that height at 1440 × 900. Curtains are 330 to 373px high on usual screens. In a very low window the lines are
   thinner, and the tests check that they stay apart.
3. **A line is a closed shape in the still version.** SVG strokes have one width. The shape has an upper and a lower edge of
   100 points each. There are 79 lines and not 282, so the page does not become larger.
4. **No lines in the section bodies.** They caused the lines behind the text. The new band `about-head` has the lines at
   the top of About, and the curtains have them in the other sections. Contact keeps the four lines of its floor.
   This also removes `pack` and `margins`.
5. **Lines come together less.** `bunch` of the curtains goes from 4.4 to 2. Wide lines would touch in the present knots.
6. **The grain is one HTML layer over the canvas.** It is thus the same in all modes, with no shader work. It is a small SVG
   noise tile in the stylesheet. Rejected: grain in each shader, which is slower and different from the still version.
7. **The glints are removed, not made weaker.** They cause 86% of the edge, and weak ones still look like marks.
8. **The light is strongest in the open water.** It starts from 0 at the waterline, has its maximum at half of `--calm`, and
   is weak where the text starts. A first try with more light at the text gave 3.8:1.
9. **Near animals float, all others cross.** A large animal that leaves the page would leave an empty place beside the
   text. A crossing animal needs a free strip of water, so those animals are above or below the text.
10. **SPEC MODE draws the middle of each line.** It only operates with JavaScript, so React can draw the single lines. The
    outline of a brush shape would be a double line.

11. **The sea is painted stroke by stroke** (second round). Three equal lines at even distances in each wave looked mechanical.
    Each line of a wave now has its own place, strength, start and end. Three versions were compared with the goal at 390, 1440 and
    1920px: A (different distances, counts and strengths), B (A, and strokes that start and end, with quiet water between them)
    and C (B, and more swell, different in each wave). A still fills the sea with full lines, and B is flat on a desktop. C is nearest to the
    goal, because its lines rise and fall. It is the one in the code.
12. **The swell is large only where nothing floats.** A crest hides a part of what stands behind it. Wave 3 (boat) and wave 2 (island)
    thus move less than waves 1 and 4. The stylesheet sinks the two from the lowest point of their waves, `top + 2 * crest`, and a test checks this.
13. **Each edge between two colors of a curtain is on a line.** The third one was between two lines, and looked like cut paper.

## How to build it

### Part 1: animals

`Motion` becomes `'drift' | 'bob' | 'hover' | 'cross'`. Delete `'swim'`.

- **`hover`**: up and down by `reach` (share of the height) with a tilt of `turn`, as `bob`, and also to the sides by
  `0.8 * reach` of the width, with a period of `1.7 * period`. `mirror` gives the side that it shows.
- **`cross`**: a new field `route: { start, crossing, heading }`. `start` is the share of the way that is already done at
  rest, `crossing` is the time for the full way in seconds, and `heading` is 1 (to the right) or -1. `period`, `reach` and
  `turn` are 0. `faceOf` gives `route.heading * paintings[name].heading`. A rider keeps `level`, and its `start` and
  `crossing` go into `route`.

The way of a far animal is `W + 2w` (`W`: page width, `w`: its width). It starts 0.5w out of view and ends 0.5w out of view:

```ts
/** Left edge of a creature that crosses, in the units of `page` and `width`. */
export function crossAt({ start, crossing, heading }: Route, page: number, width: number, seconds = 0) {
  const gone = start + seconds / crossing;
  const share = gone - Math.floor(gone);
  return (heading > 0 ? share : 1 - share) * (page + 2 * width) - 1.5 * width;
}
```

A rider keeps its present way: from -0.1 to 1.1 of the river. This is always out of view: 0.1 of the river is 102px or more,
and half of the largest rider is 76px. It has no more movement to the sides.

**Animals**

| Animal | Motion | Values |
|---|---|---|
| `about-fish-1` | hover, looks right (`mirror`) | period 11, reach 0.05, turn 2.5 |
| `about-fish-2` | hover, looks left | period 8, reach 0.07, turn 3 |
| `about-fish-3` | hover, looks left | period 9.5, reach 0.06, turn 3 |
| `deep-barracuda` | hover, looks right (`mirror`) | period 13, reach 0.08, turn 2 |
| `dusk-barracuda` | hover, looks left | period 15, reach 0.06, turn 1.5 |
| `far-whale` | hover, looks left | period 24, reach 0.04, turn 1 |
| `about-far-fish-1` | cross to the left | start 0.5, crossing 140 |
| `about-far-fish-2` | cross to the right | start 0.1, crossing 170 |
| `deep-far-barracuda` | cross to the left | start 0.45, crossing 150 |
| `dusk-far-barracuda` | cross to the right | start 0.73, crossing 170 |
| `reef-fish-1`, `reef-fish-2` | rider, to the right | start 0.13 and 0.61, crossing 95 and 130, as now |
| `systems-far-barracuda`, `systems-barracuda` | rider, to the right | start 0.33 and 0.62, crossing 210 and 130, as now |
| `skills-barracuda` | rider, to the right | start 0.4, crossing 190, as now |

At 1440px a far fish goes 1540px in 140 seconds: 11px each second. All other animals, and the three swimmers over the
titles, do not change.

**Places in `backdrop.css`.** All animals that cross get the class `creature--cross`. For the far ones, remove `left` and
`right` from each rule and use one rule for the place:
`left: calc(var(--share) * (100% + 2 * var(--w)) - 1.5 * var(--w))`. `--share` is `start`, or `1 - start` to the left.
Keep them out of the text at each size:

| Animal | Phone | 64rem and wider |
|---|---|---|
| `about-far-fish-1` | `bottom` as now | `bottom: calc(var(--rise) + 0.6 * var(--shore))` |
| `about-far-fish-2` | not shown, as now | `bottom` as now |
| `deep-far-barracuda` | `top` as now | `top: calc(0.6 * var(--calm))` |
| `dusk-far-barracuda` | `top` as now | `top: calc(0.55 * var(--calm))` |

**CSS mode.** The animals that cross use one animation. `--at` is the share of the way at rest, `--way` is its length:
`calc(100vw + 2 * var(--w))` with `--at: start` for a far animal, and `1.2 * max(100vw, 64rem)` with
`--at: (start + 0.1) / 1.2` for a rider. A rider goes straight in this mode and does not follow its line.

```css
[data-backdrop='css'] .creature--cross {
  animation: traverse var(--crossing) linear calc(-1 * var(--at) * var(--crossing)) infinite;
}
@keyframes traverse {
  from { translate: calc(-1 * var(--at) * var(--way) * var(--heading)); }
  to { translate: calc((1 - var(--at)) * var(--way) * var(--heading)); }
}
[data-backdrop='css'] .sprite--hover {
  animation: bob var(--period) infinite, sidle calc(1.7 * var(--period)) infinite;
}
```

`sidle` is the present keyframes `swim` with `0.8 * var(--reach)`.

**Delete:** `TURN`, the `turns` property, the turn in `Picture`, `about-turn`, `--face`, `.sprite--swim`.

### Part 2: lines

**`streams.ts`**: the brush rule. Write the numbers one time, and use them for the GLSL too, as `FLOW` does.

```ts
/** Small bends of a hand: from -1 to 1. Every line has its own, from its level. */
hand(u, v, turn) = 0.5 * sin(TAU * 8.3 * u + 61 * v + 0.21 * turn)
                 + 0.32 * sin(TAU * 19.7 * u - 97 * v - 0.13 * turn)
                 + 0.18 * sin(TAU * 37.1 * u + 143 * v)
/** Pressure of the brush, as a factor of the width: 0.66 to 1.34. */
press(u, v, turn) = 1 + 0.2 * sin(TAU * 3.1 * u + 83 * v - 0.11 * turn) + 0.14 * sin(TAU * 8.9 * u - 47 * v)
/** Paint in the brush, as a factor of the strength: 0.6 to 1. `k` is the number of the line, modulo 3. */
load(u, k, turn) = 0.8 + 0.13 * sin(TAU * 2.3 * u + 2.1 * k + 0.09 * turn) + 0.07 * sin(TAU * 6.1 * u - 4.4 * k)
```

- `Band` gets `rough` (the largest bend, in pixels) and `tall` (pixels). The middle of a line is at
  `lineAt(...) + rough * hand(...) / height`, and half of its width is `0.5 * ink.width * press(...) / height`. The height
  is `tall` in the still version and `size.y` in the shader. The edge of a `Fill` also gets `hand`, with the same level,
  so that a line on the edge of a stream stays on it.
- `brushPath(band, v)`: the closed shape, `M0 yl10 dy…z`, with 100 steps for each edge. `UNITS` stays 1000.
  `inkPath(band, v)`: the middle only, for SPEC MODE. `linePath` stays for the fills, with 100 straight steps and `hand`.
- `inkLevels` gives `{ v, strength }`. The type `Ink` loses `pack` and `margins`.

**`scenes.ts`**

| Band | Values |
|---|---|
| Waves 1 to 4 (first round, see "The sea, second round") | `bunch` 1.1, `rough` 1.2, `tall` = (1 - `top`) × 270. Ink: from `amp` to `amp + 0.125 / (1 - top)`, count 3, width 2.9, fade 0.78, 0.5, 0.3, colors `#2f7480`, `#26697a`, `#175868`, `#104c5c` |
| Front wave | As above, but ink to `1 - amp - 0.1`, count 2, fade 0.62, 0.42, color `#0d4655`. No line goes below its box |
| `about-head` (new, `head` in `Scene`) | No fills. `cycles` 1.25, `phase` 0.8, `amp` 0.13, `bunch` 1.6, `period` 30, `rough` 1.6, `tall` 184. Ink: 0.17 to 0.92, count 6, width 3.4, color `#0a414e`, fade 0.55, 0.5, 0.4, 0.28, 0.14, 0.05 |
| Curtains | `amp` 0.17, `bunch` 2, `rough` 1.8, `tall` 353. Ink: 0.18 to 0.98, count 11, width 4.3, fade 0.74, 0.72, 0.66, 0.58, 0.44, 0.22, 0.06. Fills, `cycles`, `phase` and `period` as now |
| Ink colors of the curtains | `#4a1438`, `#1a2547`, `#15123a`, `#0b0d2b`, `#040a14`, from Experience to Contact |
| Bodies | No ink. `amp` 0.03, `rough` 2.5, `tall` 1100. `bunch` 3 in About and Experience |
| Contact body | As now, with `rough` 1.5, `tall` 760 and ink width 3.4 |
| About fills | 0.3 `#0a4452` 0.2; 0.52 `#15606c` 0.22; 0.74 `#0a3f4d` 0.35 (level, color, opacity) |
| Experience fills | 0.2 `#9a4d78` 0.3; 0.36 `#642a58` 0.45; 0.56 `#6d3d70` 0.4; 0.76 `#3f1d49` 0.45 |

**The sea, second round.** `crowd` is the value of `crowding`, and gives `bunch`. A stroke is: pixels below the crest line at 1440 × 900,
strength, and its two ends as shares of the box. A stroke with no ends goes over the full width. An end becomes thin over 0.07 of the box.

| Wave | top | crest | crowd | cycles | phase | Strokes |
|---|---|---|---|---|---|---|
| 1 | -0.07 | 0.065 | 0.58 | 1.7 | 1 | 0, 0.64; 19, 0.36, to 0.43; 31, 0.56, from 0.39 |
| 2 | 0.154 | 0.038 | 0.62 | 1.6 | 2.3 | 0, 0.56; 23, 0.74, to 0.62 |
| 3 | 0.35 | 0.03 | 0.6 | 1.5 | 3.7 | 0, 0.78; 18, 0.36, 0.44 to 0.8; 35, 0.6, to 0.52; 39, 0.44, from 0.72 |
| 4 | 0.53 | 0.07 | 0.57 | 1.25 | 1 | 0, 0.52; 22, 0.76, from 0.3; 38, 0.4, to 0.46 |
| Front | 0.77 | 0.055 | 0.6 | 1.3 | 3.9 | 0, 0.68; 19, 0.38, 0.36 to 0.8 |

Also: the third fill of the curtains is at 0.58, and the ink of `about-head` starts at 0.21. `Ink` has a list of `lines`, each with `v`, `span` and
`strength`. The GLSL is in `streamGlsl.ts`, so that only the canvas loads it.

**`Sprites.tsx`**: each line is a `<path>` with `fill="url(#<band>-load-<k>)"` and `fillOpacity` = its strength. Each band
has three gradients from left to right, with 17 stops: the ink color at opacity `load(j / 16, k)`. Draw `head` after
`body`, in a box `.head { height: calc(1.02 * var(--calm)) }` with the class `band`. With SPEC MODE on, draw `inkPath`
with `fill="none"` and a stroke. Get that state from a small context in `mode.ts`, with its provider in `App.tsx`; it
starts as `false`, so the prerendered page is equal.

**`Scene.tsx`**: `inkVertex` uses `hand`, `press` and `load`, with a new attribute for `k`. Keep the uniform names `width` and
`color`: the SPEC MODE probe reads them. `fillVertex` adds `hand`. `COLUMNS` becomes 192.

**`backdrop.css`**
- `.wave`: `width: max(108%, 64rem); left: 50%; margin-left: calc(-0.5 * max(108%, 64rem))`. On a phone the bends are too near
  each other in the present box of 421px. Do not use `transform` here: the sway uses it.
- `.wave, .band { overflow: visible }`. A crest can rise 4px over its box.
- The grain, over the canvas and below the text:

```css
.hero::after, .depths::after, .footer::after {
  position: absolute; z-index: -1; inset: 0; content: ''; pointer-events: none;
  background: url("data:image/svg+xml,…") 0 0 / 256px;
}
/* The sky has no grain. */
.hero::after { top: auto; height: var(--waves); mask-image: linear-gradient(transparent, #000 3rem); }
[data-spec] :is(.hero, .depths, .footer)::after { display: none; }
```

  The tile: a `feTurbulence` (`fractalNoise`, `baseFrequency` 0.5, 3 octaves, `stitchTiles`, seed 7, filter colors in sRGB), its red
  channel copied to alpha, then black below the middle and white above it, with an alpha of 0 at the middle and 0.1 at the
  two ends. Change the 0.1 until C7 passes.

### Part 3: waterline

- Delete `Glint`, `Glints`, `placeGlints`, `glints`, `GlintDrawing`, `Sparkle`, the two glint shaders and the line shader, `.glints`, `--spec-glint`.
- Rays: color `#c9f3ea`, source `[0.56, -1.1]`. Beams (angle, spread, light): -33, 13, 0.5; -17, 11, 0.8; -3, 12, 1; 12, 10, 0.75;
  27, 14, 0.6. `fade`: `[0, 0], [0.1, 0.13], [0.2, 0.06], [0.5, 0.05], [1, 0]`.
- The beams now overlap, so the still version cannot give each one its own stops. Add `rayAt(rays, angle)` to `scenes.ts`: the sum
  of `light * (1 - smoothstep(0, 1, |angle - beam| / spread))`. The cone gradient gets one stop for each 2 degrees.
- The water gradient of About does not change.

### Tests in `tests/backdrop.test.ts`

1. Keep "no line ever crosses the next one".
2. New, "brush lines never touch": for each band, at 400 seconds of `turn`, the lower edge of a line and the upper edge of the next one
   are 2px or more apart, at `tall` and in the lowest window (waves 192px, head 114px, curtain 224px). The prototype has 9px and 3.3px.
3. New, "the brush of the page is the formula": read the points of `brushPath` back. They agree with the formula to 0.001 of the box.
4. New, "no line crosses the waterline": at `tall` and in the lowest window, the lines of the front wave stay above the lower edge of their box, and those of `about-head` below its upper edge.
5. Change the test of the swimmers: expected faces of the nine animals that cross, and `crossAt` has the animal fully out of view at the start and at the end of
   its way, for pages of 768, 1440 and 1920px.
6. Change the test of the background: compare the wiggle of a far animal with a near one of the same painting, because they now move in different ways.
7. New, "text keeps its contrast on the brightest water": for each scene, `#f4efe6` and `muted` against the brightest color where text starts.
   That is `water[0]`, or for About `water[1]` with the full light at `fade` 0.2, each with its fills. Give 4.5 or more.
8. Second round, "the lines of the sea come together and go apart": the distance between the first two lines of each wave changes by 12% or more
   (standard deviation / mean), and no two waves have the same lines.
9. Second round, "the island and the boat stand on the lowest point of their waves": the numbers in the stylesheet agree with `scenes.ts`.
10. Second round, "each edge between two colours of a curtain has a brush line on it".
11. Second round, test 4 is stronger: the lines stay 3px or more from the waterline.

### Documentation

`SPEC.md`, section 4: the About row ("Sun rays" only), "Light rays and surface light", the "ink lines and shades are always darker"
sentence (the streams can be a little lighter; the contrast rule stays), "Streams", "Lines are strong…", "Fish swim with the head in
front, and turn round…", and the motion of the waves. Add the grain. `README.md` needs no change.

## Checks

Build the base (`cb3ffa7`) and the change in two folders, and serve each with `pnpm preview`. Do C4 to C8 on the base first. If a check
does not fail there, it does not work, and its other results are not valid.

**Screenshots.** PNG, pixel density 1, at 390 × 844, 1440 × 900 and 1920 × 1080. "Measured" screenshots use the static mode (reduced motion) and
this style, so that only the water is in the picture:
`.bar, .hero__screen, .sprite, .passer, :is(.chapter, .footer) > :not(.water) { visibility: hidden !important }`.
`W` is the top of `#about` in the picture. Put `W` at 40% of the height. Each stop is the top of the page and the start of each section.

`M` is `node openspec/changes/brushed-water/measure.mjs`. The base and B columns are from the prototype.

| ID | Command or step | Pass | Base | B |
|---|---|---|---|---|
| C1 | `pnpm typecheck && pnpm lint && pnpm test && pnpm build` | Exit code 0 | | |
| C2 | `node --test tests/backdrop.test.ts` | All pass, with the tests above | | |
| C3 | `gzip -c FILE \| wc -c` for the built files; `ls dist/assets` without hashes; `git diff cb3ffa7 -- package.json pnpm-lock.yaml` | `index.html` ≤ 38,900 bytes, `index-*.js` ≤ 74,400, `Scene-*.js` ≤ 183,000; equal file list; empty diff | | |
| C4 | `M seam shot.png W`, at three sizes. Also in canvas mode at 1440 and 1920, three times, 20 seconds apart | `step` ≤ 3, `worstColumns` ≤ 8, `brightest` ≤ 140 | 32 to 54, 103 to 111, 234 | 2, 6, 123 |
| C5 | `M contrast shot.png x y w h '#f4efe6' <muted>` for the text area of each section (from the first to the last text element), at three sizes | ≥ 4.5 for both colors | 4.8 | 4.6 |
| C6 | `M stroke shot.png x y 400` on lines 2, 4 and 6 of the Experience curtain at 1440. Find a point on each line by eye | Median width 3.4 to 5.2; 95% value ≥ 1.3 × 5% value; `wobble` 0.35 to 1 | wobble 0.12 | 4.2 to 4.9; 1.5 to 1.8; 0.5 to 0.8 |
| C7 | `M grain shot.png x y` in a plain area of About and of Skills | 1.2 to 2.8 | 0.75 | 2.0 |
| C8 | Paste `probe.js`, run `await faces()` at each stop, in canvas mode and in CSS mode (`sessionStorage.setItem('backdrop-slow', '1')`, then reload) | `flips` 0, `seenJumps` 0 and `behind` 0; `mode` and `still` are equal | `flips` > 0 | |
| C9 | Top of the page, 1440: canvas mode, with `performance.now` stopped when `data-backdrop` becomes `live`, against static mode. `M same a.png b.png 0 630 1440 220` | `mean` ≤ 1.6 | 3.1 | |
| C9b | Canvas mode, 1440, `performance.now` stopped as in C9, animals of the page hidden. `M ends shot.png x y length`: at the top of the page `420 640 172` (end of a stroke of wave 1); with the top of Experience at 360px, `330 322 160` and `1296 401 136` (lines 4 and 8 of the curtain) | `thinnest` ≤ 0.35 at each place | | |
| C10 | Reduced motion, at 390 and 1440: two screenshots of each stop, 5 seconds apart. `M same` | `most` is 0 | | |
| C11 | Run C4 and C5 of `spec-mode-wireframe/design.md` with SPEC MODE on | As that file says, without the glints. Each water line is one line | | |
| C12 | Canvas mode, 1440 × 900, density 2, a real GPU. At each stop, record 600 frames with `requestAnimationFrame`, in the two builds | Median ≤ base + 1ms, 95% value ≤ base + 2ms, and `mode` stays `live` | | |
| C13 | Look at each stop at 390, 768, 1440 and 1920, with text. In canvas mode, stay one full crossing at Systems and Skills | No line behind a paragraph; no animal behind text; the sea covers the bottom of the boat and of the island; no overflow | | |
| C14 | CSS mode, and JavaScript off, at 1440 | The same picture. In CSS mode the animals cross and float | | |
| C15 | Pictures for the owner, below | The owner agrees | | |

In the table, `\|` is a Markdown escape. Type `|` in the command.

With software WebGL, C12 is valid only as a comparison of the two builds. Record the renderer. The prototype calculates 29,568 triangles for
the lines, against 69,888 now.

**Pictures for the owner (C15).** For each ticket, before and after, side by side, with text and animals, at 390 × 844, 1440 × 900 and 1920 × 1080, density 2
(1 at 1920). Use the static mode, because the two builds then show the same moment. BAD-75: the hero, and the start of Experience at 34% of the
height. BAD-77: `W` at 38% of the height. BAD-76: canvas mode at About, four pictures at 0, 20, 40 and 60 seconds, in the two builds, and a
screen recording of 30 seconds if the tools allow it. Put them in the report folder of the task, not in the repository.

### Faults to seed

The validator makes each fault alone in a copy, and shows that the check fails.

| ID | Fault | Check that must fail |
|---|---|---|
| F1 | Put `scale.x *= Math.sign(Math.cos(t / 10))` in `Picture` | C8, canvas: `flips` |
| F2 | Put the keyframes `about-turn` back on `.sprite--hover` | C8, CSS: `flips` |
| F3 | Change `1.5 * width` to `0` in `crossAt` | C2, test 5; C8: `seenJumps` |
| F4 | Change `heading` of `dusk-far-barracuda` to -1, but not its expected face | C2, test 5 |
| F5 | Set `rough` of the curtains to 0 | C6: `wobble` |
| F6 | Set the width of the curtain lines to 12 | C2, test 2; C6 |
| F7 | Change 19.7 to 9.7 in `hand` in the GLSL only | C9 |
| F8 | Set the first `fade` of the rays to `[0, 0.45]` | C4: `step` |
| F9 | Start the ink of `about-head` at 0.02 | C2, test 4 |
| F10 | Set the second `fade` of the rays to 0.4 and the third to 0.3 | C2, test 7; C5 |
| F11 | Remove the grain rule | C7 |
| F12 | Set the alpha of the grain to 0.6 | C5 and C7 |
| F13 | Remove the SPEC MODE context, so that the brush shapes stay | C11 |
| F14 | Remove `[data-backdrop='css']` from the `traverse` rule | C10 |
| F15 | Remove `lift` from `inkVertex` only | C9b: lines 4 and 8 |
| F16 | Set the `top` of `deep-far-barracuda` (64rem and wider) to `var(--calm)` | C8: `behind`, in both modes |
| F17 | Set the third fill of the curtains to 0.56 | C2, test 10 |
| F18 | Set the `crowd` of wave 2 to 0.05 | C2, test 8 |
| F19 | Set the `top` of wave 3 to 0.3 | C2, test 9 |
| F20 | Remove `taper` from `inkVertex` only | C9b: the stroke of wave 1 |
| F21 | Start the ink of `about-head` at 0.17 | C2, test 4 |

## Risks / Trade-offs

- [The prototype is not a browser] → C4 to C9 measure the real page. The values can change a little; the limits must not.
- [About has only 0.06 over the contrast limit for quiet text] → If C5 fails, lower the third and fourth value of `fade` first, then the grain.
- [The grain makes dark water a little brighter] → C5 and C7 measure Skills too.
- [A browser can draw the noise tile in a different way] → C7 has a range, not one value. Nothing depends on the exact tile.
- [A page-wide noise layer costs memory on a phone] → It is a tile of 256px in a layer that the text already needs. C12 and a scroll on a real phone check it.
- [A far animal is out of view for a part of its way] → At 1440px, a far fish is fully out of view for 3% of its way.
- [In CSS mode a rider does not follow its line] → That mode has transform motion only. The rider is over the lines now, too.

## Migration Plan

A merge does not publish the site: `pnpm run deploy` is a separate step with a separate approval. To go back, revert the commits.

## Open Questions

- Which brush version? Default: B. The others are only different numbers.
