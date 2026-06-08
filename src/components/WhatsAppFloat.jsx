import { whatsappLink } from '../config'

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink('Hola AP Consulting Group, me gustaría recibir más información sobre sus servicios.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  )
}
