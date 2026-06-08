import { Link } from 'react-router-dom'
import { whatsappLink } from '../config'

export default function Welcome() {
  return (
    <div id="inicio" className="welcome10-section-area">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="header10-textarea aos-init aos-animate" data-aos="zoom-out" data-aos-duration="1000">
              <span className="font-ks lineh-16 weight-500 color aboutspan font-16 d-inline-block margin-b24">Consultoría y Capacitación Empresarial</span>
              <h1 className="font-lora font-48 lineh-54 weight-600 color margin-b24 aos-init aos-animate" data-aos="fade-right" data-aos-duration="1000">Impulsamos el Crecimiento de tu Empresa</h1>
              <p className="font-ks font-16 weight-500 color opacity2 lineh-26">
                Con años de experiencia y un profundo conocimiento en <br /> capacitación, seminarios y consultoría empresarial.
              </p>
              <div className="div aos-init aos-animate" data-aos="fade-up" data-aos-duration="1200" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                <Link className="font-16 font-ks weight-700 color lineh-16 homepagebtn10 d-inline-block margin-t32 ts" to="/servicios">
                  Conoce nuestros servicios <span><img src="/assets/arrowben.svg" alt="" className="ts" /></span>
                </Link>
                <a className="ap-btn ap-btn-wa" style={{ marginTop: 32 }} href={whatsappLink('Hola AP Consulting Group, me gustaría más información.')} target="_blank" rel="noopener noreferrer">
                  <i className="fa-brands fa-whatsapp"></i> Escríbenos
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-1"></div>
          <div className="col-lg-5">
            <div className="welcome-bgarea aos-init aos-animate" data-aos="zoom-in" data-aos-duration="1000">
              <div className="welcome-ellips aos-init aos-animate" data-aos="zoom-out" data-aos-duration="1200">
                <img src="/assets/homepagewelbg.png" alt="" className="homewelbg keyframe3" />
                <div className="elips-icon"><img src="/assets/export4.svg" alt="" /></div>
              </div>
              <div className="welcomeellips-icon"><div className="ellipsarea1"><div className="exportellips"><img src="/assets/export5.svg" alt="" /></div><img src="/assets/elementor61.png" alt="" className="elementor60 keyframe3" /></div></div>
              <div className="welcomeellips-icon1"><div className="ellipsarea2"><div className="exportellips"><img src="/assets/export6.svg" alt="" /></div><img src="/assets/elementor61.png" alt="" className="elementor60 keyframe3" /></div></div>
              <div className="welcomeellips-icon2"><div className="ellipsarea3"><div className="exportellips"><img src="/assets/export7.svg" alt="" /></div><img src="/assets/elementor61.png" alt="" className="elementor60 keyframe3" /></div></div>
              <div className="welcomeellips-icon3"><div className="ellipsarea4"><div className="exportellips"><img src="/assets/export8.svg" alt="" /></div><img src="/assets/elementor61.png" alt="" className="elementor60 keyframe3" /></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
