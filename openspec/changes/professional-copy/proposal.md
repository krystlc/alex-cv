# Proposal

## Why

Linear ticket BAD-51 asks for text that is less whimsical and more professional. The illustrated UI
already gives the site its character. The words must show a hiring manager and a technical interviewer
that the developer is experienced and uses correct engineering terms.

## What Changes

- Replace the sea and craft metaphors in headings, depth labels, the About text and the contact text.
- Use standard engineering terms for skills: `NestJS`, `MCP`, `WCAG Accessibility`, `Web Animation`,
  `Agent Orchestration`.
- Write the job and system results as short, direct statements. No fact changes.
- Replace the joke in the HTML source comment, and remove two claims there that the CV facts do not
  support (`DoD-grade security`, `Web3`).
- Update `SPEC.md`, which records the present text.
- Add tests that keep the retired phrases out and the approved headings in.

These items do not change: section order, layout, links, section ids, the page title, the meta and share
descriptions, the keywords, the three quotations, SPEC MODE labels, scenes, canvas and images.

## Capabilities

### New Capabilities

- `site-copy`: The wording rules for all text that a visitor or a machine reads on the site, and the
  limits that protect the facts in it.

### Modified Capabilities

None. The project has no main specs yet.

## Impact

- Text: `src/content/cv.ts`, `src/ui/DepthRail.tsx`, `src/ui/Experience.tsx`, `src/ui/Footer.tsx`,
  `src/ui/Systems.tsx`, `src/prerender.ts`, `index.html`.
- One code comment: `src/index.css`.
- Tests: `tests/page.test.ts`. Documentation: `SPEC.md`.
- Generated from the same text, with no code change: JSON-LD, `llms.txt`, `resume.md` and the SPEC MODE JSON.
- No dependency, API or build change. No deployment.
