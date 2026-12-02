import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function devApi() {
  return {
    name: 'foto-bumbar-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        const route = { '/api/feed': './api/feed.js', '/api/featured': './api/featured.js' }[url.pathname]
        if (!route) return next()
        let body = ''
        for await (const chunk of req) body += chunk
        req.body = body ? JSON.parse(body) : {}
        res.status = (code) => { res.statusCode = code; return res }
        res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)) }
        try {
          const mod = await server.ssrLoadModule(route)
          await mod.default(req, res)
        } catch (error) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: true, message: error.message }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return {
    plugins: [react(), devApi()],
    server: { host: true, allowedHosts: true },
  }
})
