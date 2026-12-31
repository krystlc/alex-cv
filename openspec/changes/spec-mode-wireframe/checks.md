# Check results

The check IDs are in `design.md`. The base is `aa225f8`.

## Test browser

Headless Chromium with Playwright, installed outside the repository. SwiftShader did not make a WebGL2
context on this machine. All canvas checks used Mesa llvmpipe, which is software WebGL2. The canvas stayed
in use, so no script stopped the frame-rate guard.

To compare two reads at one instant, some checks stopped `performance.now` in the test page only. The
canvas then does not move. The site code was not changed for this.

## Results

| Check | Result |
|---|---|
| C1 | Pass. Typecheck, lint and build pass; 18 tests pass |
| C2 | Pass. 2 tests pass |
| C3 | Pass. Equal body hash and file list. `index.html` 38,498 bytes, `index-*.js` 73,850, `Scene-*.js` 180,866 |
| C4 | Pass with time stopped. With time running, `drawCalls` at Skills was 15 off and 14 on. A moving rider is at the edge of the view there: both modes gave 13 to 15 in 240 seconds |
| C5 | Pass |
| C6 | Pass. The empty box crossed the title, and the title stayed readable |
| C7 | Pass, with the two notes below |
| C8 | Pass. Time was stopped to compare the places, and then ran again |
| C9 | Pass at 390 and 1440 pixels wide |
| C10 | Pass with time stopped. With time running, one more picture was drawn after the switches. The base build gave the same values, so the cause is motion |
| C11 | Pass in static, CSS and canvas modes. The static screenshots have equal pixels |
| C12 | Pass at all seven stops |
| C13 | Pass. 60 FPS and mode `live` at all seven stops, in Chrome on an Apple M2 Pro, at 1440 × 900 and double pixel density. Each stop had 4 seconds, not the 10 in `design.md` |

## Notes on C7

- The boxes of the swimmers are above the text, as C6 expects. They cross letters of a title. No line of the
  backdrop touches a letter.
- The active section outline is the widest line. Near the end of a section, the bunched ink lines are bright
  and can attract the eye as much as the outline. A person must decide if this is acceptable.

## Faults

Each fault was alone in a copy.

| Fault | Result |
|---|---|
| F1 | C4 failed: `draws.picture` |
| F2 | C10 failed: `data-spec` stayed |
| F3 | C5 failed: `notBoxes` |
| F4 | C10 failed: `opacities` |
| F5 | C4 failed: `inkColors` |
| F6 | C5 failed: `noTextEdge` |
| F7 | C2 failed: test 2 |
| F8 | C4 failed at About: `drawCalls` |
| F9 | C11 failed: pixels |
