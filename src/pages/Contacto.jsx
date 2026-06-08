import PageHero from '../components/PageHero.jsx'
import Contact from '../components/Contact.jsx'
import { company, whatsappLink } from '../config'

export default function Contacto() {
  const cards = [
    { icon: 'fa-brands fa-whatsapp', title: 'WhatsApp', value: company.phoneDisplay, href: whatsappLink('Hola AP Consulting Group, me gustaría más información.'), color: '#25d366' },
    { icon: 'fa-regular fa-envelope', title: 'Correo', value: company.email, href: `mailto:${company.email}`, color: '#84c225' },
    { icon: 'fa-solid fa-location-dot', title: 'Ubicación', value: company.addressLines.join(', '), href: null, color: '#16324a' },
  ]
  return (
    <>
      <PageHero
        title="Contacto"
        subtitle="Cuéntanos sobre tu empresa y te respondemos en menos de 30 minutos en horario laboral."
        crumbs={[{ label: 'Contacto' }]}
      />

      <div className="ap-section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="row">
            {cards.map((c) => (
              <div className="col-lg-4 col-md-6" key={c.title}>
                <div style={{ border: '1px solid #eaecf0', borderRadius: 14, padding: 28, textAlign: 'center', marginBottom: 24 }}>
                  <div style={{ fontSize: 32, color: c.color, marginBottom: 14 }}><i className={c.icon}></i></div>
                  <h4 className="font-lora font-20 weight-600 colorhp3 margin-b">{c.title}</h4>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="font-ks font-16 weight-500 color-p10" style={{ wordBreak: 'break-word' }}>{c.value}</a>
                  ) : (
                    <span className="font-ks font-16 weight-500 color-p10">{c.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Contact heading={false} />
    </>
  )
}
