import { useEffect, useRef, useState } from 'react'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import { serviceNavigation } from '../data/services.js'
import { industries, solutionCapabilities } from '../data/solutions.js'
import { featuredGuides, resourceCategories } from '../data/resources.js'
import './SiteHeader.css'

const aboutLinks = [
  ['story', 'Our Story', 'Tracing our evolution from a small start-up to a global leader', '/about#our-story'],
  ['rocket', 'Mission & Vision', 'The core values driving our engineering', '/about#mission-vision'],
  ['people', 'Leadership', 'Meet the architects behind our strategic success', '/about#leadership'],
  ['case', 'Careers', 'Join our team of engineers and dreamers', '/about#careers'],
]

const megaItems = [
  { key: 'about', label: 'About', href: '/about' },
  { key: 'services', label: 'Services', href: '/services' },
  { key: 'solutions', label: 'Solutions', href: '/solutions' },
  { key: 'resources', label: 'Resources', href: '/resources' },
]

export default function SiteHeader({ activePage = 'about' }) {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const header = useRef(null)
  const trigger = useRef(null)
  const mobileButton = useRef(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    function onScroll() {
      const scrolled = window.scrollY > 24
      setIsScrolled(prev => (prev === scrolled ? prev : scrolled))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function dismiss(event) {
      if (!header.current?.contains(event.target)) {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      if (openMenu) {
        setOpenMenu(null)
        trigger.current?.focus()
      } else if (mobileOpen) {
        setMobileOpen(false)
        mobileButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [openMenu, mobileOpen])

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  function clearHoverTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  function close() {
    clearHoverTimer()
    setOpenMenu(null)
    setMobileOpen(false)
  }

  function toggleMenu(name, event) {
    clearHoverTimer()
    trigger.current = event.currentTarget
    setOpenMenu(prev => (prev === name ? null : name))
  }

  function handleMenuEnter(name) {
    if (window.matchMedia('(max-width: 960px)').matches) return
    clearHoverTimer()
    setOpenMenu(name)
  }

  function handleHeaderLeave() {
    if (window.matchMedia('(max-width: 960px)').matches) return
    clearHoverTimer()
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150)
  }

  const isSolid = isScrolled || Boolean(openMenu) || mobileOpen
  const isOverDark = activePage === 'services' && !isSolid

  return <>
    <div
      className={`mega-menu-backdrop ${openMenu ? 'is-visible' : ''}`}
      aria-hidden="true"
      onClick={() => setOpenMenu(null)}
    />
    <header
      className={`site-header ${isSolid ? 'is-solid' : 'is-transparent'} ${isOverDark ? 'is-over-dark' : ''}`}
      ref={header}
      onMouseEnter={clearHoverTimer}
      onMouseLeave={handleHeaderLeave}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
    >
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="header-shell">
        <div className="header-inner">
          <Brand />
          <nav id="site-navigation" className={`navigation ${mobileOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            <a
              className={`nav-pill-link ${activePage === 'home' ? 'is-active-pill' : ''}`}
              aria-current={activePage === 'home' ? 'page' : undefined}
              href="/"
              onClick={close}
            >
              Home
            </a>
            {megaItems.slice(0, 3).map(item => (
              <div
                className={`nav-disclosure ${openMenu === item.key ? 'is-menu-open' : ''} ${activePage === item.key ? 'is-active-group' : ''}`}
                key={item.key}
                onMouseEnter={() => handleMenuEnter(item.key)}
              >
                <a
                  className={activePage === item.key ? 'nav-active' : ''}
                  aria-current={activePage === item.key ? 'page' : undefined}
                  href={item.href}
                  onClick={close}
                >
                  {item.label}
                </a>
                <button
                  type="button"
                  className="nav-dropdown-toggle"
                  aria-label={`${item.label} navigation`}
                  aria-expanded={openMenu === item.key}
                  aria-controls={`${item.key}-navigation`}
                  onClick={event => toggleMenu(item.key, event)}
                >
                  <Icon name="down" size={12} />
                </button>
              </div>
            ))}
            <a className="nav-pill-link" href="/industries" onClick={close}>Industries</a>
            <a className="nav-pill-link" href="/portfolio" onClick={close}>Portfolio</a>
            {megaItems.slice(3).map(item => (
              <div
                className={`nav-disclosure ${openMenu === item.key ? 'is-menu-open' : ''} ${activePage === item.key ? 'is-active-group' : ''}`}
                key={item.key}
                onMouseEnter={() => handleMenuEnter(item.key)}
              >
                <a
                  className={activePage === item.key ? 'nav-active' : ''}
                  aria-current={activePage === item.key ? 'page' : undefined}
                  href={item.href}
                  onClick={close}
                >
                  {item.label}
                </a>
                <button
                  type="button"
                  className="nav-dropdown-toggle"
                  aria-label={`${item.label} navigation`}
                  aria-expanded={openMenu === item.key}
                  aria-controls={`${item.key}-navigation`}
                  onClick={event => toggleMenu(item.key, event)}
                >
                  <Icon name="down" size={12} />
                </button>
              </div>
            ))}
            <a className="nav-pill-link" href="/contact" onClick={close}>Contact</a>
          </nav>
          <div className="header-actions">
            <a className="header-cta" href="/contact" onClick={close}>
              <span>Request a Quote</span>
              <span className="header-cta-badge" aria-hidden="true"><Icon name="arrow" size={11} /></span>
            </a>
            <button
              ref={mobileButton}
              type="button"
              className="mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileOpen}
              aria-controls="site-navigation"
              onClick={() => {
                setMobileOpen(!mobileOpen)
                setOpenMenu(null)
              }}
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* About Mega Menu */}
      <div id="about-navigation" className="mega-menu" hidden={openMenu !== 'about'}>
        <div className="mega-body mega-body-about">
          <div className="mega-intro">
            <h2>Who are we?</h2>
            <p>Leading the way in enterprise-grade IT solutions and digital transformation.</p>
            <a className="text-link" href="/about#our-story" onClick={close}>Explore our story →</a>
          </div>
          <div className="mega-links">
            {aboutLinks.map(([icon, title, description, href]) => (
              <a key={title} href={href} onClick={close}>
                <span className="mega-icon-box"><Icon name={icon} size={18} /></span>
                <span><strong>{title}</strong><small>{description}</small></span>
              </a>
            ))}
          </div>
        </div>
        <div className="mega-footer">
          <div className="mega-footer-links">
            <a href="/about#our-process" onClick={close}>How We Operate</a>
            <a href="/about#faqs" onClick={close}>Common Inquiries</a>
          </div>
          <a className="text-link" href="/contact" onClick={close}>Start a conversation →</a>
        </div>
      </div>

      {/* Services Mega Menu */}
      <div id="services-navigation" className="mega-menu services-mega-menu" hidden={openMenu !== 'services'}>
        <div className="mega-body services-mega-grid">
          {serviceNavigation.map(group => (
            <div className="services-menu-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(link => (
                <a key={link.id} href={`/services#${link.id}`} onClick={close}>
                  <strong>{link.title}</strong>
                  <small>{link.description}</small>
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="mega-footer">
          <div className="mega-footer-links">
            <a href="/services" onClick={close}>All Services Overview</a>
            <a href="/vecteron-service-guide.txt" download onClick={close}>Download Service Guide</a>
          </div>
          <a className="text-link" href="/contact" onClick={close}>Schedule an architecture call →</a>
        </div>
      </div>

      {/* Solutions Mega Menu */}
      <div id="solutions-navigation" className="mega-menu solutions-mega-menu" hidden={openMenu !== 'solutions'}>
        <div className="mega-body solutions-mega-grid">
          <div className="solutions-mega-capabilities">
            <h2 className="mega-section-title">By Capability</h2>
            <div className="mega-links">
              {solutionCapabilities.map(item => (
                <a key={item.id} href={`/solutions#${item.id}`} onClick={close}>
                  <span className="mega-icon-box"><Icon name={item.icon} size={18} /></span>
                  <span><strong>{item.title}</strong><small>{item.description}</small></span>
                </a>
              ))}
            </div>
          </div>
          <div className="mega-sidebar">
            <h2 className="mega-section-title">Industries</h2>
            <ul className="mega-industry-list">
              {industries.map(ind => (
                <li key={ind.id}>
                  <a href={`/solutions#${ind.id}`} onClick={close}>
                    <strong>{ind.name}</strong>
                    <small>{ind.blurb}</small>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mega-footer">
          <div className="mega-footer-links">
            <a href="/solutions" onClick={close}>Explore all solutions</a>
            <a href="/solutions#industries" onClick={close}>Industry practices</a>
          </div>
          <a className="text-link" href="/contact" onClick={close}>Discuss your roadmap →</a>
        </div>
      </div>

      {/* Resources Mega Menu */}
      <div id="resources-navigation" className="mega-menu resources-mega-menu" hidden={openMenu !== 'resources'}>
        <div className="mega-body resources-mega-grid">
          <div>
            <h2 className="mega-section-title">Resource Library</h2>
            <div className="mega-links">
              {resourceCategories.map(cat => (
                <a key={cat.id} href={`/resources#${cat.id}`} onClick={close}>
                  <span className="mega-icon-box"><Icon name={cat.icon} size={18} /></span>
                  <span><strong>{cat.title}</strong><small>{cat.description}</small></span>
                </a>
              ))}
            </div>
          </div>
          <div className="mega-sidebar">
            <h2 className="mega-section-title">Featured Guides</h2>
            <ul className="mega-industry-list">
              {featuredGuides.map(guide => (
                <li key={guide.id}>
                  <a href={`/resources#${guide.id}`} onClick={close}>
                    <strong>{guide.title}</strong>
                    <small>{guide.summary}</small>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mega-footer">
          <div className="mega-footer-links">
            <a href="/resources" onClick={close}>Browse all resources</a>
            <a href="/resources#downloads" onClick={close}>Company Profile &amp; Downloads</a>
          </div>
          <a className="text-link" href="/resources#faqs" onClick={close}>Resource FAQs →</a>
        </div>
      </div>
    </header>
  </>
}
