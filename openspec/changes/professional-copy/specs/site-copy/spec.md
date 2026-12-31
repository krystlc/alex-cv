# Spec Delta

## Purpose

Defines how the text of the site speaks to hiring managers and technical interviewers, and protects the
CV facts, the quotations and the layout when that text changes.

## ADDED Requirements

### Requirement: Professional wording
All text that the site gives to a visitor or a machine SHALL be direct and professional. It MUST NOT use
sea, voyage or craft metaphors, except in the depth labels, which are a part of the illustration.

#### Scenario: Retired phrases are gone
- **WHEN** a person searches the built page, its scripts, `llms.txt` and `resume.md` for the retired phrases, ignoring case
- **THEN** the search finds none of them

### Requirement: Depth labels stay
The site SHALL keep the depth labels as a part of the illustrated theme.

#### Scenario: Labels at the three depths
- **WHEN** a person reads the depth labels in the hero, Experience and Contact
- **THEN** they are `0m / SURFACE`, `-40m / BELOW THE LINE` and `-100m / OCEAN FLOOR`

### Requirement: Descriptive section headings
Each section heading SHALL name the content of its section.

#### Scenario: Headings in page order
- **WHEN** a person lists the level 2 headings of the built page
- **THEN** they are, in order, `Architecture and design systems`, `Experience`, `Selected systems`, `Technical skills`, `Recommendation` and `Get in touch`

### Requirement: Facts stay the same
A change of wording MUST NOT add, remove or increase a fact: employer, job title, date, technology, team
size, metric or result.

#### Scenario: Structured facts are equal
- **WHEN** a person compares the names, employers, roles, stacks, links and contact data before and after the change
- **THEN** there is no difference

#### Scenario: Years of experience are equal
- **WHEN** a person reads each statement about years of experience
- **THEN** it says `8+ years` or `the past eight years`

### Requirement: Source comment states supported facts
The comment for people who read the HTML source SHALL contain only claims that the CV content supports.

#### Scenario: Unsupported claims are gone
- **WHEN** a person opens the source of the built page
- **THEN** the comment does not contain `Web3` or `DoD-grade`

### Requirement: Quotations stay word for word
The site SHALL show each quotation of another person exactly as that person wrote it.

#### Scenario: Three excerpts are equal
- **WHEN** a person compares the three recommendation excerpts before and after the change
- **THEN** each character is the same

### Requirement: Text agrees with the share image
The hero SHALL show the same availability, thesis and stack lines as the social preview image.

#### Scenario: Hero and image agree
- **WHEN** a person compares the hero with the social preview image
- **THEN** both show `Available for Q1 2027`, `Deterministic harnesses for non-deterministic systems.` and `React, Vue, R3F, and spec-driven AI agents`, ignoring case

### Requirement: Search metadata stays stable
A change of wording SHALL keep the page title, the descriptions and the keywords unless the change gives a reason.

#### Scenario: Metadata is equal
- **WHEN** a person compares the title and meta elements before and after the change
- **THEN** there is no difference

### Requirement: Text fits the layout
The text SHALL fit the present layout on phones, tablets and desktop screens.

#### Scenario: No overflow
- **WHEN** the page is open at 320, 390, 768 and 1440 pixels wide
- **THEN** the page has no horizontal scroll, and no text is cut off or lies on other text

#### Scenario: Short labels stay on one line
- **WHEN** the page is open at 390 and 1440 pixels wide
- **THEN** each skill, button and depth label is on one line
