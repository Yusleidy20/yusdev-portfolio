import { contactEmail } from '../../src/data/contact-config'

const sendLimits = new Map<string, { count: number; expiresAt: number }>()
const windowMs = 10 * 60 * 1000
const maxRequests = 5
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/


function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] || character)
}

function contactEmailHtml(email: string, message: string) {
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message)
  return `<!doctype html>
<html lang="es">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;padding:32px 12px;background:#f7f5f6;font-family:Poppins,Arial,sans-serif;color:#242126;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #eee8ec;border-radius:14px;overflow:hidden;">
      <div style="height:5px;background:#ff7eb9;"></div>
      <div style="padding:32px 36px 28px;">
        <div style="display:inline-block;padding:8px 11px;border-radius:9px;background:#fff0f7;color:#c84f88;font-size:13px;font-weight:700;letter-spacing:1px;">YG</div>
        <p style="margin:24px 0 8px;color:#c84f88;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Nuevo mensaje &middot; Portafolio</p>
        <h1 style="margin:0;font-size:25px;line-height:1.3;font-weight:600;">Tienes un nuevo mensaje</h1>
        <p style="margin:12px 0 26px;color:#77717a;font-size:14px;line-height:1.7;">Alguien se puso en contacto contigo desde tu portafolio.</p>
        <div style="padding:16px 18px;background:#fbf9fa;border:1px solid #f0eaee;border-radius:10px;">
          <div style="margin-bottom:7px;color:#928994;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Correo de respuesta</div>
          <a href="mailto:${safeEmail}" style="color:#29242a;font-size:14px;font-weight:600;text-decoration:none;">${safeEmail}</a>
        </div>
        <div style="margin-top:22px;padding:20px;background:#fffafd;border-left:3px solid #ff7eb9;border-radius:0 9px 9px 0;">
          <div style="margin-bottom:10px;color:#928994;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Mensaje</div>
          <div style="color:#38323a;font-size:14px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;">${safeMessage}</div>
        </div>
        <a href="mailto:${safeEmail}" style="display:inline-block;margin-top:24px;padding:12px 18px;background:#242126;border-radius:7px;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;">Responder mensaje</a>
      </div>
      <div style="padding:16px 36px;background:#fbf9fa;border-top:1px solid #eee8ec;color:#918993;font-size:11px;line-height:1.6;">Enviado desde el formulario de contacto de tu portafolio.</div>
    </div>
  </body>
</html>`
}

function json(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

export default async function contact(request: Request) {
  if (request.method !== 'POST') return json({ error: 'Método no permitido.' }, 405)
  if (!request.headers.get('content-type')?.includes('application/json')) return json({ error: 'Solicitud no válida.' }, 415)

  let payload: { email?: unknown; message?: unknown; website?: unknown; elapsedMs?: unknown }
  try {
    payload = await request.json()
  } catch {
    return json({ error: 'No se pudo leer el formulario.' }, 400)
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const website = typeof payload.website === 'string' ? payload.website : ''
  const elapsedMs = typeof payload.elapsedMs === 'number' ? payload.elapsedMs : 0

  if (website || elapsedMs < 1800) return json({ error: 'No se pudo procesar el mensaje. Revisa el formulario e inténtalo de nuevo.' }, 400)
  if (!emailPattern.test(email) || email.length > 254) return json({ error: 'Escribe un correo electrónico válido.' }, 400)
  if (!message || message.length > 5000) return json({ error: 'Escribe un mensaje de hasta 5000 caracteres.' }, 400)

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  if (!apiKey || !from) return json({ error: 'El envío no está configurado todavía. Inténtalo más tarde.' }, 503)

  const ip = request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  for (const [key, value] of sendLimits) if (value.expiresAt <= now) sendLimits.delete(key)
  const current = sendLimits.get(ip)
  if (current && current.count >= maxRequests && current.expiresAt > now) return json({ error: 'Se alcanzó el límite temporal de envíos. Inténtalo más tarde.' }, 429)
  sendLimits.set(ip, current && current.expiresAt > now ? { ...current, count: current.count + 1 } : { count: 1, expiresAt: now + windowMs })

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [contactEmail],
        reply_to: email,
        subject: 'Nuevo mensaje desde tu portafolio',
        html: contactEmailHtml(email, message),
        text: `Correo de respuesta: ${email}\n\n${message}`,
      }),
    })
    const result = await response.json().catch(() => null) as { id?: string; message?: string } | null
    if (!response.ok || !result?.id) {
      console.error('Contact email provider rejected request', response.status, result?.message || 'No message id returned')
      return json({ error: 'No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.' }, 502)
    }
    return json({ sent: true }, 200)
  } catch (error) {
    console.error('Contact email provider unavailable', error instanceof Error ? error.message : 'Unknown error')
    return json({ error: 'El servicio de correo no está disponible. Inténtalo de nuevo más tarde.' }, 502)
  }
}

