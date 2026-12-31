# Design

## Context

- SPEC MODE now: `SpecToggle.tsx` loads `SpecOverlay.tsx` on first use and `App.tsx` keeps it in state.
  The overlay adds a dashed 1px outline in `foam-muted` around each section, a solid 2px outline in the
  scene accent around the active section, a faint grid and the readings. The backdrop does not know about it.
- The backdrop is in the HTML in all modes, as `<img>`, `<svg>` and one `<div>` for the rays. In canvas mode,
  `Scene.tsx` measures the elements with `data-layer`, draws a plane or a mesh for each one, and
  `backdrop.css` hides the HTML versions. The front wave and the swimmer over a title stay HTML in all modes.
- The canvas has five kinds of mesh: picture (`Picture`), shades (`Stream`), ink lines (`Stream`), rays (`Sun`)
  and light patches (`Sparkle`). There are no particles and no water plane: the water color is a CSS layer.
- The stylesheet is inside `index.html`. `Scene.tsx` is a separate file, loaded after the first paint.

## Goals / Non-Goals

**Goals:** One line look for the backdrop in canvas, CSS and static mode, with readable text and an
unchanged normal mode.

**Non-Goals:** Labels on the boxes, outlines around page text, separate light beams, visible mesh triangles,
changes to the overlay, the site text or the image files. These are ideas for later tickets.

## Decisions

1. **"Wireframe" means lines with no fill.** The ticket says "just like the `<sections>` tags", and those are
   outlines. A picture becomes a box. A water shape becomes its outline, and the ink lines stay as the inner
   lines of the frame. Rejected: `wireframe: true` in three.js. It draws lines of one device pixel (half a CSS
   pixel on a sharp screen) with no smoothing, puts a 20 × 20 grid in each picture, and puts a rib each 11px
   behind the text at 1440px. The CSS and static modes could not show the same picture.
2. **Color.** Below the waterline, lines have the color of the inactive section outline, `#9bbac2`. Its value
   comes from `:root`, because each section changes `--color-foam-muted`. In the hero, lines have the color
   `ink-muted`, `#4f6b75`, because `#9bbac2` is too weak on the sky.
3. **Width.** All lines are 1px and solid. Section outlines stay dashed, and the active one stays 2px in the
   accent color, so the sections and the scene parts look different.
4. **Strength.** Boxes: 1. Ink lines: their present strengths, which are already low behind the text. Light
   patches: 0.6. Outlines of shades and rays: 0.18, because they can cross body text. In the middle of a
   section, the text contrast over a line of 0.18 is 4.5:1 or more in each scene. In About, 0.18 is almost the limit.
5. **Text edge.** A box can cross a title, and the ink lines become strong near the end of a section. Text below
   the waterline thus gets a 1px edge in `--water-low`, with a small soft shadow. The contrast of the text against
   that color is 7.8:1 or more. It needs no layout change. The hero has no edge: its boxes stay away from the text.
6. **Effects with no useful outline.** The rays and the glow of a jellyfish are planes, so each one is an empty
   box. The brightness and the transparency of a picture do not apply: each box has full strength.
7. **The water color stays.** It is the CSS background of the section, and the section outline is already its
   border. It also keeps the text colors correct.
8. **Motion stays as the rendering mode has it.** The boxes drift, bob, turn and follow their lines. They do not bend,
   because a bent box does not look like an element. Reduced motion uses the static mode, so nothing moves.
9. **The switch is immediate.** There is no transition in any mode. The animation time does not start again.
10. **The state goes down as a prop.** `App` gives `spec` to `Backdrop`, which sets `data-spec` on `<html>` for the
    stylesheet and gives `spec` to `Scene`. Rejected: a shared store file. Two lazy files would use it, so
    the build could make one more file for the normal mode to load.
11. **New fragment shaders, not a branch in the present ones.** The normal shaders stay the same, byte for byte.

## Drawn elements

"Box": empty box, 1px, strength 1. "Lines": ink lines at their present strength. "Outline": crest and lower edge
at 0.18. A test sees canvas elements through the draw calls and pixels of the probe, and HTML elements through
computed styles. "Still" pictures also get a check of their four sides.

