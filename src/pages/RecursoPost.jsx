import { useParams, Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Cta from '../components/Cta.jsx'
import NotFound from './NotFound.jsx'
import { posts, getPost } from '../data/posts'
import { whatsappLink } from '../config'

export default function RecursoPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <PageHero
        title={post.title}
        subtitle={`${post.category} · ${post.date}`}
        crumbs={[{ label: 'Recursos', to: '/recursos' }, { label: post.category }]}
      />

      <div className="ap-section">
        <div className="container">
          <article className="ap-article">
            <img className="cover" src={post.image} alt={post.title} />
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div style={{ background: '#f8faf4', borderRadius: 14, padding: '28px 32px', marginTop: 16, textAlign: 'center' }}>
              <h3 className="font-lora font-24 weight-600 colorhp3 margin-b">¿Quieres aplicar esto en tu empresa?</h3>
              <p className="font-ks font-16 weight-500 color-p10 lineh-26 margin-b24">Conversemos sobre cómo podemos ayudarte a lograrlo.</p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link className="ap-btn" to="/contacto">Solicitar asesoría</Link>
                <a className="ap-btn ap-btn-wa" href={whatsappLink(`Hola AP Consulting Group, leí "${post.title}" y me gustaría más información.`)} target="_blank" rel="noopener noreferrer">
                  <i className="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              </div>
            </div>

            <div style={{ marginTop: 40 }}>
              <Link to="/recursos" className="font-ks font-16 weight-700 colorhp3" style={{ textDecoration: 'none' }}>
                <i className="fa-solid fa-arrow-left" style={{ marginRight: 8 }}></i> Volver a Recursos
              </Link>
            </div>
          </article>
        </div>
      </div>

      <div className="ap-section" style={{ background: '#f8faf4', paddingTop: 0 }}>
        <div className="container">
          <h2 className="font-lora font-32 weight-600 colorhp3 margin-b60 text-center">Sigue leyendo</h2>
          <div className="ap-grid">
            {related.map((p) => (
              <Link key={p.slug} to={`/recursos/${p.slug}`} className="ap-card-link ap-post-card">
                <img src={p.image} alt={p.title} />
                <div className="ap-post-body">
                  <span className="ap-post-meta">{p.category} · {p.date}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Cta />
    </>
  )
}
