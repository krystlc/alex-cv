import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { createServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'

// What the page must hold without any JavaScript.
let server: ViteDevServer
let html: string
let text: string
let cv: typeof import('../src/content/cv.ts')
let specs: typeof import('../src/content/specs.ts')
let page: { html: string; jsonLd: object; files: Record<string, string> }

const decode = (s: string) => s.replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')

before(async () => {
  server = await createServer({
    configFile: false,
    appType: 'custom',
    cacheDir: 'node_modules/.vite-test',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
    plugins: [react()],
    server: { middlewareMode: true, hmr: false, ws: false },
  })
  page = (await server.ssrLoadModule('/src/prerender.ts')) as typeof page
  html = page.html
  specs = (await server.ssrLoadModule('/src/content/specs.ts')) as typeof specs
  cv = (await server.ssrLoadModule('/src/content/cv.ts')) as typeof cv
  text = decode(html.replace(/<[^>]+>/g, ''))
})

after(() => server.close())

test('has one h1, and headings that never skip a level', () => {
  const levels = [...html.matchAll(/<h([1-6])/g)].map(([, level]) => Number(level))
  assert.equal(levels[0], 1)
  assert.equal(levels.filter((level) => level === 1).length, 1)
  levels.slice(1).forEach((level, i) => assert.ok(level <= levels[i] + 1))
})

test('every link within the page, old ones included, has a target', () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id)
  assert.equal(new Set(ids).size, ids.length)
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map(([, id]) => id)
  for (const id of [...targets, 'top', 'about', 'experience', 'skills', 'testimonial', 'contact']) {
    assert.ok(ids.includes(id), `#${id}`)
  }
})

test('shows every skill once, the three excerpts and every system with its spec', () => {
  assert.equal(cv.skills.items.length, 22)
  for (const { name } of cv.skills.items) {
    assert.equal(decode(html).split(`<dd>${name}</dd>`).length, 2, name)
  }
  assert.equal(cv.testimonial.excerpts.length, 3)
  for (const excerpt of cv.testimonial.excerpts) assert.ok(text.includes(excerpt))
  assert.equal(cv.systems.items.length, 5)
  for (const system of cv.systems.items) assert.ok(text.includes(JSON.stringify(system, null, 2)), system.system)
})

test('both text files list the same systems as the page, and every job and skill', () => {
  const names = cv.systems.items.map(({ system, company }) => (company ? `${system}, ${company}` : system))
  for (const name of ['llms.txt', 'resume.md']) {
    const file = page.files[name]
    const section = file.split('## Systems\n')[1].split('\n## ')[0]
    assert.deepEqual([...section.matchAll(/^### (.+)$/gm)].map(([, title]) => title), names, name)
    for (const { role, company } of cv.experience.jobs) assert.ok(file.includes(`### ${role}, [${company}]`), company)
    for (const skill of cv.skills.items) assert.ok(file.includes(skill.name), skill.name)
    assert.doesNotMatch(file, /undefined|\[object/)
  }
})

test('structured data describes a person on a profile page', () => {
  const data = JSON.parse(JSON.stringify(page.jsonLd))
  assert.equal(data['@type'], 'ProfilePage')
  assert.equal(data.mainEntity['@type'], 'Person')
  assert.equal(data.mainEntity.name, cv.intro.name)
})

test('spec mode knows every section on the page, in order, as valid JSON', () => {
  const ids = [...html.matchAll(/<(?:header|section|footer) id="([^"]+)"/g)].map(([, id]) => id)
  assert.deepEqual(specs.specs.map(({ id }) => id), ids)
  for (const { spec } of specs.specs) assert.deepEqual(JSON.parse(specs.compactJson(spec)), spec)
})

// Site copy: the pictures carry the theme, the words do not.
const RETIRED = [
  'web worlds', 'unmistakably human', 'rock-solid', 'playful', 'Frontend Craft', 'Voyages', 'Ship Manifests',
  'Tools of the tide', 'Notes on the breeze', 'coastal tea', 'something durable', 'spearheaded',
  'Stack / Contract', 'OH, HELLO THERE', 'DoD-grade', 'Web3',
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
