import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, realpath, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { build } from 'vite'
import { inlineCss } from '../vite/inline-css.ts'

// The page is served from a folder (/alex-cv/), so a path that climbs out of it is a 404.
test('asset paths in the inlined stylesheet are relative to the page', async () => {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'inline-css-')))
  try {
    await mkdir(join(root, 'public/assets'), { recursive: true })
    await writeFile(join(root, 'public/assets/public.webp'), 'public')
    await writeFile(join(root, 'bundled.webp'), 'bundled')
    await writeFile(join(root, 'index.html'), '<head><link rel="stylesheet" href="/page.css"></head>')
    await writeFile(join(root, 'page.css'), `
      .public { background: url('/assets/public.webp') }
      .bundled { background: url('./bundled.webp') }
      .inline { background: url("data:image/svg+xml,%3Csvg/%3E") }
    `)
    await build({
      root,
      base: './',
      configFile: false,
      logLevel: 'error',
      build: { assetsInlineLimit: 0 },
      plugins: [inlineCss()],
    })

    const html = await readFile(join(root, 'dist/index.html'), 'utf8')
    const paths = [...html.matchAll(/url\(["']?([^"')]+)/g)].map(([, path]) => path)
    assert.equal(paths.length, 3)
    for (const path of paths.filter((path) => !path.startsWith('data:'))) {
      assert.match(path, /^\.\/assets\//)
      assert.ok((await stat(join(root, 'dist', path))).isFile())
    }
  } finally {
    await rm(root, { recursive: true })
  }
})
