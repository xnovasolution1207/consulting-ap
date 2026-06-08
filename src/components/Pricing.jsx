import { useState } from 'react'
import { Link } from 'react-router-dom'
import { plans } from '../data/plans'

export default function Pricing({ heading = true }) {
  const [annual, setAnnual] = useState(true)

  return (
    <div id="planes" className="pricing10-section-area section-padding8">
      <div className="container">
        {heading && (
          <div className="row">
            <div className="col-lg-7 m-auto">
              <div className="pricing8-header text-center margin-b48">
                <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Planes</span>
                <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora margin-b24s">Planes a tu Medida</h1>
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          <div className="ap-plan-toggle">
            <span className={!annual ? 'active' : ''}>Mensual</span>
            <button
              type="button"
              className={annual ? 'is-annual' : ''}
              onClick={() => setAnnual((a) => !a)}
              aria-label="Cambiar entre facturación mensual y anual"
            >
              <span></span>
            </button>
            <span className={annual ? 'active' : ''}>Anual <span className="ap-badge-save">2 meses gratis</span></span>
          </div>
        </div>

        <div className="row">
          {plans.map((p, i) => (
            <div className="col-lg-4 col-md-6 aos-init" data-aos="fade-up" data-aos-duration={1000 + i * 200} key={p.name}>
              <div className="pricing10-boxarea ts" style={p.featured ? { boxShadow: '0 20px 50px rgba(132,194,37,0.25)', border: '2px solid #84c225' } : undefined}>
                <div className="all-center text-center ts">
                  {p.featured && (
                    <span className="ap-badge-save" style={{ marginBottom: 12, display: 'inline-block' }}>Más popular</span>
                  )}
                  <h1 className="font-20 font-lora lineh-20 weight-600 margin-b14 colorhp3 ts">{p.name}</h1>
                  <p className="font-16 lineh-26 weight-500 font-ks color color-p10 ts">{p.description}</p>
                  <div className="pricing-allowarea ts">
                    <img src="/assets/elementor64.png" alt="" className="elementorspricing keyframe3" />
                    <h1 className="font-48 font-lora weight-600 color lineh-52 ts">${annual ? p.annual.toLocaleString('es-MX') : p.monthly.toLocaleString('es-MX')}</h1>
                    <span className="font-16 font-ks lineh-16 weight-500 colorhp3">{annual ? '/año' : '/mes'}</span>
                  </div>
                </div>
                <ul>
                  {p.features.map((f) => (
                    <li key={f} className="font-16 font-ks lineh-26 weight-500 colorhp3 margin-b20 ts">
                      <span><i className="fa-solid fa-check"></i></span>{f}
                    </li>
                  ))}
                </ul>
                <div className="div text-center">
                  <Link className="font-ks font-16 lineh-16 weight-700 color pricingbtn10 ts" to={`/contacto?plan=${encodeURIComponent(p.name)}`}>
                    Solicitar información <img src="/assets/arrowgreen.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
