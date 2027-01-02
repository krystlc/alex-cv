# Proposal

## Why

Three Linear tickets ask for a better painted sea.

- **BAD-75**: the water lines are too clean. They look like technical drawings next to the painted animals.
  The goal picture shows lines from a fine watercolor brush, and wide quiet streams behind the text.
- **BAD-76**: a fish becomes flat and then shows its other side at each end of its way. This looks wrong.
- **BAD-77**: a hard horizontal edge and bright white marks separate the surface from the water below it.

## What Changes

- Each water line is a brush line: its width, its strength and its direction change a little along its way.
- There are fewer lines. They become weak before the text starts. Only wide, quiet streams are behind the text.
- The water has a weak paper grain.
- No animal changes the side that it shows. Near animals float in one place. Far animals and the animals of
  the curtains cross the page, leave it fully, and come in again from the side where they started.
- The bright marks below the surface are removed. The sun rays are wider and weaker, and start from zero.
- The canvas and the still version continue to show the same picture.

These items do not change: the site text, the image files of the animals, the colors of the sections, the
three rendering modes, and the dependencies.

## Capabilities

### New Capabilities

- `backdrop`: How the water lines, the light and the animals of the painted sea look and move, and what
  keeps the text readable and the page fast.

### Modified Capabilities

None. The project has no main specs yet. The delta of `spec-mode-wireframe` is not archived. It names "light
patches": after this change there are none, and its other requirements stay valid.

## Impact

- Code: `src/backdrop/streams.ts`, `scenes.ts`, `layers.ts`, `Sprites.tsx`, `Scene.tsx`, `mode.ts`,
  `backdrop.css`, and one line in `src/App.tsx`.
- Tests: `tests/backdrop.test.ts`. Documentation: `SPEC.md`, section 4. Image: `public/og.jpg`.
- No new dependency and no new file to download. A merge does not publish the site.
