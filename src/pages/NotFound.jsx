import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

export default function NotFound() {
  return (
    <>
      <PageHero title="404" subtitle="Página no encontrada" crumbs={[{ label: 'Error 404' }]} />
      <div className="ap-404" style={{ paddingTop: 80 }}>
        <div className="container">
          <h2 className="font-lora font-32 weight-600 colorhp3 margin-b">Ups… esta página no existe</h2>
          <p className="font-ks font-16 weight-500 color-p10 margin-b24">
            Es posible que el enlace esté roto o que la página haya sido movida.
          </p>
          <Link to="/" className="ap-btn">Volver al inicio</Link>
        </div>
      </div>
    </>
  )
}
