import Welcome from '../components/Welcome.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Clients from '../components/Clients.jsx'
import Benefits from '../components/Benefits.jsx'
import Pricing from '../components/Pricing.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Blog from '../components/Blog.jsx'
import Cta from '../components/Cta.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <>
      <Welcome />
      <About />
      <Services />
      <Clients />
      <Benefits />
      <Pricing />
      <Testimonials />
      <Blog limit={3} />
      <Cta />
      <Contact />
    </>
  )
}
