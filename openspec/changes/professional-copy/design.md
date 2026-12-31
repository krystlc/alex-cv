# Design

## Context

- `src/content/cv.ts` is the only source of CV facts. The page, JSON-LD, `llms.txt`, `resume.md` and the
  SPEC MODE JSON read it. Some labels are in the components in `src/ui/`.
- `index.html` holds the title, the meta and share text, and a comment for people who read the source.
- `public/og.jpg` shows three hero lines as pixels. Images are out of scope, so these lines must not change.
- No present test contains a line of site text. `tests/page.test.ts` needs exactly 22 skills, 3 excerpts
  and 5 systems, and one `h1`.
- `SPEC.md` repeats some of the text, so it must change too.

## Goals / Non-Goals

**Goals:** The exact text in "Text table" is on the site, and tests protect it.

**Non-Goals:** New facts, new sections, SPEC MODE changes (ticket BAD-52), scenes, canvas, images, deployment.

## Decisions

1. **The table is the contract.** The implementer copies each new text exactly. The site text uses the
   typographic apostrophe (`’`). Alternative: wording guidelines only. Rejected, because the owner approves words.
2. **The hero does not change.** The share image shows the same lines, and they are already professional.
3. **Depth labels become readings.** `DEPTH -40m` agrees with the `Depth` reading in SPEC MODE. The rail
   and the numbers stay. Alternative: keep `BELOW THE LINE` as a part of the picture. Rejected, because it is text.
4. **SPEC MODE labels stay.** BAD-52 owns them. The JSON there changes automatically with the content.
5. **Fact fields stay.** Only prose, headings and skill names change. The skill count and groups stay.
6. **The new paragraphs contain only present facts.** The process in the third paragraph comes from the
   `workflow` entry. Token efficiency stays in the skills list.

## Text table

`cv` is `src/content/cv.ts`.

