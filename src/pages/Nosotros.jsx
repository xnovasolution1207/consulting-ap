import PageHero from '../components/PageHero.jsx'
import About from '../components/About.jsx'
import Clients from '../components/Clients.jsx'
import Benefits from '../components/Benefits.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Cta from '../components/Cta.jsx'

const VALUES = [
  { icon: 'fa-bullseye', title: 'Orientación a resultados', text: 'Cada programa se mide por su impacto real en tu organización.' },
  { icon: 'fa-handshake', title: 'Cercanía y compromiso', text: 'Te acompañamos antes, durante y después de cada proyecto.' },
  { icon: 'fa-lightbulb', title: 'Soluciones a la medida', text: 'Nada de plantillas: diseñamos según tus objetivos y tu contexto.' },
  { icon: 'fa-chart-line', title: 'Mejora continua', text: 'Aprendemos contigo y ajustamos para sostener el crecimiento.' },
]

export default function Nosotros() {
  return (
    <>
      <PageHero
        title="Nosotros"
        subtitle="Somos un equipo de consultores y facilitadores apasionados por el desarrollo de empresas y personas."
        crumbs={[{ label: 'Nosotros' }]}
      />
      <About />

      <div className="ap-section" style={{ background: '#f8faf4' }}>
        <div className="container">
          <div className="text-center margin-b60">
            <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Nuestros valores</span>
            <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora">Lo que nos mueve</h1>
          </div>
          <div className="row">
            {VALUES.map((v) => (
              <div className="col-lg-3 col-md-6" key={v.title}>
                <div className="service10-boxarea text-center" style={{ height: '100%' }}>
                  <div style={{ fontSize: 40, color: '#84c225', marginBottom: 18 }}>
                    <i className={`fa-solid ${v.icon}`}></i>
                  </div>
                  <h3 className="font-lora font-20 weight-600 colorhp3 margin-b">{v.title}</h3>
                  <p className="font-ks font-16 weight-500 color-p10 lineh-26">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Clients />
      <Benefits />
      <Testimonials />
      <Cta />
    </>
  )
}
