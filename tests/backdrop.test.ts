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
    ...data.scenes.flatMap((scene) => data.animalsOf(scene).map(({ name }) => name)),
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

test('animals that cross look where they go, and start and end out of view', () => {
  // In the paintings of these the head is on the left, so one that goes right is turned over (-1).
  const faces = {
    'about-far-fish-1': 1,
    'about-far-fish-2': -1,
    'reef-fish-1': -1,
    'reef-fish-2': -1,
    'systems-far-barracuda': -1,
    'systems-barracuda': -1,
    'deep-far-barracuda': 1,
    'skills-barracuda': -1,
    'dusk-far-barracuda': -1,
  }
  const crossing = data.scenes.flatMap(data.animalsOf).filter(({ route }) => route)
  assert.deepEqual(Object.fromEntries(crossing.map((animal) => [animal.name, data.faceOf(animal)])), faces)

  for (const { name, motion, route } of crossing) {
    assert.equal(motion, 'cross', name)
    for (const page of [768, 1440, 1920]) {
      for (const width of [0.03 * page, 0.11 * page]) {
        const at = (share: number) => data.crossAt(route!, page, width, (share - route!.start) * route!.crossing)
        const [first, last] = [at(1e-6), at(1 - 1e-6)]
        const [left, right] = route!.heading > 0 ? [first, last] : [last, first]
        assert.ok(left + width < 0, `${name} on the left of ${page}`)
        assert.ok(right > page, `${name} on the right of ${page}`)
        // The head goes in front, all the way.
        assert.ok(Math.sign(at(0.6) - at(0.4)) === route!.heading, name)
      }
    }
  }
})

test('every scene has a background: dim paintings, slower than the clear ones', () => {
  for (const { id, far = [], creatures = [] } of data.scenes) {
    assert.ok(far.length > 0, id)
    for (const creature of far) {
      assert.ok('painting' in creature, creature.name)
      assert.ok((creature.opacity ?? 1) <= 0.5, creature.name)
      // A far one and a near one move in different ways, so compare how fast their bodies bend.
      const near = creatures.filter((other) => 'painting' in other && other.painting === creature.painting)
      for (const other of near) {
        assert.ok(creature.wiggle!.period > other.wiggle!.period, `${creature.name}, ${other.name}`)
      }
    }
  }
})
