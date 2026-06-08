import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { NAV } from '../data/nav'
import { company, whatsappLink } from '../config'

const SOCIALS = [
  { icon: 'fa-facebook-f', href: company.socials.facebook, label: 'Facebook' },
  { icon: 'fa-instagram', href: company.socials.instagram, label: 'Instagram' },
  { icon: 'fa-linkedin-in', href: company.socials.linkedin, label: 'LinkedIn' },
  { icon: 'fa-youtube', href: company.socials.youtube, label: 'YouTube' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const citaLink = whatsappLink('Hola AP Consulting Group, me gustaría agendar una cita.')

  return (
    <header className={`ap-header${scrolled ? ' is-scrolled' : ''}`}>
      {/* ---------- Barra superior: contacto + redes ---------- */}
      <div className="ap-topbar">
        <div className="ap-topbar-inner">
          <div className="ap-topbar-left">
            <a href={`mailto:${company.email}`}><i className="fa-regular fa-envelope"></i> {company.email}</a>
            <a href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer">
              <i className="fa-solid fa-phone"></i> {company.phoneDisplay}
            </a>
            <span className="ap-topbar-hours"><i className="fa-regular fa-clock"></i> Lun–Vie · 9:00–18:00</span>
          </div>
          <div className="ap-topbar-social">
            <span>Síguenos</span>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <i className={`fa-brands ${s.icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Barra principal: logo + navegación + CTA ---------- */}
      <div className="ap-mainbar">
        <div className="ap-mainbar-inner">
          <Link to="/" className="ap-mark" aria-label="AP Consulting Group">A<span className="p">P</span></Link>

          <nav className="ap-nav ap-only-desktop">
            {NAV.map((item) => (
              <NavLink key={item.to} end={item.to === '/'} to={item.to}>{item.label}</NavLink>
            ))}
          </nav>

          <div className="ap-header-cta ap-only-desktop">
            <a className="ap-call" href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer">
              <span className="ap-call-icon"><i className="fa-brands fa-whatsapp"></i></span>
              <span className="ap-call-text">
                <small>Escríbenos</small>
                <strong>{company.phoneDisplay}</strong>
              </span>
            </a>
            <a className="ap-cta-btn" href={citaLink} target="_blank" rel="noopener noreferrer">
              Agenda una cita <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
