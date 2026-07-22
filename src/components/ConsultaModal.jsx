import { useEffect, useState } from 'react'
import { CONTACT_EMAIL, mailtoLink, whatsappLink } from '../lib/contact'

const FORM_INICIAL = { nombre: '', email: '', mensaje: '' }

/**
 * Modal con un formulario simple de consulta (nombre, email, mensaje).
 * El envío va por WhatsApp: es el único canal que llega sin depender de
 * que el visitante tenga un cliente de correo configurado en su equipo.
 * El mail queda como alternativa secundaria, explícitamente aclarada.
 */
export default function ConsultaModal({ open, onClose }) {
  const [form, setForm] = useState(FORM_INICIAL)

  // Cerrar con Escape y bloquear el scroll del fondo mientras está abierto
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Arma el mensaje de WhatsApp con los datos cargados en el formulario
    const mensajeWsp = `Hola, soy ${form.nombre} (${form.email}). ${form.mensaje}`
    window.open(whatsappLink(mensajeWsp), '_blank', 'noopener,noreferrer')
    setForm(FORM_INICIAL)
    onClose()
  }

  const inputClasses =
    'w-full rounded-lg border border-marino/15 bg-crema px-4 py-3 text-sm text-marino placeholder:text-grisTexto/60 outline-none transition focus:border-dorado focus:ring-2 focus:ring-dorado/30'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-marino/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consulta-titulo"
    >
      {/* stopPropagation evita que un click dentro de la tarjeta cierre el modal */}
      <div
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dorado">
              Primera consulta
            </p>
            <h3
              id="consulta-titulo"
              className="mt-1 font-serif text-2xl font-semibold text-marino"
            >
              Contanos tu caso
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-full p-1 text-grisTexto transition hover:bg-crema hover:text-marino"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Nombre y apellido"
            required
            className={inputClasses}
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className={inputClasses}
          />
          <textarea
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Contanos brevemente tu consulta"
            rows="4"
            required
            className={`${inputClasses} resize-none`}
          />
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-marino px-6 py-3 text-sm font-semibold text-white transition hover:bg-marino/90"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .2 0 .8-.3 1.4Z" />
            </svg>
            Enviar consulta por WhatsApp
          </button>
        </form>

        {/* Alternativa secundaria: mail, aclarando que depende del cliente de correo del visitante */}
        <p className="mt-4 text-center text-xs text-grisTexto">
          También podés escribirnos directo a{' '}
          <a
            href={mailtoLink(form)}
            className="font-semibold text-marino underline decoration-dorado/50 underline-offset-2 hover:text-dorado"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  )
}
