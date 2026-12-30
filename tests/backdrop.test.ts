import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer, type ViteDevServer } from 'vite'

// The drawing rules that the still version and the canvas share.
let server: ViteDevServer
let streams: typeof import('../src/backdrop/streams.ts')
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
  streams = (await server.ssrLoadModule('/src/backdrop/streams.ts')) as typeof streams
  data = (await server.ssrLoadModule('/src/backdrop/scenes.ts')) as typeof data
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
