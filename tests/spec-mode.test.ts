import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { createServer, type ViteDevServer } from 'vite'

// The colors that keep the text readable while SPEC MODE draws the backdrop as lines.
let server: ViteDevServer
let data: typeof import('../src/backdrop/scenes.ts')

before(async () => {
  server = await createServer({
    configFile: false,
    appType: 'custom',
    cacheDir: 'node_modules/.vite-test',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false },
  })
  data = (await server.ssrLoadModule('/src/backdrop/scenes.ts')) as typeof data
})

after(() => server.close())

/** `foam` and `foam-muted`, as in `src/index.css`. */
const FOAM = '#f4efe6'
const FOAM_MUTED = '#9bbac2'

const channels = (color: string) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16))

/** The WCAG relative luminance of a color, from its channels of 0 to 255. */
function luminance(color: number[]) {
  const [r, g, b] = color.map((value) => {
    const share = value / 255
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: number[], b: number[]) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

/** `line` at `strength` over `ground`, as the screen mixes them. */
const mix = (line: number[], ground: number[], strength: number) => (
  ground.map((value, i) => value + (line[i] - value) * strength)
)

test('text keeps its contrast against its edge', () => {
  for (const { id, water, muted } of data.scenes) {
    for (const text of [FOAM, muted]) {
      assert.ok(contrast(channels(text), channels(water[2])) >= 4.5, `${id}: ${text}`)
    }
  }
})

test('a faint line keeps the contrast of the text over it', async () => {
  const css = await readFile(new URL('../src/backdrop/backdrop.css', import.meta.url), 'utf8')
  const faint = Number(/--spec-faint:\s*([\d.]+)\s*;/.exec(css)?.[1])
  assert.ok(faint > 0, '--spec-faint')
  for (const { id, water, muted } of data.scenes) {
    for (const ground of [water[1], water[2]]) {
      const under = mix(channels(FOAM_MUTED), channels(ground), faint)
      for (const text of [FOAM, muted]) {
        assert.ok(contrast(channels(text), under) >= 4.5, `${id}: ${text} over ${ground}`)
      }
    }
  }
})
