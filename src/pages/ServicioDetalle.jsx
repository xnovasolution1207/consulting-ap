import { useParams, Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Cta from '../components/Cta.jsx'
import NotFound from './NotFound.jsx'
import { services, getService } from '../data/services'
import { whatsappLink } from '../config'

export default function ServicioDetalle() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFound />

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.short}
        crumbs={[{ label: 'Servicios', to: '/servicios' }, { label: service.title }]}
      />

      <div className="ap-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div style={{ width: 88, height: 88, borderRadius: '50%', background: '#eaf6d8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                <img src={service.icon} alt="" style={{ width: 44 }} />
              </div>
              <h2 className="font-lora font-32 weight-600 colorhp3 margin-b">{service.title}</h2>
              <p className="ap-lead">{service.intro}</p>

              <h3 className="font-lora font-24 weight-600 colorhp3" style={{ marginTop: 32 }}>¿Qué incluye?</h3>
              <ul className="ap-detail-list">
                {service.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div style={{ background: '#f8faf4', borderRadius: 14, padding: '24px 28px', marginTop: 16 }}>
                <h4 className="font-lora font-20 weight-600 colorhp3 margin-b">¿Para quién es?</h4>
                <p className="font-ks font-16 weight-500 color-p10 lineh-26" style={{ margin: 0 }}>{service.forWho}</p>
              </div>

              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 32 }}>
                <Link className="ap-btn" to={`/contacto?servicio=${encodeURIComponent(service.title)}`}>
                  Solicitar información
                </Link>
                <a className="ap-btn ap-btn-wa" href={whatsappLink(`Hola AP Consulting Group, me interesa el servicio de ${service.title}.`)} target="_blank" rel="noopener noreferrer">
                  <i className="fa-brands fa-whatsapp"></i> Consultar por WhatsApp
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div style={{ border: '1px solid #eaecf0', borderRadius: 14, padding: 28, position: 'sticky', top: 110 }}>
                <h4 className="font-lora font-20 weight-600 colorhp3 margin-b24">Otros servicios</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {services
                    .filter((s) => s.slug !== service.slug)
                    .map((s) => (
                      <li key={s.slug} style={{ padding: '10px 0', borderBottom: '1px solid #f2f4f7' }}>
                        <Link to={`/servicios/${s.slug}`} className="font-ks font-16 weight-600 colorhp3" style={{ textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          {s.title} <i className="fa-solid fa-angle-right" style={{ color: '#84c225' }}></i>
                        </Link>
                      </li>
                    ))}
                </ul>
                <Link to="/servicios" className="ap-btn ap-btn-outline" style={{ marginTop: 24, width: '100%', justifyContent: 'center' }}>
                  Ver todos los servicios
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Cta />
    </>
  )
}
