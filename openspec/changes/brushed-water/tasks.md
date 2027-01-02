# Tasks

Make one commit or more for each part. A person can review each part alone.

## 1. Animals (BAD-76)

- [x] 1.1 In `layers.ts` and `scenes.ts`, replace `swim` with `hover` and `cross`, with the values in the table "Animals". Update the two tests and add the new one. Verify C2
- [x] 1.2 In `Scene.tsx`, move `cross` and `hover`, and delete the turn code. Verify C8 in canvas mode
- [x] 1.3 In `Sprites.tsx` and `backdrop.css`, do the same for the still version and the CSS mode. Verify C8 in CSS mode, C10, and the places of the animals that cross in C13

## 2. Lines (BAD-75)

- [x] 2.1 Add the brush rule to `streams.ts` and its GLSL, and the new tests. Verify C2
- [x] 2.2 Put the new numbers in `scenes.ts`: waves, `about-head`, curtains, bodies. Verify C2
- [x] 2.3 Draw the brush lines in `Sprites.tsx` and `Scene.tsx`, and the single lines for SPEC MODE. Verify C6, C9 and C11
- [x] 2.4 Add the paper grain to `backdrop.css`. Verify C7 and C5

## 3. Waterline (BAD-77)

- [x] 3.1 Delete the glints in all files. Verify that `grep -rin glint src tests` finds nothing
- [x] 3.2 Give the rays their new numbers, and draw the still version from `rayAt`. Verify C4 and C5

## 4. Documentation and full checks

- [x] 4.1 Update section 4 of `SPEC.md` as in "Documentation" in `design.md`. Make `public/og.jpg` again from the new hero, at 1200 × 630
- [x] 4.2 Do C1 to C14 and write the results in `checks.md` in this folder. Record each check that you could not do
- [x] 4.3 Make the pictures for the owner (C15)

## 5. Second round, after an independent review

- [x] 5.1 Give each wave its own strokes, distances and swell (BAD-75). Compare three versions with the goal. Verify C2, C9 and C13
- [x] 5.2 Put a brush line on the third edge of the curtains (BAD-75). Verify C2
- [x] 5.3 Keep the lines away from the waterline in a window 500 pixels high (BAD-77). Verify C2 and C4
- [x] 5.4 Set the limit of C9 to 1.6, add C9b and `behind`, and show that F7 and F15 to F21 fail
- [x] 5.5 Do C1 to C14 again, and update `checks.md` and `public/og.jpg`