| Scene | Element (`data-layer`) | Kind | In SPEC MODE | How a test sees it |
|---|---|---|---|---|
| Hero | `cloud-1`, `cloud-2`, `cloud-3`, `tugboat` | Picture | Box, `ink-muted` | C4 `draws`, C5 `notBoxes` |
| Hero | `cliff-cottage` | Picture, still | Box, `ink-muted` | C4 `borders`, C5 `notBoxes` |
| Hero | `wave-1` to `wave-4` | Shade and ink meshes | Outline and lines, `ink-muted` | C4 `draws`, `inkColors`; C5 `filledShapes` |
| Hero | Front wave (no `data-layer`) | SVG in all modes | Outline and lines, `ink-muted` | C4 and C5 `filledShapes` |
| About | `rays` | Plane with an effect | Box at 0.18 | C4 `draws`, C5 `raysPainted` |
| About | `glints` | Mesh of 110 patches | Outline of each patch at 0.6 | C4 `draws`, C5 `filledShapes` |
| About | `about-body` | Shade and ink meshes | Outline and lines | C4 `draws`, C5 `filledShapes` |
| About | `about-fish-1` to `-3`, `about-far-fish-1`, `-2` | Picture | Box | C4 `draws`, C5 `notBoxes` |
| About | `about-bubbles` | Drawn creature | Box | C4 `draws`, C5 `notBoxes` |
| Experience | `experience-curtain`, `experience-body` | Shade and ink meshes | Outline and lines | C4, C5, as above |
| Experience | `reef-fish-1`, `-2`, `reef-squid-1`, `-2` | Picture | Box | C4 `draws`, C5 `notBoxes` |
| Experience | `reef-flowers-1`, `-2`, `reef-far-flowers-1`, `-2` | Picture, still | Box | C4 `borders`, C5 `notBoxes` |
| Experience | `reef-bubbles` | Drawn creature | Box | C4 `draws`, C5 `notBoxes` |
| Systems | `systems-curtain`, `systems-body` | Shade and ink meshes | Outline and lines | C4, C5 |
| Systems | `systems-barracuda`, `systems-far-barracuda`, `deep-barracuda`, `deep-far-barracuda`, `deep-octopus` | Picture | Box | C4 `draws`, C5 `notBoxes` |
| Systems | `deep-bubbles` | Drawn creature | Box | C4 `draws`, C5 `notBoxes` |
| Skills | `skills-curtain`, `skills-body` | Shade and ink meshes | Outline and lines | C4, C5 |
| Skills | `skills-barracuda`, `dusk-barracuda`, `dusk-far-barracuda` | Picture | Box | C4 `draws`, C5 `notBoxes` |
| Skills | `dusk-far-kelp` | Picture, still | Box | C4 `borders`, C5 `notBoxes` |
| Kind words | `testimonial-curtain`, `testimonial-body` | Shade and ink meshes | Outline and lines | C4, C5 |
| Kind words | `far-whale`, `far-jelly`, `glow-jelly-1`, `-2` | Picture | Box | C4 `draws`, C5 `notBoxes` |
| Kind words | `glow-1`, `glow-2` | Drawn light | Box around the light | C4 `draws`, C5 `notBoxes` |
| Contact | `contact-curtain`, `contact-body` | Shade and ink meshes | Outline and lines | C4, C5 |
| Contact | `floor-kelp-1`, `-2`, `floor-far-kelp-1`, `-2` | Picture, still | Box | C4 `borders`, C5 `notBoxes` |
| Contact | `floor-star` | Drawn creature, still | Box | C4 `borders`, C5 `notBoxes` |
| About, Experience, Systems | Swimmer over the title (`.passer__body`) | `<img>` in all modes, 1024px and wider | Box | C5 `notBoxes`, C6 |
| All | Water and sky color | CSS background | No change (decision 7) | C7 |

This is 58 layers, the front wave and three swimmers.

## How to build it

The planning environment could not start a browser, so these shaders are not compiled yet. The CSS below and
the two tests did pass a build and a test run in a temporary copy. The implementer can
change them, but not the look in the decisions.

**`App.tsx`**: `<Backdrop spec={SpecOverlay !== null} />`.

**`Backdrop.tsx`**: an effect does `document.documentElement.toggleAttribute('data-spec', spec)`. Give `spec` to `Scene`.

**`Scene.tsx`**
- Put the root in state after `configure`, and render from a second effect that depends on the root and `spec`.
  Do not make a new root or canvas when `spec` changes. Give the look to the layers through a React context, `null` in normal mode.
- Read the look from the stylesheet, so that the values are in one place:
  `getComputedStyle(document.documentElement).getPropertyValue('--spec-sea').trim()`.
- A layer with `renderOrder` below `FIRST_SCENE` is in the hero. Use `--spec-sky` there and `--spec-sea` below.
- In `Picture`, `Stream` (shades), `Sun` and `Sparkle`, use a line shader and add the uniforms `line`, `strength`
  and `ratio` (`viewport.dpr`). Put the mode in the `key` of the material and in the `useMemo` list. In
  `Picture`, set the bend (`amp`) to 0. The vertex shaders stay the same.
- The ink mesh keeps its shader: only the values of `color` and `width` (1) change.
- `measure()` must read `el.style.opacity || 1`, not the computed opacity. If not, a new measurement in SPEC MODE
  makes the far pictures opaque after it.
- When `spec` changes, start the frame-rate sample again. The new shaders compile then, and one slow
  moment must not end the canvas for the visit.

