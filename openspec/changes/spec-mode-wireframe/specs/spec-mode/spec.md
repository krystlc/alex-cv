# Spec Delta

## Purpose

Defines how the painted backdrop shows its parts while SPEC MODE is on, and protects the readability of the
text and the normal mode. The check IDs (C1 to C13) are in `design.md`.

## ADDED Requirements

### Requirement: Pictures are empty boxes
While SPEC MODE is on, the site SHALL show each picture and each drawn creature of the backdrop as an empty
rectangle with a 1px solid border, at the place and size of that picture.

#### Scenario: Canvas
- **WHEN** SPEC MODE is on in canvas mode and a person runs the probe at each section (C4)
- **THEN** no draw call uses a picture, and each still picture in view has a border on its four sides

#### Scenario: CSS and static modes
- **WHEN** SPEC MODE is on in CSS or static mode and a person runs the probe (C5)
- **THEN** each picture has a solid 1px outline at full opacity, and no picture content is visible

#### Scenario: Swimmer over a title
- **WHEN** SPEC MODE is on and the swimmer above a section title crosses the page (C6)
- **THEN** it is an empty box with a border

### Requirement: Shapes are lines
While SPEC MODE is on, the site SHALL draw the waves, curtains, streams, light rays and light patches as
lines with no fill.

#### Scenario: Canvas
- **WHEN** SPEC MODE is on in canvas mode and a person runs the probe at each section (C4)
- **THEN** no draw call fills a shape, and less than 30% of the canvas pixels are painted

#### Scenario: CSS and static modes
- **WHEN** SPEC MODE is on in CSS or static mode and a person runs the probe (C5)
- **THEN** no shape has a fill

### Requirement: No element is lost
SPEC MODE SHALL show each element that the normal mode shows at the same scroll position.

#### Scenario: Equal number of draw calls
- **WHEN** a person runs the probe before and after the switch at the same scroll position (C4)
- **THEN** the number of draw calls is the same

### Requirement: Lines agree with the section outlines
The lines of the backdrop SHALL be 1px wide. They SHALL have the color of the inactive section outline below
the waterline, and the color `ink-muted` in the hero. The outline of the active section SHALL stay the
strongest line on the page.

#### Scenario: Color and width
- **WHEN** a person compares the lines with the tokens in `src/index.css` (C4, C5, C7)
- **THEN** the lines are `#9bbac2` below the waterline and `#4f6b75` in the hero, and the active outline is 2px wide in the accent color

### Requirement: Text stays readable
While SPEC MODE is on, all page text SHALL stay readable over the lines, on phones and on desktop screens.

#### Scenario: Text edge
- **WHEN** SPEC MODE is on and a person reads the computed text shadow of each section below the waterline (C5)
- **THEN** each letter has an edge in the darkest water color of its section, and the text has a contrast of 4.5:1 or more against that color (C2)

#### Scenario: Reading at two widths
- **WHEN** a person reads all text with SPEC MODE on at 390 and 1440 pixels wide (C7)
- **THEN** each word is readable, and no line, except the box of the swimmer over a title, touches a letter below the waterline, and no line goes behind the hero text

### Requirement: Motion follows the rendering mode
SPEC MODE SHALL keep the motion of the present rendering mode. The boxes SHALL stay rectangular. The change
between the modes SHALL be immediate, with no transition.

#### Scenario: Canvas motion continues
- **WHEN** a person switches SPEC MODE on in canvas mode (C8)
- **THEN** each box is where its picture was and continues to move, and the box does not bend

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion and switches SPEC MODE on (C9)
- **THEN** the lines appear at once and nothing moves

### Requirement: Normal mode returns
When SPEC MODE is switched off, with the button or with Escape, the site SHALL look and operate as it did
before SPEC MODE was on.

#### Scenario: Ten switches and a new window size
- **WHEN** a person switches SPEC MODE on and off ten times, and changes the window size while it is on (C10)
- **THEN** the probe gives the same draw calls and picture opacities as before, and the canvas is still in use

### Requirement: Normal mode does not change
The change MUST NOT alter the look, the prerendered page body, the shaders or the list of downloaded files of
the normal mode.

#### Scenario: Same page and same files
- **WHEN** a person compares the build before and after the change (C3, C11)
- **THEN** the prerendered page body and the list of requested files are the same, and the sizes stay within the limits in C3

#### Scenario: Same shaders
- **WHEN** a person compares the shader sources in use before and after the change in normal mode (C12)
- **THEN** there is no difference
