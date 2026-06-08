import { Link } from 'react-router-dom'
import { services } from '../data/services'

const DURATIONS = [800, 1000, 1200, 1400, 1600, 1800]

export default function Services({ heading = true }) {
  return (
    <div id="servicios" className="service10-section-area section-padding8">
      <img src="/assets/elementor62.png" alt="" className="elementors62" />
      <div className="container">
        {heading && (
          <div className="row">
            <div className="col-lg-6 m-auto">
              <div className="service10-header text-center margin-b60">
                <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Nuestros Servicios</span>
                <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora margin-b24s">Soluciones a la Medida de tu Negocio</h1>
              </div>
            </div>
          </div>
        )}
        <div className="row">
          {services.map((s, i) => (
            <div
              key={s.slug}
              className="col-lg-4 col-md-6 aos-init"
              data-aos="zoom-in"
              data-aos-duration={DURATIONS[i % DURATIONS.length]}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img src="/assets/elementor64.png" alt="" className="keyframe3 ts" />
                  <div className="elips-icon6 ts"><img src={s.icon} alt="" className="ts" /></div>
                </div>
                <Link className="font-lora font-24 weight-600 colorhp3 d-inline-block margin-b ts" to={`/servicios/${s.slug}`}>
                  {s.title}
                </Link>
                <p className="font-ks font-16 weight-500 color-p10 lineh-26 margin-b24 ts">{s.short}</p>
                <Link className="font-16 font-ks weight-700 colorhp3 lineh-16 ts" to={`/servicios/${s.slug}`}>
                  Ver más<span><img src="/assets/arrowben2.svg" alt="" className="ts" /></span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <img src="/assets/elementor63.png" alt="" className="elementors63" />
    </div>
  )
}
