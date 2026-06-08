import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company, whatsappLink, mailtoLink } from '../config'

const SERVICES = ['Capacitaciones', 'Seminarios', 'Consultoría', 'Talleres', 'Otro']

export default function Contact({ heading = true }) {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ name: '', email: '', service: 'Capacitaciones', phone: '', message: '' })

  // Prefill desde ?plan=... o ?servicio=... (botones de planes / servicios)
  useEffect(() => {
    const plan = params.get('plan')
    const servicio = params.get('servicio')
    setForm((f) => ({
      ...f,
      service: servicio && SERVICES.includes(servicio) ? servicio : f.service,
      message: plan
        ? `Me interesa el ${plan}. ¿Podrían darme más información?`
        : servicio
          ? `Me interesa el servicio de ${servicio}. ¿Podrían darme más información?`
          : f.message,
    }))
  }, [params])

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const buildMessage = () =>
    `Hola AP Consulting Group, quiero más información.\n\n` +
    `*Nombre:* ${form.name || '-'}\n` +
    `*Correo:* ${form.email || '-'}\n` +
    `*Servicio de interés:* ${form.service}\n` +
    `*Teléfono:* ${form.phone || '-'}\n` +
    `*Mensaje:* ${form.message || '-'}`

  const sendWhatsApp = (e) => {
    e.preventDefault()
    window.open(whatsappLink(buildMessage()), '_blank', 'noopener,noreferrer')
  }

  const sendEmail = () => {
    const body =
      `Nombre: ${form.name}\n` +
      `Correo: ${form.email}\n` +
      `Servicio de interés: ${form.service}\n` +
      `Teléfono: ${form.phone}\n\n` +
      `${form.message}`
    window.location.href = mailtoLink({ subject: `Consulta de ${form.name || 'cliente'} — ${form.service}`, body })
  }

  return (
    <div id="contacto" className="contact10-section-area section-padding5">
      <img src="/assets/elementor62.png" alt="" className="elementors70" />
      <div className="container">
        {heading && (
          <div className="row">
            <div className="col-lg-6 m-auto">
              <div className="contact10-header text-center margin-b60">
                <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Contáctanos</span>
                <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora margin-b24s">¡Solicita una Asesoría Gratuita!</h1>
              </div>
            </div>
          </div>
        )}
        <div className="row">
          <div className="col-lg-6 aos-init" data-aos="zoom-out" data-aos-duration="1200">
            <div className="contact10-section">
              <h1 className="Lora font-24 lineh-28 weight-600 colorhp3 margin-b20">Envíanos un Mensaje</h1>
              <p className="font-ks font-16 lineh-26 weight-500 color-p10 margin-b">
                Respondemos en menos de 30 minutos en horario laboral.
              </p>
              <ul className="contact-select">
                {SERVICES.map((s, i) => (
                  <li
                    key={s}
                    className={`font-ks font-16 lineh-16 weight-600 colorhp3 selector${i === 0 ? ' m-0' : ''}${form.service === s ? ' is-active' : ''}`}
                    onClick={() => setForm((f) => ({ ...f, service: s }))}
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <div className="contact-tabarea">
                <form className="row" onSubmit={sendWhatsApp}>
                  <div className="col-lg-6">
                    <div className="contact-tabcontact">
                      <input placeholder="Nombre completo" type="text" value={form.name} onChange={update('name')} required />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-tabcontact">
                      <input placeholder="Correo electrónico" type="email" value={form.email} onChange={update('email')} />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-tabcontact">
                      <input placeholder="Servicio de interés" type="text" value={form.service} onChange={update('service')} />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-tabcontact">
                      <input placeholder="Teléfono / WhatsApp" type="tel" value={form.phone} onChange={update('phone')} />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="contact-tabcontact">
                      <textarea placeholder="Cuéntanos qué necesitas" cols="30" rows="6" value={form.message} onChange={update('message')}></textarea>
                    </div>
                  </div>
                  <div className="consalt-contact aos-init" data-aos="fade-right" data-aos-duration="1200" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <button type="submit" className="font-16 font-ks lineh-16 weight-700 color contact-consult">
                      Enviar por WhatsApp <i className="fa-brands fa-whatsapp" style={{ marginLeft: 8 }}></i>
                    </button>
                    <button type="button" onClick={sendEmail} className="font-16 font-ks lineh-16 weight-700 colorhp3 contact-consult" style={{ background: 'transparent', border: '1px solid #84c225' }}>
                      Enviar por correo <i className="fa-regular fa-envelope" style={{ marginLeft: 8 }}></i>
                    </button>
                  </div>
                </form>
                <p className="font-ks font-14 weight-500 color-p10" style={{ marginTop: 16 }}>
                  O escríbenos directo: <a href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer" style={{ color: '#25d366', fontWeight: 700 }}>WhatsApp</a>
                  {' · '}
                  <a href={`mailto:${company.email}`} style={{ color: '#84c225', fontWeight: 700 }}>{company.email}</a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 aos-init" data-aos="zoom-out" data-aos-duration="1400">
            <div className="contact10-images">
              <img src="/assets/contact10img.png" alt="Asesoría AP Consulting Group" className="contact10img" />
              <img src="/assets/elementor17.png" alt="" className="elementors69 keyframe3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
