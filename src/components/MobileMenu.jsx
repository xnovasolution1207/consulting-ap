import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { NAV } from '../data/nav'
import { company, whatsappLink } from '../config'

const SOCIALS = [
  { icon: 'fa-facebook-f', href: company.socials.facebook, label: 'Facebook' },
  { icon: 'fa-instagram', href: company.socials.instagram, label: 'Instagram' },
  { icon: 'fa-linkedin-in', href: company.socials.linkedin, label: 'LinkedIn' },
  { icon: 'fa-youtube', href: company.socials.youtube, label: 'YouTube' },
]

// Botón de menú + panel lateral, renderizado a nivel de App (fixed, como el botón
// flotante de WhatsApp) para que no dependa del header.
export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div className="ap-mobilemenu">
      <button className="ap-burger" aria-label="Abrir menú" onClick={() => setOpen(true)}>
        <i className="fa-solid fa-bars"></i>
      </button>

      <div className={`ap-mobile-overlay${open ? ' is-open' : ''}`} onClick={close}></div>

      <aside className={`ap-mobile-sidebar${open ? ' is-open' : ''}`}>
        <div className="d-flex" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="ap-mark is-light">A<span className="p">P</span></span>
          <button className="ap-mobile-close" aria-label="Cerrar menú" onClick={close}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <ul className="ap-mobile-nav-list">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink end={item.to === '/'} to={item.to} onClick={close}>{item.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="ap-mobile-contact">
          <a href={`mailto:${company.email}`}><i className="fa-regular fa-envelope"></i> {company.email}</a>
          <a href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-phone"></i> {company.phoneDisplay}</a>
          <div className="ap-mobile-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <i className={`fa-brands ${s.icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        <a className="ap-mobile-cta" href={whatsappLink('Hola AP Consulting Group, me gustaría agendar una cita.')} target="_blank" rel="noopener noreferrer" onClick={close}>
          <i className="fa-brands fa-whatsapp"></i> Agenda una cita
        </a>
      </aside>
    </div>
  )
}
