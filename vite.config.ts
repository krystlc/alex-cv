import { createServer, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Ships the CV as finished HTML, structured data and llms.txt. */
function prerender(): Plugin {
  // Typed by hand: importing the module's type would check browser code as Node.
  let page: { html: string; jsonLd: object; markdown: string }

  return {
    name: 'prerender-cv',
    apply: 'build',
    async buildStart() {
      const server = await createServer({
        configFile: false,
        appType: 'custom',
        // Its own cache: sharing the default one breaks a dev server that is running.
        cacheDir: 'node_modules/.vite-prerender',
        logLevel: 'error',
        optimizeDeps: { noDiscovery: true },
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, ws: false },
      })
      try {
        page = (await server.ssrLoadModule('/src/prerender.ts')) as typeof page
      } finally {
        await server.close()
      }
    },
    transformIndexHtml: {
      order: 'post',
      handler: (html) => ({
        html: html.replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`),
        tags: [
          {
            tag: 'link',
            attrs: { rel: 'alternate', type: 'text/markdown', href: './llms.txt', title: 'CV as Markdown' },
            injectTo: 'head',
          },
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(page.jsonLd).replaceAll('<', '\\u003c'),
            injectTo: 'head',
          },
        ],
      }),
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: page.markdown })
    },
  }
}

/** Puts the stylesheet in the page: it is small, and a separate request delays the first paint. */
function inlineCss(): Plugin {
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
        // Any asset paths were relative to assets/; now they are relative to the page.
        const css = String(asset.source).replace(/url\((["']?)\.\//g, 'url($1./assets/')
        html = html.replace(link, () => `<style>${css}</style>`)
        delete bundle[file]
      }
      page.source = html
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Relative, so the build works at a domain root and under /alex-cv/ alike.
  base: './',
  // One page, no client-side routes: unknown paths are honest 404s.
  appType: 'mpa',
  plugins: [react(), tailwindcss(), prerender(), inlineCss()],
})
