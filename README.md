# alex-cv

The portfolio of Alex Valle: https://krystlc.github.io/alex-cv/

The site is one static page. The build writes all text as HTML, so the page is
complete without JavaScript. The painted sea behind the text is decoration.

[SPEC.md](SPEC.md) is the approved specification. It gives the rules, the design
tokens, the limits and the acceptance checks.

## Commands

You need Node.js 24 and pnpm.

| Command | Result |
|---|---|
| `pnpm install` | Installs the dependencies |
| `pnpm dev` | Starts the development server |
| `pnpm typecheck` | Checks the types |
| `pnpm lint` | Checks the code style |
| `pnpm test` | Tests the prerendered page, the generated files and the drawing rules of the water |
| `pnpm build` | Checks the types and writes the site to `dist/` |
| `pnpm preview` | Serves `dist/` on your computer |
| `pnpm sprites` | Makes the images in `public/assets/` again from `art/sprites/`. This needs `cwebp` |
| `pnpm run deploy` | Publishes `dist/` to the `gh-pages` branch |

## Change the content

`src/content/cv.ts` is the only source of CV facts. The build makes these items
from it:

- the page
- the structured data (JSON-LD)
- `llms.txt`, a summary for AI agents
- `resume.md`, the resume as Markdown
- the JSON that SPEC MODE shows

Do not add `llms.txt` or `resume.md` to `public/`.

The page title, the description and the social preview text are in `index.html`.
The social preview image is `public/og.jpg`. If the hero changes, make this image
again at 1200 × 630 pixels.

## Files

| Path | Contents |
|---|---|
| `src/content/` | The CV facts and the SPEC MODE data |
| `src/ui/` | The sections and the controls |
| `src/backdrop/` | The painted sea |
| `src/state/depth.ts` | The depth, calculated from the scroll position |
| `src/prerender.ts` | The page and the text files, for the build |
| `art/sprites/` | The original images. The site does not include them |

## The backdrop

The page selects one of three modes:

| Mode | Used when |
|---|---|
| Static | The visitor prefers reduced motion, the device is a phone, or JavaScript is off |
| CSS | The device has low power, or WebGL2 is not available |
| Canvas | All other conditions |

The canvas uses React Three Fiber. The page loads it after the first paint. If the
canvas is too slow, the page changes to the CSS mode.

Each section has its own scene. The colors, lines and creatures of all scenes are in
`src/backdrop/scenes.ts`. All modes draw from this file.

## Deployment

1. Get approval for the release.
2. Run `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.
3. Run `pnpm preview` and examine the page.
4. Run `pnpm run deploy`. Include `run`: `pnpm deploy` is a different, built-in command.
