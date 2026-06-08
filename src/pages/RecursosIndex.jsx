import PageHero from '../components/PageHero.jsx'
import Blog from '../components/Blog.jsx'
import Cta from '../components/Cta.jsx'

export default function RecursosIndex() {
  return (
    <>
      <PageHero
        title="Recursos"
        subtitle="Artículos, guías y novedades sobre capacitación, liderazgo y crecimiento empresarial."
        crumbs={[{ label: 'Recursos' }]}
      />
      <Blog heading={false} />
      <Cta />
    </>
  )
}
