import { Link } from 'react-router-dom'
import { whatsappLink } from '../config'

export default function Cta() {
  return (
    <div className="cta10-section-area section-padding4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="cta10-header">
              <h1 className="font-44 font-lora lineh-52 weight-600 color margin-b">
                Recibe asesoría experta para impulsar tu empresa.
              </h1>
              <p className="font-16 font-ks lineh-26 weight-500 color-21">
                Diseñamos capacitaciones, seminarios y procesos de consultoría a la medida de tus objetivos. Da el siguiente paso hoy.
              </p>
            </div>
          </div>
          <div className="col-lg-1"></div>
          <div className="col-lg-5">
            <div className="cta10-btnarea">
              <a
                className="font-ks font-16 lineh-16 color weight-700 solutions11"
                href={whatsappLink('Hola AP Consulting Group, me gustaría agendar una cita.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agenda una cita <span><img src="/assets/arrowgreen.svg" alt="" /></span>
              </a>
              <Link className="font-ks font-16 lineh-16 color-h10 weight-700 solutions12" to="/contacto">
                Contáctanos <span><img src="/assets/arrowgreen.svg" alt="" /></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
