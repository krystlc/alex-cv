# Check results

The check IDs are in `design.md`. The base is `cb3ffa7`. The results are those of the second round, which changed the sea of the
hero, the third edge of the curtains and the first line of About. All checks were done again, one heavy job at a time.

## Test browser

Headless Chromium with Playwright, installed outside the repository. The machine has no GPU. All canvas checks
used Mesa llvmpipe, which is software WebGL2. The machine reports 4 GB of memory, so the page would select the CSS
mode. The test page reported 8 GB. The site code was not changed for this.

In canvas mode the test page had a clock of its own, with steps of 1.1 seconds, as in `probe.js`. This also stops the
frame-rate guard. For C8 the test page did not draw the pixels, because the probe reads only places. On the base, the
probe gave the same counts with and without the pixels.

## Results

| Check | Result |
|---|---|
| C1 | Pass. Typecheck, lint and build pass; 25 tests pass |
| C2 | Pass. 13 tests pass |
| C3 | Pass. `index.html` 37,272 bytes, `index-*.js` 74,157, `Scene-*.js` 181,096. Equal file list, no change in the dependencies |
| C4 | Pass in static mode at three sizes and in canvas mode at two. `step` 1.3 to 1.6, `worstColumns` 5 to 5.3, `brightest` 120 or less. The base had 16 to 45, 42 to 93 and 242. Also pass at eight scroll positions in static, CSS and canvas mode: the worst values are 1.7, 5.5 and 120. In a window 500 pixels high, at four widths: 1.8, 5.4 and 120. `worstColumns` was 10.6 to 12.8 there before the second round |
| C5 | Pass at three sizes. The lowest values: 4.94 for `foam` (About) and 4.57 for the quiet text (Experience) |
| C6 | Pass on lines 2, 4 and 6, at three places each. Median width 3.6 to 4.5, 95% value 1.7 to 3.6 times the 5% value, `wobble` 0.36 to 0.49. See "Notes" for line 6 |
| C7 | Pass. About 1.7, Skills 1.5. The base had 0.23 in Skills |
| C8 | Pass. Canvas mode, 1440: six stops for 210 seconds, and the top for 120 seconds. CSS mode: the full page for 240 seconds, at 390, 768, 1024, 1440 and 1920. `flips` 0, `seenJumps` 0, `behind` 0. The base had 214 flips in CSS mode, and 15 at About in canvas mode in 60 seconds |
| C9 | Pass. `mean` 1.41, limit 1.6. The base had 3.1 |
| C9b | Pass. `thinnest` 0.13 (wave 1), 0.11 and 0.04 (lines 4 and 8 of the curtain) |
| C10 | Pass. `most` is 0 at all 14 stops |
| C11 | Pass at all seven stops in canvas mode, and in static and CSS mode. 79 single lines, no fill, no grain |
| C12 | **Not done.** It needs a real GPU. See "Notes" |
| C13 | Pass at 390, 768, 1440 and 1920 pixels. Five moments of the sea at 390, 1440 and 1920: the boat and the island stay in their waves. Recordings of 216 seconds at About, Experience, Systems and Skills are from the first round. The animals that cross are 4 pixels or more away from all text, also in low windows. No overflow |
| C14 | Pass. CSS mode shows the same picture, and its animals cross and float. With JavaScript off the picture is equal to the static mode |
| C15 | The pictures are made. The owner must look at them |

## Notes

- **C12, second round.** Only the top of the page changed enough to measure: 80 frames, median 21.5 milliseconds on the base and 18.3 now.
  This is software drawing, so it shows only that the new sea is not clearly slower.
- **C12, first round.** Two rounds of 35 frames at each stop, one page at a time, with software drawing, at a density of 2. Median in
  milliseconds, base and change: top 21 and 17, About 42 and 39, Experience 26 and 31, Systems 24 and 20, Skills 21 and 23, Kind
  words 23 and 29, Contact 23 and 21. The spread is much larger than 1 millisecond, so this shows no result.
- **C6.** Line 6 is next to the edge of a stream, and the tool sees that edge as a bend: without bends it still gave 0.35 to 0.59.
  Lines 2 and 4 show the bends correctly: 0.10 to 0.34 without them.
- **C8.** At the top of About, the probe reported one jump of `reef-fish-2`. The fish was below the window then and was not drawn for 64
  frames. It moved 85 pixels in its usual direction. The stop was moved so that the curtain is in view.