| ID | Location | Present text | New text | Reason |
|---|---|---|---|---|
| T1 | cv `intro.experience` (`llms.txt`) | 8+ yrs crafting web worlds | 8+ years in frontend engineering | Removes the metaphor |
| T2 | cv `about.title` | Crafting joyful, resilient web worlds | Architecture and design systems | Names the work in the section |
| T3 | cv `about.paragraphs[0]` (also JSON-LD) | I’m Alex Valle, a Senior Frontend Engineer who loves turning complex product ideas into interfaces that feel warm, fast, and unmistakably human. | I’m Alex Valle, a senior frontend engineer. I turn complex product requirements into fast, accessible interfaces. My work includes point-of-sale, defense and booking systems. | States the work and the domains, not feelings |
| T4 | cv `about.paragraphs[1]` (also JSON-LD) | Over the past eight years I’ve led design systems, React and Vue architectures, and full-stack TypeScript platforms—balancing playful motion with rock-solid accessibility. | Over the past eight years I’ve led design systems, React and Vue architectures, and full-stack TypeScript platforms, balancing motion design with WCAG accessibility. | Names the standard; removes the cliché |
| T5 | cv `about.paragraphs[2]` (also JSON-LD) | Today I also orchestrate AI coding agents: splitting work across subagents, matching each task to the right model, and keeping token use lean. | I also direct AI coding agents from an approved spec: work split across subagents, each task routed to a suitable model, automated checks, and human approval before merge. | Shows the engineering controls |
| T6 | cv `about.facts[0]` value | 8+ yrs | 8+ years | Full word |
| T7 | cv `about.facts[0]` label | Frontend Craft | Frontend engineering | Standard term |
| T8 | cv `about.facts[2]` label | React & Vue | React, Vue & Node.js | The value is `Full-Stack`, so the label needs the server side. Node.js is in the skills |
| T9 | cv `experience.title` | Voyages & roles | Experience | Agrees with the navigation |
| T10 | cv `experience.jobs[0].summary` (text files) | Deliver real-time point-of-sale features end to end, and spearheaded the authentication revamp for PCI compliance. | Deliver real-time point-of-sale features end to end. Led the authentication overhaul for PCI compliance. | Direct verbs |
| T11 | cv `experience.jobs[1].summary` (text files) | Delivered mission-critical software for the Department of Defense, and acted as technical lead for junior developers. | Delivered mission-critical software for the Department of Defense. Served as technical lead for junior developers. | Two clear statements |
| T12 | cv `experience.jobs[2].summary` (text files) | Engineered a high-traffic booking system with real-time availability, and directed the frontend roadmap. | Built a high-traffic booking system with real-time availability. Directed the frontend roadmap. | Two clear statements |
| T13 | cv `systems.title` | Ship Manifests | Selected systems | Removes the metaphor |
| T14 | cv `systems.items[0].outcome` | Real-time features end to end; led the authentication revamp for PCI compliance. | Real-time features end to end; led the authentication overhaul for PCI compliance. | Agrees with T10 |
| T15 | cv `systems.items[1].outcome` | Delivered mission-critical software; technical lead for junior developers. | Delivered mission-critical software; served as technical lead for junior developers. | Adds the missing verb |
| T16 | cv `systems.items[2].outcome` | High-traffic booking with real-time availability; directed the frontend roadmap. | Built high-traffic booking with real-time availability; directed the frontend roadmap. | Adds the missing verb |
| T17 | cv `systems.items[3].outcome` | Prerendered static site; one content source generates the page, JSON-LD and llms.txt. | Prerendered static site. One typed content source generates the page, JSON-LD, llms.txt and resume.md; WebGL loads after first paint. | Gives an interviewer details that the repository proves |
| T18 | cv `skills.title` | Tools of the tide | Technical skills | Removes the metaphor |
| T19 | cv `skills.items` | Orchestration | Agent Orchestration | Clear without its group; it is a present keyword |
| T20 | cv `skills.items` | MCP Practices | MCP | The protocol name is enough |
| T21 | cv `skills.items` | WCAG A11y | WCAG Accessibility | No slang abbreviation |
| T22 | cv `skills.items` | Web Motion | Web Animation | Standard term |
| T23 | cv `skills.items` | Nest.js | NestJS | Official spelling |
| T24 | cv `testimonial.title` | Notes on the breeze | Recommendation | Agrees with `llms.txt` |
| T25 | cv `contact.title` | Let’s build something durable. | Get in touch | Direct |
| T26 | cv `contact.intro` | Open to Q1 senior frontend & design-system roles, or a friendly chat over coastal tea. | Open to senior frontend and design-system roles for Q1 2027, or a technical conversation. | Removes the joke; gives the year |
| T27 | `src/ui/DepthRail.tsx` | 0m / SURFACE | DEPTH 0m | A reading, not a scene name |
| T28 | `src/ui/Experience.tsx` | -40m / BELOW THE LINE | DEPTH -40m | As T27 |
| T29 | `src/ui/Footer.tsx` | -100m / OCEAN FLOOR | DEPTH -100m | As T27 |
| T30 | `src/ui/Systems.tsx`, column head | System Name | System | Shorter |
| T31 | `src/ui/Systems.tsx`, column head and `dt` (2 places) | Stack / Contract | Stack | The cell contains only the stack |
| T32 | `src/prerender.ts` (`llms.txt`) | In the open: | Source: | Direct |
| T33 | `index.html`, source comment | The box that starts with `OH, HELLO THERE.` | The box in "Source comment" | Removes the joke and two unsupported claims |

### Source comment

Replace the full comment, from `<!--/*` to `*/-->`, with this text. Keep the present indentation.

```html
        <!--/*
          _____________________________________________________________
         |                                                             |
         |   ALEX VALLE - SENIOR FRONTEND ENGINEER                     |
         |   The page is prerendered: all of its text is in this HTML. |
         |_____________________________________________________________|
         |                                                             |
         |   Stack  : React | Vue | Nuxt | NestJS | TypeScript | Zod   |
         |   Agents : Codex | herdr | Subagents | MCP | Model routing  |
         |   Work   : Point of sale | Defense software | Booking       |
         |   Source : https://github.com/krystlc/alex-cv               |
         |   Contact: alex.valle@gmail.com                             |
         |_____________________________________________________________|
        */-->
```

