import { Link } from 'react-router-dom'
import { posts } from '../data/posts'

export default function Blog({ limit, heading = true, showAllButton = true }) {
  const list = limit ? posts.slice(0, limit) : posts
  return (
    <div id="blog" className="blog10-section-area section-padding8">
      <div className="container">
        {heading && (
          <div className="row">
            <div className="col-lg-6 m-auto">
              <div className="blog10-header text-center margin-b60">
                <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">Recursos</span>
                <h1 className="font-44 lineh-54 weight-600 colorhp3 font-lora margin-b24s">Novedades y Recursos</h1>
              </div>
            </div>
          </div>
        )}
        <div className="ap-grid">
          {list.map((p) => (
            <Link key={p.slug} to={`/recursos/${p.slug}`} className="ap-card-link ap-post-card aos-init" data-aos="zoom-out" data-aos-duration="800">
              <img src={p.image} alt={p.title} />
              <div className="ap-post-body">
                <span className="ap-post-meta">{p.category} · {p.date}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="font-16 font-ks weight-700 colorhp3">Ver más <i className="fa-solid fa-arrow-right" style={{ fontSize: 13, marginLeft: 4 }}></i></span>
              </div>
            </Link>
          ))}
        </div>
        {limit && showAllButton && (
          <div className="text-center" style={{ marginTop: 48 }}>
            <Link to="/recursos" className="ap-btn">Ver todos los recursos</Link>
          </div>
        )}
      </div>
    </div>
  )
}