```glsl
uniform vec3 line;
uniform float strength, ratio;
// How much a value changes over one CSS pixel.
float perPixel(float value) { return max(length(vec2(dFdx(value), dFdy(value))) * ratio, 1e-6); }
// A line of 1 CSS pixel, `away` CSS pixels from the edge.
vec4 stroke(float away) { return vec4(line, 1.0) * strength * clamp((1.0 - away) * ratio + 0.5, 0.0, 1.0); }

// Picture, Sun
vec2 side = min(vUv, 1.0 - vUv);
gl_FragColor = stroke(min(side.x / perPixel(vUv.x), side.y / perPixel(vUv.y)));
// Shades
gl_FragColor = stroke(min(vBelow, (1.0 - vShare) / perPixel(vShare)));
// Sparkle
gl_FragColor = stroke((1.0 - abs(vSide)) / perPixel(vSide));
```

**`backdrop.css`**, at the end of the file:

```css
/* SPEC MODE: the backdrop as lines. The canvas reads the four values from here. */
:root {
  --spec-sea: var(--color-foam-muted);
  --spec-sky: var(--color-ink-muted);
  --spec-faint: 0.18;
  --spec-glint: 0.6;
}

[data-spec] {
  --spec-line: var(--spec-sea);
}

[data-spec] .hero {
  --spec-line: var(--spec-sky);
}

/* An outline takes no room, so every box keeps its place. */
[data-spec] :is(.sprite, .passer__body) {
  outline: 1px solid var(--spec-line);
  outline-offset: -1px;
  object-fit: none;
  object-position: 200vw 0;
  opacity: 1 !important;
  filter: none !important;
}

[data-spec] svg.sprite > * {
  visibility: hidden;
}

[data-spec] :is(.wave, .band, .glints) > path {
  fill: none;
  stroke: var(--spec-line);
  stroke-width: 1;
  stroke-opacity: var(--spec-faint);
  vector-effect: non-scaling-stroke;
}

[data-spec] .glints > path {
  stroke-opacity: var(--spec-glint);
}

/* The gradients keep the lines faint behind the text. */
[data-spec] :is(.wave, .band) stop {
  stop-color: var(--spec-line);
}

[data-spec] .ink {
  stroke: var(--spec-line);
  stroke-width: 1;
}

[data-spec] .rays {
  background: none !important;
  mask-image: none !important;
  outline: 1px solid color-mix(in srgb, var(--spec-line) calc(var(--spec-faint) * 100%), transparent);
  outline-offset: -1px;
}

/* No line touches a letter. */
[data-spec] :is(.chapter, .footer) {
  text-shadow:
    1px 0 var(--water-low), -1px 0 var(--water-low), 0 1px var(--water-low), 0 -1px var(--water-low),
    0 0 4px var(--water-low), 0 0 4px var(--water-low);
}
```

**`SPEC.md`**, section 5, a new item after the item about the overlay: "The backdrop becomes lines in all rendering modes: each
picture is an empty 1px box, and each shape is its outline. Lines are `foam-muted`, and `ink-muted` in the
hero. Text below the waterline gets an edge in `--water-low`. The motion of the mode stays." In section 4, the
rule "above every color, line and ray" stays true, because the edge is between the text and the line.

## Tests

`tests/spec-mode.test.ts` has two tests. Make the server as in `tests/backdrop.test.ts`.

1. "text keeps its contrast against its edge": for each scene, `#f4efe6` and `muted` against `water[2]` give 4.5 or more.
2. "a faint line keeps the contrast of the text over it": read `--spec-faint` from `backdrop.css`. For each scene, mix
   `#9bbac2` at that strength into `water[1]` and into `water[2]`. `#f4efe6` and `muted` against each mix give 4.5 or more.

## Checks

The base commit is `aa225f8`. Build the base and the change in two folders. Serve each with `pnpm preview`. The probe is
[probe.js](probe.js): paste it in the console, then run `await probe()`. First run C4 and C5 with SPEC MODE off. If
the probe does not show pictures and fills there, it does not work, and its other results are not valid.

Canvas checks need `mode: 'live'`. If the machine gives `css`, it is too slow or has no WebGL2: use a different machine, or
report these checks as not done. "Each stop" is the top of the page and the start of each of the six other
sections. At each stop, wait 3 seconds for the pictures.

