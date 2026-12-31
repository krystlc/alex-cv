# Tasks

## 1. HTML modes

- [ ] 1.1 Add `tests/spec-mode.test.ts` with the two tests from "Tests" in `design.md`, and the CSS from "How to build it". Verify C2
- [ ] 1.2 Give `spec` from `App.tsx` to `Backdrop.tsx`, and set `data-spec` there. Verify C5 and C9

## 2. Canvas

- [ ] 2.1 In `Scene.tsx`, render again from an effect when `spec` changes, with the same root and canvas. Read the look from the stylesheet and give it through a context. Verify that the canvas element is the same object before and after a switch
- [ ] 2.2 Add the line shaders for pictures, shades, rays and light patches, and the color and width of the ink. Verify C4
- [ ] 2.3 Read the inline opacity in `measure()`, and start the frame-rate sample again on a switch. Verify C10 and C13

## 3. Documentation and full checks

- [ ] 3.1 Add the item to section 5 of `SPEC.md`. Verify that `git diff --stat aa225f8 -- public art scripts src/content src/ui index.html` gives no output
- [ ] 3.2 Do C1, C3, C6, C7, C8, C11 and C12. Record the result of each check, and record each check that you could not do
