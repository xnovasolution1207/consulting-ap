// ============================================================================
// AP Consulting Group — datos de contacto y marca
// TODO: Reemplaza estos valores de ejemplo con la información real del cliente.
// ============================================================================

export const company = {
  name: 'AP Consulting Group',

  // Número de WhatsApp en formato internacional SIN "+", espacios ni guiones.
  // Ej. México: 52 + 10 dígitos -> '5215512345678'
  // TODO: poner el número real de WhatsApp del cliente.
  whatsapp: '5215512345678',

  // Cómo se muestra el teléfono en pantalla.
  phoneDisplay: '+52 55 1234 5678', // TODO

  // TODO: correo real del cliente.
  email: 'contacto@example.com',

  // TODO: dirección real (o quitar si no aplica).
  addressLines: ['Av. de Ejemplo 123, Piso 4', 'Ciudad, País'],

  // TODO: enlaces reales a redes sociales.
  socials: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    youtube: '#',
  },
}

// Construye un enlace de WhatsApp con un mensaje prellenado.
export function whatsappLink(message) {
  const text = encodeURIComponent(message || 'Hola, me gustaría recibir más información.')
  return `https://wa.me/${company.whatsapp}?text=${text}`
}

// Enlace mailto con asunto/cuerpo opcionales.
export function mailtoLink({ subject = '', body = '' } = {}) {
  const params = []
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${company.email}${params.length ? '?' + params.join('&') : ''}`
}