| ID | Command or step | Pass |
|---|---|---|
| C1 | `pnpm typecheck && pnpm lint && pnpm test && pnpm build` | Exit code 0; 18 tests pass |
| C2 | `node --test tests/spec-mode.test.ts` | 2 tests pass |
| C3 | In each build: `node -e 'const h=require("fs").readFileSync("dist/index.html","utf8");console.log(require("crypto").createHash("sha256").update(h.slice(h.indexOf("<div id=\"root\">"))).digest("hex"))'`, then `ls dist/assets \| sed -E 's/-[A-Za-z0-9_-]{8}\./-*./' \| sort`, then `gzip -c FILE \| wc -c` | Equal hash; equal file list; `index.html` at most 38,900 bytes, `index-*.js` at most 74,200, `Scene-*.js` at most 183,000 |
| C4 | Canvas mode, 1440 × 900. At each stop, run the probe with SPEC MODE off and on | Off: `draws.picture` and `draws.filled` are more than 0. On: both are 0; `drawCalls` is the same as off; `inkColors` contains only `#4f6b75` and `#9bbac2`; each value in `borders` is `true`; `paintedShare` is between 0.005 and 0.3 |
| C5 | Static mode at 390 × 844 (reduced motion) and CSS mode at 1440 × 900 (`sessionStorage.setItem('backdrop-slow', '1')`, then reload). Run the probe with SPEC MODE off and on | On: `notBoxes` and `noTextEdge` are empty, `filledShapes` is 0, `raysPainted` is `false`. Off: `notBoxes` has all 44 names (`pictures` is 44: 41 pictures and 3 swimmers), `filledShapes` is more than 0, `noTextEdge` has six ids |
| C6 | 1440px, canvas mode, SPEC MODE on. Stay at About for 70 seconds | An empty box crosses the title, and the title stays readable |
| C7 | SPEC MODE on, 390 × 844 and 1440 × 900. Scroll the full page and take a screenshot at each stop. Open one Inspect Spec | You can read each word. No line touches a letter below the waterline. No line is behind the hero text or the rail. The active section outline is the strongest line |
| C8 | Canvas mode, hero. Look at the tugboat and a cloud, then switch SPEC MODE on. At Experience, look at a squid | Each box appears where the picture was and continues to move. No box bends |
| C9 | Reduced motion on. Switch SPEC MODE on, then take two screenshots 5 seconds apart. First hide the readings, because the FPS value changes: `document.querySelector('.spec__readings').style.display = 'none'` | The two screenshots are equal |
| C10 | Canvas mode, window 700 × 900, at Experience. Run the probe. Switch SPEC MODE on and off ten times, five of them with Escape. During the last one, make the window 720px wide and then 700px again. Run the probe | `draws`, `opacities` and `mode` are the same as before. `data-spec` is not on `<html>` |
| C11 | Normal mode. Compare the Network panel of the two builds after a scroll to the end. In static mode, take a full-page screenshot of the two builds at 390 and 1440px | Equal file lists, without the hashes. Equal pixels |
| C12 | Normal canvas mode, 1440 × 900. At each stop, compare `JSON.stringify((await probe()).shaders)` in the two builds | Equal |
| C13 | Canvas mode, 1440 × 900, SPEC MODE on. Stay 10 seconds at each stop and read FPS and `(await probe()).mode` | FPS is 45 or more, and `mode` stays `live` |

In the table, `\|` is a Markdown escape. Type `|` in the command.

### Faults to seed

The validator makes each fault alone in a copy, and shows that the check fails.

| ID | Fault | Check that must fail |
|---|---|---|
| F1 | `Picture` keeps `spriteFragment` in SPEC MODE | C4: `draws.picture` |
| F2 | The effect in `Backdrop.tsx` never removes `data-spec` | C10 |
| F3 | Remove `opacity: 1 !important` from the CSS | C5: `notBoxes` |
| F4 | `measure()` reads the computed opacity again. Change the window size in SPEC MODE, switch it off, and do not change the size again | C10: `opacities` |
| F5 | The ink mesh keeps `band.ink.color` | C4: `inkColors` |
| F6 | Remove the `text-shadow` rule | C5: `noTextEdge` |
| F7 | Set `--spec-faint` to 0.6 | C2: test 2 |
| F8 | Draw no mesh for `Sun` in SPEC MODE | C4 at About: `drawCalls` |
| F9 | Remove `[data-spec]` from the `.sprite` rule | C11: pixels |

## Risks / Trade-offs

- [The planning environment could not start a browser, so the look is calculated, not seen] → C4 to C8 check it.
  If a line is too strong or too weak, change only `--spec-faint` or `--spec-glint`. Test 2 gives the upper limit.
- [The ink lines are stronger than 0.18 in Systems, Skills and Kind words, and near the end of each section] → The
  water is darker there, and the text edge keeps the lines away from the letters. C7 checks it.
- [The rays show only as one faint box] → This is the result of decision 6. Separate beams are a later idea.
- [Each switch compiles shaders] → This is a short pause on the press only. The frame-rate sample starts again.
- [`Scene.tsx` grows] → 183,000 bytes is below the limit of 190 KB in `SPEC.md`.

## Migration Plan

Merge starts no deployment. To go back, revert the commit.
