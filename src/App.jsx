import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import AOS from 'aos'

import Header from './components/Header.jsx'
import MobileMenu from './components/MobileMenu.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

import Home from './pages/Home.jsx'
import Nosotros from './pages/Nosotros.jsx'
import ServiciosIndex from './pages/ServiciosIndex.jsx'
import ServicioDetalle from './pages/ServicioDetalle.jsx'
import Planes from './pages/Planes.jsx'
import RecursosIndex from './pages/RecursosIndex.jsx'
import RecursoPost from './pages/RecursoPost.jsx'
import Contacto from './pages/Contacto.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    AOS.init({ duration: 400, easing: 'ease', once: true })
  }, [])

  // Recalcula AOS al cambiar de página (los nuevos elementos aparecen correctamente)
  useEffect(() => {
    AOS.refreshHard()
  }, [location.pathname])

  return (
    <div className="__variable_1a6ee9 __variable_9f46f4 __variable_dcc2b2 __variable_197c49">
      <ScrollToTop />
      <Header />
      <MobileMenu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/servicios" element={<ServiciosIndex />} />
        <Route path="/servicios/:slug" element={<ServicioDetalle />} />
        <Route path="/planes" element={<Planes />} />
        <Route path="/recursos" element={<RecursosIndex />} />
        <Route path="/recursos/:slug" element={<RecursoPost />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
