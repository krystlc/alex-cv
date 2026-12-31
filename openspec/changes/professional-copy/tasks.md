# Tasks

## 1. Site text

- [ ] 1.1 Add the three tests from "Tests" in `design.md` to `tests/page.test.ts`. Verify that `pnpm test` fails in the first two of them
- [ ] 1.2 Apply T1 to T26 in `src/content/cv.ts`. Verify that C5 and C7 give no output
- [ ] 1.3 Apply T30 and T31 in `src/ui/Systems.tsx` and T32 in `src/prerender.ts`. Do not change the depth labels. Verify C3 and C4 after `pnpm build`
- [ ] 1.4 Apply T33 in `index.html`. Verify that C8 gives no output and that all lines of the box have the same width
- [ ] 1.5 Make the edits from "SPEC.md edits", with the comment in `src/index.css`. Verify that `grep -nE "Ship Manifest|Stack / Contract|something durable" SPEC.md src/index.css` gives no output

## 2. Integration checks

- [ ] 2.1 Run C1, C2, C6 and C10 from `design.md`. Verify that each gives the result in the "Pass" column
- [ ] 2.2 Do C9, C11, C12 and C13 from `design.md` in a browser. Verify that each gives the result in the "Pass" column, and record the four widths
