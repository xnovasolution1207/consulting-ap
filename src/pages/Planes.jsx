import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Pricing from '../components/Pricing.jsx'
import Cta from '../components/Cta.jsx'

const FAQS = [
  { q: '¿Los planes incluyen IVA?', a: 'Los precios mostrados son de referencia y no incluyen impuestos. Te enviamos una cotización formal con el desglose completo.' },
  { q: '¿Puedo cambiar de plan más adelante?', a: 'Sí. Puedes subir o bajar de plan en cualquier momento según las necesidades de tu organización.' },
  { q: '¿Las capacitaciones son presenciales o virtuales?', a: 'Ofrecemos ambas modalidades, además de formato híbrido, según lo que mejor se adapte a tu equipo.' },
  { q: '¿Hay descuento por pago anual?', a: 'Sí. El plan anual equivale a pagar 10 meses: obtienes 2 meses sin costo frente al pago mensual.' },
]

export default function Planes() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHero
        title="Planes"
        subtitle="Elige el plan que mejor se adapta a tu organización. Sin permanencia forzosa."
        crumbs={[{ label: 'Planes' }]}
      />
      <Pricing heading={false} />

      <div className="ap-section" style={{ background: '#f8faf4' }}>
        <div className="container">
          <div className="text-center margin-b60">
            <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Preguntas frecuentes</span>
            <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora">Resolvemos tus dudas</h1>
          </div>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            {FAQS.map((f, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #eaecf0', borderRadius: 12, marginBottom: 16, overflow: 'hidden' }}>
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  style={{ width: '100%', textAlign: 'left', padding: '20px 24px', background: 'none', border: 0, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Lora, serif', fontSize: 18, fontWeight: 600, color: '#101828' }}
                >
                  {f.q}
                  <i className={`fa-solid ${open === i ? 'fa-minus' : 'fa-plus'}`} style={{ color: '#84c225' }}></i>
                </button>
                {open === i && (
                  <p className="font-ks font-16 weight-500 color-p10 lineh-26" style={{ padding: '0 24px 22px', margin: 0 }}>{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Cta />
    </>
  )
}
