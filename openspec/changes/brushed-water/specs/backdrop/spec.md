# Spec Delta

## Purpose

Defines how the water lines, the light and the animals of the painted sea look and move. It also protects
the readability of the text and the speed of the page. The check IDs (C1 to C15) are in `design.md`.

## ADDED Requirements

### Requirement: Water lines look painted
Each water line SHALL look like one stroke of a fine watercolor brush. Its width and its strength SHALL change
along its way, and it SHALL have small irregular bends. Two lines of one group MUST NOT touch.

#### Scenario: Width and bends
- **WHEN** a person measures three lines of the Experience curtain at 1440 pixels (C6)
- **THEN** each line is 3.4 to 5.2 pixels wide at its median, its widest part is 1.3 times its thinnest part or more, and its bends are 0.35 to 1 pixel

#### Scenario: Lines stay apart
- **WHEN** the tests calculate the edges of all lines over 400 seconds, in the lowest and the usual window (C2)
- **THEN** there are 2 pixels or more between two lines

#### Scenario: Paper grain
- **WHEN** a person measures a plain area of water (C7)
- **THEN** its brightness has a standard deviation of 1.2 to 2.8 levels

#### Scenario: The sea is not regular
- **WHEN** the tests calculate the first two lines of each wave over 400 seconds (C2)
- **THEN** their distance changes by 12% or more, and no two waves have the same lines

#### Scenario: Strokes end in the canvas
- **WHEN** a person measures three places where a stroke ends in canvas mode (C9b)
- **THEN** the paint there is 35% or less of the usual paint of that line

### Requirement: Lines leave room for the text
The water lines SHALL become weak before the text of a section starts. Behind the text there SHALL be only wide
streams of color with quiet edges.

#### Scenario: No strong line behind text
- **WHEN** a person looks at each section at 390, 1440 and 1920 pixels (C13)
- **THEN** no line is behind a paragraph or a list, and a line behind a title is almost invisible

### Requirement: Surface and water are one picture
The page SHALL go from the surface to the water below it with no visible edge and no bright marks.

#### Scenario: No edge at the waterline
- **WHEN** a person measures the waterline at 390, 1440 and 1920 pixels (C4)
- **THEN** the mean step of brightness is 3 levels or less, and no more than 1% of the columns have a step of more than 8 levels

#### Scenario: No bright marks
- **WHEN** a person measures the 112 pixels below the waterline (C4)
- **THEN** no pixel is brighter than 140 of 255

### Requirement: Animals keep their side
An animal MUST NOT change the side that it shows to the viewer while it moves, in any rendering mode.

#### Scenario: Four minutes of movement
- **WHEN** a person runs the motion probe at each section in canvas mode and in CSS mode (C8)
- **THEN** `flips` is 0 for each picture

### Requirement: Near animals float, and others cross
Each near animal that swims SHALL float in one place. Each other swimming animal SHALL cross the page in one
direction, leave it fully, and come in again from the side where it started.

#### Scenario: No jump in view
- **WHEN** an animal goes back to its first side (C8)
- **THEN** it is fully out of view before and after the jump: `seenJumps` is 0

#### Scenario: Head in front
- **WHEN** the tests compare the direction of each animal that crosses with its painting (C2)
- **THEN** its head points in the direction in which it goes

#### Scenario: Text stays free
- **WHEN** an animal crosses the page (C13)
- **THEN** it stays above or below the text of the section, and is never behind a paragraph or a title

### Requirement: One picture in all modes
The canvas and the still version SHALL draw the lines, the streams, the light and the animals from the same
data and the same formula.

#### Scenario: Canvas against still version
- **WHEN** a person compares a screenshot of the two modes at the top of the page, with the time stopped (C9)
- **THEN** the mean difference in the waves is 1.6 levels or less

#### Scenario: No WebGL
- **WHEN** WebGL2 is not available or the device has low power (C14)
- **THEN** the page shows the same picture, and the animals move with CSS only

### Requirement: Reduced motion stays still
The site SHALL NOT move any part of the backdrop when the visitor prefers reduced motion, or on a phone.

#### Scenario: Two screenshots
- **WHEN** a person takes two screenshots with reduced motion, 5 seconds apart (C10)
- **THEN** the two screenshots are equal

### Requirement: Text contrast
All text SHALL have a contrast of 4.5:1 or more against each pixel of the water, the lines, the light and the grain
behind it.

#### Scenario: Each section at three sizes
- **WHEN** a person measures the text area of each section at 390, 1440 and 1920 pixels (C5)
- **THEN** the lowest contrast of `foam` and of the quiet text color is 4.5 or more

### Requirement: SPEC MODE lines stay
While SPEC MODE is on, each water line SHALL be one thin line with no fill, and the grain SHALL NOT show.

#### Scenario: Line version
- **WHEN** a person switches SPEC MODE on in each rendering mode (C11)
- **THEN** the picture boxes, the outlines and the single water lines show, and nothing has a fill

### Requirement: The page stays fast
The change MUST NOT make the page larger or slower than the limits in C3 and C12.

#### Scenario: Size
- **WHEN** a person builds the site (C3)
- **THEN** each file is in its limit, and the list of files does not change

#### Scenario: Frame time
- **WHEN** a person compares the frame time with the base build on the same computer (C12)
- **THEN** the median is not more than 1 millisecond longer, and the canvas stays in use
