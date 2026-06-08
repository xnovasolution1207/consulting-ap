import { Link } from 'react-router-dom'
import { company, whatsappLink } from '../config'

export default function About() {
  return (
    <div id="nosotros" className="about10-section-area section-padding5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about10-images aos-init" data-aos="zoom-out" data-aos-duration="1200">
              <img src="/assets/aboutauthor1.png" alt="Equipo de AP Consulting Group" />
              <div className="experiance-area aos-init" data-aos="fade-left" data-aos-duration="1200">
                <h1 className="font-44 font-lora weight-600 color margin-b10"><span className="counter"><span><span>15</span></span></span></h1>
                <p className="font-ks lineh-16 font-16 weight-500 color">Años de Experiencia</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about10-textarea aos-init aos-animate" data-aos="fade-right" data-aos-duration="1000">
              <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Nosotros</span>
              <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora margin-b24 aos-init" data-aos="fade-right" data-aos-duration="1200">Tu Estrategia de Crecimiento Comienza Aquí</h1>
              <p className="font-ks lineh-26 weight-500 color-p10 font-16 margin-b30">
                Creemos en la transparencia en cada etapa. Te acompañamos con un lenguaje claro y soluciones prácticas para que tomes las mejores decisiones para tu empresa y tu equipo.
              </p>
              <div className="row">
                <div className="col-lg-6 aos-init" data-aos="fade-up" data-aos-duration="1000">
                  <div className="about10list">
                    <ul>
                      <li className="font-16 font-ks weight-600 color-p3 lineh-16 d-inline-block margin-b"><span><i className="fa-solid fa-check"></i></span> Capacitación a la medida</li>
                      <li className="font-16 font-ks weight-600 color-p3 lineh-16"><span><i className="fa-solid fa-check"></i></span> Seminarios para equipos</li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-6 aos-init" data-aos="fade-up" data-aos-duration="1200">
                  <div className="about10list">
                    <ul>
                      <li className="font-16 font-ks weight-600 color-p3 lineh-16 d-inline-block margin-b"><span><i className="fa-solid fa-check"></i></span> Consultoría estratégica</li>
                      <li className="font-16 font-ks weight-600 color-p3 lineh-16 d-inline-block"><span><i className="fa-solid fa-check"></i></span> Resultados medibles</li>
                    </ul>
                  </div>
                </div>
                <div className="divarea aos-init" data-aos="fade-up" data-aos-duration="1200">
                  <Link className="font-16 font-ks weight-700 color lineh-16 homepagebtn10 d-inline-block margin-t32 ts" to="/nosotros">
                    Conoce más <span><img src="/assets/arrowben.svg" alt="" className="ts" /></span>
                  </Link>
                  <div>
                    <div className="callicon ts">
                      <div className="textcall-icon ts"><img src="/assets/callicon.svg" alt="" className="ts" /></div>
                      <div className="textcall ts">
                        <p className="font-14 weight-500 color-p10 font-ks margin-b12 ts">Llámanos ahora</p>
                        <a className="font-16 lineh-16 weight-700 colorhp3 ts" href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer">{company.phoneDisplay}</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
