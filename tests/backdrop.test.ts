import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { createServer, type ViteDevServer } from 'vite'

// The drawing rules that the still version and the canvas share.
let server: ViteDevServer
let streams: typeof import('../src/backdrop/streams.ts')
let data: typeof import('../src/backdrop/scenes.ts')
let layers: typeof import('../src/backdrop/layers.ts')

before(async () => {
  server = await createServer({
    configFile: false,
    appType: 'custom',
    cacheDir: 'node_modules/.vite-test',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false },
  })
  streams = (await server.ssrLoadModule('/src/backdrop/streams.ts')) as typeof streams
  data = (await server.ssrLoadModule('/src/backdrop/scenes.ts')) as typeof data
  layers = (await server.ssrLoadModule('/src/backdrop/layers.ts')) as typeof layers
})

after(() => server.close())

const allBands = () => [
  ...data.waves, data.frontWave,
  ...data.scenes.flatMap(({ curtain, body }) => [curtain, body].filter((band) => band !== undefined)),
]

test('no line ever crosses the next one, or leaves the reach of its band', () => {
  for (const band of allBands()) {
    assert.ok(streams.crowding(band) < 1, band.name)
    const levels = data.inkLevels(band.ink).map(({ v }) => v)
    for (const turn of [0, 1.3, 7, 40, 333]) {
      for (let u = 0; u <= 1; u += 0.02) {
        const heights = levels.map((v) => streams.lineAt(band, u, v, turn))
        heights.forEach((y, i) => {
          assert.ok(Math.abs(y - levels[i]) <= band.amp + 1e-9, band.name)
          if (i > 0) assert.ok(y > heights[i - 1], `${band.name} at ${u}`)
        })
      }
    }
  }
})

test('every curtain ends in the colour of the section it opens', () => {
  for (const { id, curtain, water } of data.scenes) {
    if (curtain) assert.equal(curtain.fills.at(-1)?.low, water[0], id)
  }
})

test('layer names are unique, so each drawing finds its own place', () => {
  const names = [
    ...allBands().map(({ name }) => name),
    ...data.scenes.flatMap(({ riders = [], creatures = [] }) => [...riders, ...creatures].map(({ name }) => name)),
  ]
  assert.equal(new Set(names).size, names.length)
})

/** Width and height of a WebP file with transparency, from its header. */
async function sizeOf(file: string) {
  const bytes = await readFile(new URL(`../public/assets/${file}`, import.meta.url))
  assert.equal(bytes.toString('latin1', 12, 16), 'VP8X', file)
  return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1]
}

test('every painting has a large and a small file of the size that the page is told', async () => {
  for (const [name, { width, height, small }] of Object.entries(layers.paintings)) {
    assert.deepEqual(await sizeOf(`${name}.webp`), [width, height], name)
    assert.equal((await sizeOf(`${name}-sm.webp`))[0], small, name)
  }
})

test('swimmers look the way they set off, and riders the way the lines carry them', () => {
  // In fish.webp the head is on the left, and the drawn fish look to the right.
  // So a goldfish that goes right is turned over (-1), and a drawn fish is not (1).
  const faces = {
    'about-fish-1': -1,
    'about-fish-2': 1,
    'about-fish-3': 1,
    'reef-fish-1': -1,
    'reef-fish-2': -1,
    'systems-dart-1': 1,
    'systems-dart-2': 1,
    'systems-dart-3': 1,
    'deep-fish': 1,
    'skills-dart': 1,
    'dusk-fish-1': -1,
    'dusk-fish-2': 1,
  }
  const swimmers = data.scenes.flatMap(({ riders = [], creatures = [] }) => (
    [...riders, ...creatures.filter(({ motion }) => motion === 'swim')]
  ))
  assert.deepEqual(Object.fromEntries(swimmers.map((swimmer) => [swimmer.name, data.faceOf(swimmer)])), faces)
})

test('a scene has painted fish or drawn fish, not both', () => {
  for (const { id, riders = [], creatures = [], passer } of data.scenes) {
    const fish = [...riders, ...creatures, ...(passer ? [passer] : [])]
      .filter((look) => ('painting' in look ? look.painting === 'fish' : ['fish', 'dart'].includes(look.kind)))
    assert.ok(new Set(fish.map((look) => 'painting' in look)).size <= 1, id)
  }
})
