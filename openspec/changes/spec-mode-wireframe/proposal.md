# Proposal

## Why

Linear ticket BAD-52 asks for this: when SPEC MODE is on, every element and every mesh in the canvas
becomes a wireframe, as the section outlines are now, and each picture becomes an empty box with a border.
At present SPEC MODE only puts outlines and readings over the finished painting. It does not show the
parts of the scene.

## What Changes

- In SPEC MODE, each picture and each drawn creature is an empty box with a 1px border.
- In SPEC MODE, each water shape, water line and light patch is drawn as lines only, with no fill.
- This applies to all three rendering modes: canvas, CSS and static.
- Text below the waterline gets a thin edge in the color of its water, so that no line touches a letter.
- `SPEC.md` describes the new look.

These items do not change: the site text, the image files, the section outlines, the readings, the grid,
the button, the look of the normal mode, and the list of files that the normal mode loads.

Not included, but possible later: a name on each box, outlines around the page text, the light beams as
separate lines, and the triangles of each mesh.

## Capabilities

### New Capabilities

- `spec-mode`: How the painted backdrop looks while SPEC MODE is on, and what must stay the same when it is off.

### Modified Capabilities

None. The project has no main specs yet.

## Impact

- Code: `src/App.tsx`, `src/backdrop/Backdrop.tsx`, `src/backdrop/Scene.tsx`, `src/backdrop/backdrop.css`.
- Tests: a new `tests/spec-mode.test.ts`. Documentation: `SPEC.md`, section 5.
- No new dependency, file to download, API or build step. No deployment.
