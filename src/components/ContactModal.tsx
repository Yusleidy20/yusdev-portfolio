import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check, LoaderCircle, Mail, Send, X } from 'lucide-react'
import { contactEmail } from '../data/contact-config'

type ContactModalProps = {
  open: boolean
  onClose: () => void
}

type SendState = 'idle' | 'sending' | 'sent' | 'error'

export function ContactModal({ open, onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const startedAtRef = useRef(Date.now())
  const submittingRef = useRef(false)
  const [sendState, setSendState] = useState<SendState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      startedAtRef.current = Date.now()
      dialog.showModal()
      dialog.querySelector<HTMLInputElement>('#contact-email')?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = () => {
    if (sendState === 'sending') return
    setSendState('idle')
    setErrorMessage('')
    onClose()
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submittingRef.current) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const website = String(formData.get('website') ?? '')

    if (!email || !message) {
      setSendState('error')
      setErrorMessage('Completa el correo electrónico y el mensaje.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSendState('error')
      setErrorMessage('Escribe un correo electrónico válido.')
      return
    }
    if (message.length > 5000) {
      setSendState('error')
      setErrorMessage('El mensaje no puede superar los 5000 caracteres.')
      return
    }

    submittingRef.current = true
    setSendState('sending')
    setErrorMessage('')

    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message, website, elapsedMs: Date.now() - startedAtRef.current }),
      })
      const result = await response.json().catch(() => null) as { sent?: boolean; error?: string } | null
      if (!response.ok || result?.sent !== true) {
        throw new Error(result?.error || 'No se pudo enviar el mensaje. Inténtalo de nuevo.')
      }
      setSendState('sent')
      form.reset()
    } catch (error) {
      setSendState('error')
      setErrorMessage(error instanceof Error ? error.message : 'No se pudo enviar el mensaje. Inténtalo de nuevo.')
    } finally {
      submittingRef.current = false
    }
  }

  return <dialog ref={dialogRef} className="contact-dialog" aria-labelledby="contact-dialog-title" onCancel={event => { event.preventDefault(); handleClose() }} onClick={event => { if (event.target === dialogRef.current) handleClose() }}>
    <div className="contact-dialog-card">
      <button className="contact-dialog-close" type="button" aria-label="Cerrar formulario de contacto" onClick={handleClose} disabled={sendState === 'sending'}><X size={18} /></button>
      <div className="contact-dialog-icon"><Mail size={20} /></div>
      <p className="contact-dialog-eyebrow">CONTACTO DIRECTO</p>
      <h2 id="contact-dialog-title">Hablemos de una oportunidad.</h2>
      <p className="contact-dialog-description">¿Tienes una propuesta, oportunidad laboral o consulta? Escríbeme, estaré encantada de leerte.</p>

      {sendState === 'sent' ? <div className="contact-result contact-result-success" role="status"><Check size={18} /><span>Tu mensaje fue enviado. Gracias por escribirme.</span></div> : <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="contact-email">Correo electrónico <span aria-hidden="true">*</span></label>
        <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} placeholder="tu@correo.com" required aria-required="true" aria-invalid={sendState === 'error' && errorMessage.includes('correo') ? 'true' : 'false'} />
        <label htmlFor="contact-message">Mensaje <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" rows={6} maxLength={5000} placeholder="Escribe tu mensaje..." required aria-required="true" />
        <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Deja este campo vacío</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
        {sendState === 'error' && <p className="contact-form-error" role="alert">{errorMessage}</p>}
        <button className="button button-dark contact-submit" type="submit" disabled={sendState === 'sending'}>{sendState === 'sending' ? <><LoaderCircle className="loading-spinner" size={16} /> Enviando…</> : <>Enviar mensaje <Send size={15} /></>}</button>
        <p className="contact-form-note">El mensaje se enviará directamente a {contactEmail}.</p>
      </form>}
    </div>
  </dialog>
}



