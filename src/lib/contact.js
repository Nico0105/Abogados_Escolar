// Datos de contacto del estudio, centralizados para todo el sitio.

export const CONTACT_EMAIL = 'dr_escolar@yahoo.com.ar'

// +54 9 11 5669 8880, en el formato sin símbolos que exige wa.me
export const WHATSAPP_NUMBER = '5491156698880'

export const WHATSAPP_MESSAGE =
  'Hola, quisiera solicitar una primera consulta con el Dr. Escolar.'

/** Arma el enlace de WhatsApp con el mensaje pre-cargado. */
export const whatsappLink = (message = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

/** Arma un mailto: al estudio con asunto y cuerpo pre-cargados. */
export const mailtoLink = ({ nombre, email, mensaje }) => {
  const subject = `Consulta desde la web — ${nombre}`
  const body = `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
