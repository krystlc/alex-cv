import { posix } from 'node:path'
import type { Plugin } from 'vite'

/** Puts the stylesheet in the page: it is small, and a separate request delays the first paint. */
export function inlineCss(): Plugin {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      if (page?.type !== 'asset') return
      let html = String(page.source)
      for (const [file, asset] of Object.entries(bundle)) {
        if (asset.type !== 'asset' || !file.endsWith('.css')) continue
        const link = new RegExp(`<link rel="stylesheet"[^>]*href="\\./${file.replaceAll('.', '\\.')}"[^>]*>`)
        if (!link.test(html)) this.error(`No stylesheet link found for ${file}`)
        // Paths were relative to the stylesheet; now they are relative to the page.
        const css = String(asset.source).replace(
          /url\((["']?)(\.\.?\/[^"')]+)/g,
          (_match, quote: string, path: string) => `url(${quote}./${posix.join(posix.dirname(file), path)}`,
        )
        html = html.replace(link, () => `<style>${css}</style>`)
        delete bundle[file]
      }
      page.source = html
    },
  }
}