- **C9.** The limit was 2, and did not find fault F7 after the canvas places were corrected. It is 1.6 now. The correct build has 1.41 and F7 has
  1.82. The margin is small, because the soft edges of all lines give most of the 1.41. C9 alone does not find missing stroke ends (1.5), so C9b
  does that.
- **C8, `behind`.** It compares the rectangle of each picture with the rectangle of each line of text, so an empty corner counts too. The
  swimmers over the titles do not count. Text in a closed `<details>` does not count.
- **C10.** One run had differences at 390 pixels. The navigation bar had not yet taken the color of its section. With a wait of 2.5
  seconds before the first picture, all values are 0.

## Changed values

| Item | Plan | Now | Why |
|---|---|---|---|
| Ends of the strokes | None | `LIFT`: each line has one place where it becomes very thin and then wide again | The lines had no ends, and looked like one endless line |
| Sides of the lines | Sharp | `blur(0.9px)` on the ink in the page, and the same softness in the shader | At a density of 2 the lines looked like cut paper |
| Steps of each edge | 100, at the same places | 80, and the lower edge between those of the upper one | The two edges had their corners together. The page was also 2,000 bytes too large |
| Units of the drawing, down | 1000 | 2 for each pixel of `tall` | The page was too large. The test compares to 0.3 pixels, not to 0.001 of the box |
| `rough` of the curtains | 1.8 | 2 | `wobble` was 0.33 at one place |
| Grain: frequency, octaves, tile | 0.5, 3, 256px | 0.83, 3, 512px | Finer, and no repeat or block shows, also at 12 times the contrast |
| Grain: strength, dark and light | 0.1 and 0.1 | 0.1 and 0.045 | Light grain was too strong on dark water |
| Largest width of the two far barracudas | None | `--calm` and 1.1 × `--calm` | In a window 600 pixels high, one touched the title |
| Lower edge of the first two stripes of a curtain | The edge of the box | 4 pixels higher | Their color showed as a thin line across the page. It was there before, too |
| Places of the canvas layers | As measured | On whole pixels of the screen | The browser does this with an SVG. The canvas was half a pixel too high |

## Faults

Each fault was alone in a copy.

| Fault | Result |
|---|---|
| F1 | C8 failed in canvas mode: 18 flips |
| F2 | C8 failed in CSS mode: 61 flips |
| F3 | C2 failed: test 5. C8 failed in canvas mode: 1 jump in view |
| F4 | C2 failed: test 5 |
| F5 | C6 failed on lines 2 and 4: `wobble` 0.10 to 0.34 |
| F6 | C2 failed: test 2. C6 failed: median 6.4 to 7.4 |
| F7 | C9 failed: `mean` 1.82. Done again in the second round |
| F8 | C4 failed: `step` 6.9 to 26.6 |
| F9 | C2 failed: test 4 |
| F10 | C2 failed: test 7. C5 failed: 2.98 |
| F11 | C7 failed: 0.02 to 0.36 |
| F12 | C7 failed: 18 to 20. C5 failed: 1.56 |
| F13 | C11 failed: 79 filled shapes |
| F14 | C10 failed at seven stops |
| F15 | C9b failed: 0.73 and 0.81. C9 did not find it (1.5) |
| F16 | C8 failed: `behind` 198 in CSS mode and 493 in canvas mode |
| F17 | C2 failed: test 10 |
| F18 | C2 failed: test 8 |
| F19 | C2 failed: test 9 |
| F20 | C9b failed: 0.86 on the stroke of wave 1. C9 did not find it (1.54) |
| F21 | C2 failed: test 4 |

F1 to F6 and F8 to F14 are from the first round.

## Where the picture is weaker than the goal

- The goal has small differences of color in the water, like wet paint. Here each stream is one smooth gradient with grain.
- The sea of the hero is still calmer than the goal. Its crest lines rise and fall by 17 to 37 pixels, and those of the goal by about 50. More swell would hide the
  boat and the island. Wave 3, in front of the boat, is the flattest.
- The lines of the sea are thinner and weaker than in the goal: 2.9 pixels, against 4.1 to 4.7. The waves are small, and wider lines would fill them.
- At the places where a crest line becomes thin, the edge between two waves has no line for about 60 pixels.
- The strokes start and end at fixed places. The waves go through them, but the quiet areas do not move.
- On a phone, a high crest of wave 3 covers the low stern of the boat for some seconds.
- The sun rays are so weak that they look like a soft light, and not like beams.
- On a screen wider than 1440 pixels the small bends become longer, so the lines look a little smoother.
- In the still version the lines become thicker in a very high window.
