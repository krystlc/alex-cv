import { createServer, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { inlineCss } from './vite/inline-css.ts'

// Typed by hand: importing the module's type would check browser code as Node.
interface Page {
  html: string
  jsonLd: object
  files: Record<string, string>
}

/** Ships the CV as finished HTML, structured data and text files. */
function prerender(): Plugin {
  let page: Page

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
        page = (await server.ssrLoadModule('/src/prerender.ts')) as Page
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
            attrs: { rel: 'alternate', type: 'text/markdown', href: './llms.txt', title: 'Summary for AI agents' },
            injectTo: 'head',
          },
          {
            tag: 'link',
            attrs: { rel: 'alternate', type: 'text/markdown', href: './resume.md', title: 'Resume as Markdown' },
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
      for (const [fileName, source] of Object.entries(page.files)) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}

/** Gives the dev server the text files that the build writes, always up to date. */
function serveTextFiles(): Plugin {
  return {
    name: 'serve-text-files',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const name = request.url?.split('?')[0].slice(1) ?? ''
        if (!/^[a-z]+\.(txt|md)$/.test(name)) return next()
        try {
          const { files } = (await server.ssrLoadModule('/src/prerender.ts')) as Page
          if (!Object.hasOwn(files, name)) return next()
          response.setHeader('Content-Type', `text/${name.endsWith('.md') ? 'markdown' : 'plain'}; charset=utf-8`)
          response.end(files[name])
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

/** The heading and body fonts. The small technical labels can wait for the stylesheet. */
const PRELOADED = /(fraunces|plus-jakarta-sans)-latin-wght-normal-[^/]+\.woff2$/

function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (_, { bundle = {} }) =>
        Object.keys(bundle).filter((file) => PRELOADED.test(file)).map((file) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `./${file}`, crossorigin: true },
          injectTo: 'head',
        })),
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Relative, so the build works at a domain root and under /alex-cv/ alike.
  base: './',
  // One page, no client-side routes: unknown paths are honest 404s.
  appType: 'mpa',
  plugins: [react(), tailwindcss(), prerender(), serveTextFiles(), preloadFonts(), inlineCss()],
  // The R3F scene is about 660 kB, and is only fetched after the first paint.
  build: { chunkSizeWarningLimit: 700 },
})
