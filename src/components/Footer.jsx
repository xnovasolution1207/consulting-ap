import { useState } from 'react'
import { Link } from 'react-router-dom'
import { company, whatsappLink } from '../config'
import { NAV } from '../data/nav'

const SOCIALS = [
  { icon: 'fa-facebook-f', href: company.socials.facebook, label: 'Facebook' },
  { icon: 'fa-instagram', href: company.socials.instagram, label: 'Instagram' },
  { icon: 'fa-linkedin-in', href: company.socials.linkedin, label: 'LinkedIn' },
  { icon: 'fa-youtube', href: company.socials.youtube, label: 'YouTube' },
]

export default function Footer() {
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (!email) return
    window.open(
      whatsappLink(`Hola AP Consulting Group, quiero suscribirme al boletín con este correo: ${email}`),
      '_blank',
      'noopener,noreferrer'
    )
    setEmail('')
  }

  return (
    <div className="footer4-section-area8 footer10">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="contcat5-section5-area section-padding15">
              <div className="row">
                <div className="col-lg-3">
                  <div className="contact5-logo5-text1">
                    <Link to="/" className="ap-mark" aria-label="AP Consulting Group">A<span className="p">P</span></Link>
                    <p className="font-ks font-16 weight-500 lineh-26 color-p10 margin-t margin-b24">
                      Impulsamos el crecimiento de empresas y profesionales a través de capacitaciones, seminarios y consultoría estratégica.
                    </p>
                    <div className="icon-social-links list10">
                      <ul>
                        {SOCIALS.map((s, i) => (
                          <li key={s.label}>
                            <a className={i ? 'ml1' : ''} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                              <i className={`fa-brands ${s.icon}`}></i>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6">
                  <div className="about-5-links footer10links about40links">
                    <h1 className="font-20 font-lora weight-600 lineh-20 color39">Enlaces</h1>
                    <ul>
                      {NAV.map((l) => (
                        <li key={l.to}>
                          <Link className="font-ks font-16 lineh-16 weight-500 color-p10 margin-t d-inline-block" to={l.to}>{l.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6">
                  <div className="contact-footer contactfooter10">
                    <h1 className="font-20 color39 lineh-20 font-lora margin-b24 weight-600">Contáctanos</h1>
                    <div className="email4">
                      <img src="/assets/email5.png" alt="" />
                      <a className="font-16 lineh-24 color-p10 weight-500 font-ks ts" href={`mailto:${company.email}`}>{company.email}</a>
                    </div>
                    <span className="location-fooetr">
                      <img src="/assets/location4.svg" alt="" className="heightwidth" />
                      <span className="font-16 font-ks lineh-26 weight-500 color-p10 margin-t ts">
                        {company.addressLines.map((line, i) => (
                          <span key={i}>{line}<br /></span>
                        ))}
                      </span>
                    </span>
                    <div className="email4 margin-t">
                      <img src="/assets/phone7.svg" alt="" />
                      <a className="font-16 lineh-24 color-p10 weight-500 font-ks ts" href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer">{company.phoneDisplay}</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="contactcta5-form">
                    <div className="contact6-ctafrom8">
                      <h1 className="font-20 font-lora weight-600 lineh-20 color39">Suscríbete a nuestro boletín</h1>
                      <p className="font-ks font-16 weight-500 lineh-26 color-p10 margin-t margin-b24">
                        Recibe recursos, novedades y fechas de seminarios directo en tu correo.
                      </p>
                      <form className="form7" onSubmit={subscribe}>
                        <input placeholder="Ingresa tu correo" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <div className="contact5-btn15">
                          <button type="submit" className="font-16 font-ks lineh-16 weight-700 color contact-consult">
                            Suscribirme <img src="/assets/arrowben.svg" alt="" />
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
              <img src="/assets/elementor69.png" alt="" className="elementors18" />
            </div>
            <div className="border7"></div>
            <div className="copyright6 text-center">
              <p className="font-ks lineh-26 weight-500 font-16 color-p10">
                © 2026 {company.name}. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
