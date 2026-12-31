import { useEffect } from 'react'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import BackToTop from './components/BackToTop.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ResourcesPage from './pages/ResourcesPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import SolutionsPage from './pages/SolutionsPage.jsx'
import { useMotionEngine } from './utils/motion.js'
import './App.css'
import './motion.css'

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const page = pathname === '/'
    ? 'home'
    : pathname === '/about'
      ? 'about'
      : pathname === '/services'
        ? 'services'
        : pathname === '/solutions'
          ? 'solutions'
          : pathname === '/resources'
            ? 'resources'
            : 'unavailable'

  useMotionEngine(page)

  useEffect(() => {
    const titles = {
      home: 'Vecteron IT | World-Class IT Solutions for the Enterprise',
      about: 'About Vecteron | Engineering Possibilities',
      services: 'Our Services | Vecteron IT',
      solutions: 'Solutions | Vecteron IT',
      resources: 'Resources | Vecteron IT',
      unavailable: 'Page Coming Soon | Vecteron IT',
    }
    const descriptions = {
      home: 'Accelerate your business with bespoke software engineering, cloud strategy, cybersecurity, and end-to-end digital transformation.',
      about: 'Meet Vecteron: our vision, leadership, engineering process, and the people building the digital enterprise frontier.',
      services: 'Explore Vecteron IT services: cloud architecture, cybersecurity, data and AI, DevOps, managed operations, and digital product development.',
      solutions: 'Explore Vecteron IT solutions shaped around your industry and business outcomes.',
      resources: 'Browse Vecteron IT guides, case studies, insights, downloads, and practical technology resources.',
      unavailable: 'This Vecteron page is coming soon. Explore our company and technology services.',
    }
    document.title = titles[page]
    document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[page])
    if (window.location.hash) {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView()
    }
  }, [page])

  return <>
    <div className="scroll-progress-bar" aria-hidden="true" />
    <SiteHeader activePage={page} />
    <main id="main-content">
      {page === 'home' ? <HomePage /> : page === 'services' ? <ServicesPage /> : page === 'solutions' ? <SolutionsPage /> : page === 'resources' ? <ResourcesPage /> : page === 'about' ? <AboutPage /> : <section className="route-placeholder container"><span className="eyebrow">MORE TO COME</span><h1>This page is on its way.</h1><p>In the meantime, discover our team and explore what we can build together.</p><div className="services-actions"><a className="button" href="/about">About Vecteron</a><a className="button" href="/services">Explore Services</a></div></section>}
    </main>
    <SiteFooter />
    <BackToTop />
  </>
}
