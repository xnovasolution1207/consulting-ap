import PageHero from '../components/PageHero.jsx'
import Services from '../components/Services.jsx'
import Clients from '../components/Clients.jsx'
import Cta from '../components/Cta.jsx'

export default function ServiciosIndex() {
  return (
    <>
      <PageHero
        title="Servicios"
        subtitle="Capacitaciones, seminarios y consultoría diseñados a la medida de tu organización."
        crumbs={[{ label: 'Servicios' }]}
      />
      <Services heading={false} />
      <Clients />
      <Cta />
    </>
  )
}
