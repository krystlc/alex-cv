import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { createServer, type ViteDevServer } from 'vite'
import type { Band } from '../src/backdrop/scenes.ts'
import type { Stroke } from '../src/backdrop/streams.ts'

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
  ...data.scenes.flatMap(({ curtain, body, head }) => [curtain, body, head].filter((band) => band !== undefined)),
]

const levelsOf = ({ ink }: Band) => (ink ? ink.lines.map(({ v }) => v) : [])

/** Is the brush on the paper here? */
const drawn = ({ span: [from, to] }: Stroke, u: number) => u >= from && u <= to

/** Each band with lines, at the usual height of its box and at the height in the lowest window. */
const withLines = () => allBands().filter(({ ink }) => ink).map((band) => ({
  band,
  ink: band.ink!,
  heights: [band.tall, 'top' in band ? (1 - Number(band.top)) * 192 : band.name.endsWith('head') ? 114 : band.name.endsWith('curtain') ? 224 : band.tall],
}))

test('no line ever crosses the next one, or leaves the reach of its band', () => {
  for (const band of allBands()) {
    assert.ok(streams.crowding(band) < 1, band.name)
    const levels = levelsOf(band)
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

test('brush lines never touch', () => {
  for (const { band, ink, heights } of withLines()) {
    for (const height of heights) {
      for (let seconds = 0; seconds <= 400; seconds += 8) {
        const turn = streams.turnAt(band, seconds)
        for (let u = 0; u <= 1; u += 0.01) {
          const edge = (line: Stroke, side: number) => height * (
            streams.brushAt(band, u, line.v, turn, height) + side * streams.halfAt(band, ink.width, u, line, turn, height)
          )
          const lines = ink.lines.filter((line) => drawn(line, u))
          for (let i = 1; i < lines.length; i++) {
            const gap = edge(lines[i], -1) - edge(lines[i - 1], 1)
            assert.ok(gap >= 2, `${band.name}, ${height}px high: ${gap.toFixed(1)}px after line ${i} at ${u.toFixed(2)}, ${seconds}s`)
          }
        }
      }
    }
  }
})

test('the lines of the sea come together and go apart, as in the curtains', () => {
  for (const wave of [...data.waves, data.frontWave]) {
    const { lines } = wave.ink
    const changes: number[] = []
    for (let seconds = 0; seconds < 400; seconds += 8) {
      const turn = streams.turnAt(wave, seconds)
      // Only the first two: the others can be too short, or behind the next wave.
      const gaps = Array.from({ length: 101 }, (_, i) => i / 100).filter((u) => drawn(lines[1], u))
        .map((u) => streams.brushAt(wave, u, lines[1].v, turn) - streams.brushAt(wave, u, lines[0].v, turn))
      const mean = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length
      changes.push(Math.sqrt(gaps.reduce((sum, gap) => sum + (gap - mean) ** 2, 0) / gaps.length) / mean)
    }
    const change = changes.reduce((sum, one) => sum + one, 0) / changes.length
    assert.ok(change >= 0.12, `${wave.name}: ${(100 * change).toFixed(0)}%`)
  }
  // No two waves have the same lines.
  const looks = [...data.waves, data.frontWave].map(({ tall, ink }) => (
    ink.lines.map(({ v, strength }) => `${Math.round((v - ink.lines[0].v) * tall)}:${strength}`).join(' ')
  ))
  assert.equal(new Set(looks).size, looks.length)
})

test('the island and the boat stand on the lowest point of their waves', async () => {
  const css = await readFile(new URL('../src/backdrop/backdrop.css', import.meta.url), 'utf8')
  for (const [name, wave] of [['cliff-cottage', data.waves[1]], ['tugboat', data.waves[2]]] as const) {
    const places = [...css.matchAll(new RegExp(`\\[data-layer='${name}'\\] \\{[^}]*?top: calc\\((\\d+)cqh`, 'g'))].map(([, at]) => Number(at))
    assert.ok(places.length > 0, name)
    const lowest = 100 * (wave.top + 2 * wave.fills[0].at * (1 - wave.top))
    for (const at of places) assert.ok(at >= lowest - 0.1 && at <= lowest + 1.1, `${name}: ${at} and ${lowest.toFixed(1)}`)
  }
})

test('each edge between two colours of a curtain has a brush line on it', () => {
  for (const { id, curtain } of data.scenes) {
    for (const { at } of curtain?.fills ?? []) {
      const line = curtain!.ink!.lines.find(({ v }) => Math.abs(v - at) * curtain!.tall < 0.5)
      assert.ok(line && line.strength >= 0.4, `${id}, edge at ${at}`)
    }
  }
})

/** The points of an SVG path that has only M, l, V and z. */
function pointsOf(path: string, band: Band) {
  const points: [number, number][] = []
  let [x, y] = [0, 0]
  for (const [, command, rest] of path.matchAll(/([MlV])([^MlVz]*)/g)) {
    const numbers = (rest.match(/-?[\d.]+/g) ?? []).map(Number)
    if (command === 'V') points.push([x, y = numbers[0]])
    else for (let i = 0; i < numbers.length; i += 2) {
      [x, y] = command === 'M' ? [numbers[i], numbers[i + 1]] : [x + numbers[i], y + numbers[i + 1]]
      points.push([x, y])
    }
  }
  return points.map(([px, py]) => [px / streams.UNITS, py / streams.unitsDown(band)])
}

test('the brush of the page is the formula', () => {
  for (const { band, ink } of withLines()) {
    for (const line of ink.lines) {
      const { v, span } = line
      const [from, to] = [Math.max(span[0], 0), Math.min(span[1], 1)]
      const points = pointsOf(streams.brushPath(band, line, ink.width), band)
      const back = points.findIndex(([u], i) => i > 0 && u === points[i - 1][0])
      assert.deepEqual([points[0][0], points[back][0], points.at(-1)![0]], [from, to, from], band.name)
      points.forEach(([u, y], i) => {
        const edge = streams.brushAt(band, u, v) + (i < back ? -1 : 1) * streams.halfAt(band, ink.width, u, line)
        assert.ok(Math.abs(y - edge) * band.tall <= 0.3, `${band.name}, ${v} at ${u}`)
      })
      for (const [u, y] of pointsOf(streams.linePath(band, v, span), band)) {
        assert.ok(Math.abs(y - streams.brushAt(band, u, v)) * band.tall <= 0.3, `${band.name}, ${v} at ${u}`)
      }
    }
  }
})

test('no line comes near the waterline', () => {
  const nearest = (name: string, edge: 0 | 1) => {
    const { band, ink, heights } = withLines().find((one) => one.band.name === name)!
    return Math.min(...heights.flatMap((height) => ink.lines.flatMap((line) => (
      Array.from({ length: 41 }, (_, j) => streams.turnAt(band, j * 10)).flatMap((turn) => (
        Array.from({ length: 101 }, (_, i) => i / 100).filter((u) => drawn(line, u)).map((u) => {
          const half = streams.halfAt(band, ink.width, u, line, turn, height)
          return height * (Math.abs(edge - streams.brushAt(band, u, line.v, turn, height)) - half)
        })
      ))
    ))))
  }
  // Nearer ones show as a dark band along it in a low window.
  assert.ok(nearest('wave-front', 1) >= 3, `front wave: ${nearest('wave-front', 1).toFixed(1)}px`)
  assert.ok(nearest('about-head', 0) >= 3, `head of About: ${nearest('about-head', 0).toFixed(1)}px`)
})

test('every curtain ends in the colour of the section it opens', () => {
  for (const { id, curtain, water } of data.scenes) {
    if (curtain) assert.equal(curtain.fills.at(-1)?.low, water[0], id)
  }
})

const channels = (color: string) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16))

/** The WCAG relative luminance of a color, from its channels of 0 to 255. */
const luminance = (color: number[]) => color
  .map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4))
  .reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0)

const mix = (over: number[], ground: number[], strength: number) => (
  ground.map((value, i) => value + (over[i] - value) * strength)
)

test('text keeps its contrast on the brightest water', () => {
  for (const { id, water, muted, rays, body } of data.scenes) {
    let ground = channels(water[0])
    if (rays) {
      // The text starts at a fifth of the rays, where the water has its middle color.
      const left = rays.fade.find(([at]) => at === 0.2)![1]
      const most = Math.max(...Array.from({ length: 181 }, (_, i) => data.rayAt(rays, i - 90)))
      ground = mix(channels(rays.color), channels(water[1]), most * left)
    }
    const grounds = [ground]
    // The last stream of the floor is below all text.
    for (const { color, opacity = 1 } of body!.fills) {
      if (opacity < 1) grounds.push(ground = mix(channels(color), ground, opacity))
    }
    const brightest = Math.max(...grounds.map(luminance))
    for (const text of ['#f4efe6', muted]) {
      const ratio = (luminance(channels(text)) + 0.05) / (brightest + 0.05)
      assert.ok(ratio >= 4.5, `${id}: ${text} has ${ratio.toFixed(2)}`)
    }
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
