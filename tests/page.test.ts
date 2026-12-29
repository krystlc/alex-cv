import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'

// What the page must hold without any JavaScript.
let server: ViteDevServer
let html: string
let text: string
let cv: typeof import('../src/content/cv.ts')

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
  html = (await server.ssrLoadModule('/src/prerender.ts')).html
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