### Text that stays

| Location | Text | Reason |
|---|---|---|
| Hero | Available for Q1 2027; Alex Valle; Deterministic harnesses for non-deterministic systems.; React, Vue, R3F, and spec-driven AI agents | The share image shows it |
| Hero buttons | Explore Systems; Copy llms.txt → | Clear |
| Navigation | AV; About; Experience; Systems; Contact; Menu; `Sections`; `AV, back to top` | Clear |
| Rail, for screen readers | , continue to About | The link name becomes `DEPTH 0m, continue to About` |
| About facts | AI Agents / Subagents & MCP; Full-Stack | Clear |
| Systems | System names, employers, roles, stacks; Role / Outcome; Inspect Spec; the full workflow entry | Facts, or clear |
| Skills | The other 17 names and the four groups | Correct names |
| Recommendation | Three excerpts, name, role, Read more on LinkedIn | Quotation |
| Contact | Copy Resume (Markdown); Email; GitHub; LinkedIn; View commit history → | Clear |
| Copy states | Copied {file}; Copy failed.; Open {file} | Clear |
| SPEC MODE | [Spec Mode]; Spec mode; Depth; FPS; Viewport; Section; component names | Ticket BAD-52 |
| `index.html` | Title, description, keywords, Open Graph and Twitter text, image alt text | SEO; the alt text describes the present image |
| `vite.config.ts` | Summary for AI agents; Resume as Markdown | Clear |
| Text files | All other headings and labels | Clear |

The decorative images have empty `alt` text and are `aria-hidden`. The site has no print version, PDF,
form or custom 404 page.

## SPEC.md edits

- Section 3, depth table: `DEPTH 0m`, `DEPTH -40m`, `DEPTH -100m`; "Selected systems grid"; for About,
  "Three paragraphs and three facts".
- Section 3, Hero: the rail text is `DEPTH 0m ↓`.
- Section 3, "Ship Manifests": the new name is "Selected systems". The columns are `System`, `Stack`,
  `Role / Outcome` and `Inspect Spec →`. Copy T14 to T17 into the table.
- Section 3, Footer: the heading is "Get in touch".
- Section 7, Phase 3A scope: "Selected systems".
- `src/index.css`: the comment that starts with "Ship Manifests:" starts with "Selected systems:".

## Tests

Add these three tests to `tests/page.test.ts`. They use the variables that the file already has, and
need `import { readFile } from 'node:fs/promises'`.

```ts
// Site copy: the pictures carry the theme, the words do not.
const RETIRED = [
  'web worlds', 'unmistakably human', 'rock-solid', 'playful', 'Frontend Craft', 'Voyages', 'Ship Manifests',
  'Tools of the tide', 'Notes on the breeze', 'coastal tea', 'something durable', 'spearheaded', 'BELOW THE LINE',
  'OCEAN FLOOR', '/ SURFACE', 'Stack / Contract', 'OH, HELLO THERE', 'DoD-grade', 'Web3',
]

test('no retired phrase is left on the page, in the text files, in the structured data or in the page source', async () => {
  const source = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  const places = { page: decode(html), source, jsonLd: JSON.stringify(page.jsonLd), specs: JSON.stringify(specs.specs), ...page.files }
  for (const [place, content] of Object.entries(places)) {
    for (const phrase of RETIRED) assert.ok(!content.toLowerCase().includes(phrase.toLowerCase()), `${place}: ${phrase}`)
  }
})

test('the section headings are the approved ones, in order', () => {
  const headings = [...html.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map(([, heading]) => heading)
  assert.deepEqual(headings, [
    'Architecture and design systems', 'Experience', 'Selected systems', 'Technical skills', 'Recommendation', 'Get in touch',
  ])
})

test('the hero shows the same three lines as the share image', () => {
  for (const line of [
    'Available for Q1 2027', 'Deterministic harnesses for non-deterministic systems.', 'React, Vue, R3F, and spec-driven AI agents',
  ]) assert.ok(text.includes(line), line)
})
```

