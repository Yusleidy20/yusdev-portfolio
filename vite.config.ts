import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const localContactFunction: Plugin = {
  name: 'local-contact-function',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((incoming, outgoing, next) => {
      if (incoming.url?.split('?')[0] !== '/.netlify/functions/contact') return next()
      if (incoming.method !== 'POST') {
        outgoing.statusCode = 405
        outgoing.end(JSON.stringify({ error: 'Método no permitido.' }))
        return
      }

      const chunks: Buffer[] = []
      incoming.on('data', chunk => chunks.push(Buffer.from(chunk)))
      incoming.on('end', async () => {
        try {
          const headers = new Headers()
          for (const [name, value] of Object.entries(incoming.headers)) {
            if (value) headers.set(name, Array.isArray(value) ? value.join(', ') : value)
          }
          const request = new Request(`http://${incoming.headers.host || 'localhost'}${incoming.url}`, {
            method: 'POST',
            headers,
            body: Buffer.concat(chunks),
          })
          const module = await server.ssrLoadModule('/netlify/functions/contact.mts')
          const result = await module.default(request) as Response
          outgoing.statusCode = result.status
          result.headers.forEach((value, name) => outgoing.setHeader(name, value))
          outgoing.end(Buffer.from(await result.arrayBuffer()))
        } catch (error) {
          server.config.logger.error('Local contact function failed', { error })
          outgoing.statusCode = 500
          outgoing.setHeader('Content-Type', 'application/json; charset=utf-8')
          outgoing.end(JSON.stringify({ error: 'No se pudo procesar el mensaje.' }))
        }
      })
    })
  },
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  if (!process.env.RESEND_API_KEY && env.RESEND_API_KEY) process.env.RESEND_API_KEY = env.RESEND_API_KEY
  if (!process.env.RESEND_FROM && env.RESEND_FROM) process.env.RESEND_FROM = env.RESEND_FROM
  return { plugins: [react(), localContactFunction] }
})


