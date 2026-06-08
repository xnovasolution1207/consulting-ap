import { Link } from 'react-router-dom'

// Cabecera estándar para las páginas internas (título + miga de pan).
export default function PageHero({ title, subtitle, crumbs = [] }) {
  return (
    <section className="ap-page-hero">
      <div className="container">
        <h1 className="font-lora font-48 weight-600">{title}</h1>
        {subtitle && <p className="ap-page-hero-sub">{subtitle}</p>}
        <nav className="ap-breadcrumb" aria-label="breadcrumb">
          <Link to="/">Inicio</Link>
          {crumbs.map((c, i) => (
            <span key={i}>
              <i className="fa-solid fa-angle-right"></i>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span className="current">{c.label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  )
}