With the present text, the first two tests fail and the third passes. With the new text, all pass.

## Checks

Base commit: `a762588`. Run the commands in Bash, from the root of the repository, after `pnpm install`
and `pnpm build`.

| ID | Requirement | Command or step | Pass |
|---|---|---|---|
| C1 | All | `pnpm typecheck && pnpm lint && pnpm test && pnpm build` | Exit code 0; 16 tests pass |
| C2 | Professional wording; Source comment | `grep -rniE "web worlds\|unmistakably human\|rock-solid\|playful\|frontend craft\|voyages\|ship manifests\|tools of the tide\|notes on the breeze\|coastal tea\|something durable\|spearheaded\|below the line\|ocean floor\|/ surface\|stack / contract\|hello there\|dod-grade\|web3" dist/index.html dist/llms.txt dist/resume.md dist/assets/index-*.js src/content src/ui index.html` | No output |
| C3 | Professional wording | `grep -oE "DEPTH -?[0-9]+m" dist/index.html` | `DEPTH 0m`, `DEPTH -40m`, `DEPTH -100m` |
| C4 | Descriptive section headings | `grep -oE "<h2[^>]*>[^<]+" dist/index.html` | The six headings, in order |
| C5 | Facts stay the same | `git diff -U0 a762588 -- src/content/cv.ts \| grep -E '^[-+] +(url\|jobTitle\|name\|availability\|thesis\|stack\|role\|company\|href\|system\|email\|github\|spec\|commits\|linkedin):'` | No output |
| C6 | Facts stay the same | `grep -ohE "8\+ y[a-z]+\|past eight years" dist/llms.txt dist/index.html \| sort -u` | Only `8+ years` and `past eight years` |
| C7 | Quotations stay word for word | `git diff -U0 a762588 -- src/content/cv.ts \| grep -E "exceptional software\|strategic thinker\|every stakeholder"` | No output |
| C8 | Search metadata stays stable | `git diff -U0 a762588 -- index.html \| grep -E '^[-+] +(<[a-z]\|name=\|property=\|content=\|href=\|/>)'` | No output |
| C9 | Text agrees with the share image | Open `public/og.jpg` and the hero side by side | The three lines agree |
| C10 | No scene or image change | `git diff --name-only a762588 -- src/backdrop public art scripts` | No output |
| C11 | Text fits the layout | `pnpm preview`. At 320, 390, 768 and 1440 px, run `document.documentElement.scrollWidth <= innerWidth` in the console, then scroll the full page | `true` each time; no text is cut off or lies on other text |
| C12 | Text fits the layout | At 390 and 1440 px, look at the skills, the buttons and the depth labels. At 390 px, also look at the rail | Each is on one line; the rail does not touch the hero text |
| C13 | Text table | Compare each row T1 to T33 with the source | Each new text is the same, character for character |

In the table, `\|` is a Markdown escape. Type `|` in the command.

## Risks / Trade-offs

- [The browser could not start in the planning environment, so the fit is an estimate from the font
  widths] → C11 and C12 check it in a browser. The estimate: each About paragraph is 1 line longer or
  less at 390 px, and the longest result (T17) has 4 lines at 390 px and is not longer than the present
  longest result at 768 px.
- [`Agent Orchestration` and `WCAG Accessibility` can wrap at 768 px and below 360 px] → This is
  acceptable: two present skills already wrap at 320 px. The one-line rule applies at 390 and 1440 px.
- [Search engines see new headings] → The title, descriptions, keywords and ids stay the same.

## Migration Plan

Merge starts no deployment. To go back, revert the commit.
