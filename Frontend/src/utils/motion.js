import { useEffect } from 'react'

const REVEAL_SELECTORS = [
  '.section-heading',
  '.home-section-head',
  '.home-trust-inner > span',
  '.home-cap-card',
  '.home-vertical-card',
  '.home-industry-tile',
  '.home-why-copy',
  '.home-why-media',
  '.home-reason-item',
  '.home-process-track',
  '.home-process-step',
  '.home-stack-pill',
  '.home-story-card',
  '.home-insight-card',
  '.home-cta-banner',
  '.about-section-head',
  '.value-block',
  '.leader-card',
  '.process-step',
  '.benefit-item',
  '.careers-copy',
  '.careers-media',
  '.about-faq-head',
  '.domain-head',
  '.service-card',
  '.practice-card',
  '.security-item',
  '.ai-editorial',
  '.managed-band',
  '.services-cta-inner',
  '.solutions-overview-grid',
  '.solutions-section-head',
  '.solutions-principles > li',
  '.solutions-capability-card',
  '.solutions-industry-card',
  '.solutions-cta-inner',
  '.resources-section-head',
  '.resources-category-card',
  '.resources-guide-item',
  '.resources-status-card',
  '.resources-download-card',
  '.resources-faq-head',
  '.resources-cta-inner',
  '.faq-list details',
  '.route-placeholder',
  '.site-footer',
  '.footer-intro',
  '.footer-col',
].join(', ')

const STAGGER_CONTAINERS = [
  '.home-trust-inner',
  '.home-cap-grid',
  '.home-vertical-cards',
  '.home-industry-strip',
  '.home-reasons-grid',
  '.home-process-track',
  '.home-stack-pills',
  '.home-stories-grid',
  '.home-insights-grid',
  '.values-grid',
  '.leader-grid',
  '.benefits',
  '.service-card-grid',
  '.practice-grid',
  '.solutions-principles',
  '.solutions-capability-grid',
  '.solutions-industry-grid',
  '.resources-category-grid',
  '.resources-guide-grid',
  '.resources-upcoming-grid',
  '.resources-download-grid',
  '.faq-list',
  '.footer-main',
]

export function useMotionEngine(pageKey) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement

    if (prefersReduced) {
      root.classList.remove('motion-ready')
      return
    }

    root.classList.add('motion-ready')

    // 1. Scroll progress hairline + subtle hero parallax
    let rafId = null
    function updateScrollVars() {
      rafId = null
      const scrollTop = window.scrollY || 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll))
      root.style.setProperty('--scroll-progress', progress.toFixed(4))
      root.style.setProperty('--hero-parallax', `${Math.min(scrollTop * 0.14, 90).toFixed(1)}px`)
    }

    function onScroll() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollVars)
      }
    }

    updateScrollVars()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    // 2. Assign stagger indices to sibling items inside grid/list containers
    const settleTimers = []
    STAGGER_CONTAINERS.forEach(selector => {
      document.querySelectorAll(selector).forEach(container => {
        Array.from(container.children).forEach((child, idx) => {
          child.style.setProperty('--stagger-delay', `${Math.min(idx * 60, 360)}ms`)
        })
      })
    })

    function revealElement(el, immediate = false) {
      if (immediate) {
        el.style.setProperty('--stagger-delay', '0ms')
        el.classList.add('is-revealed', 'is-reveal-settled')
        return
      }
      el.classList.add('is-revealed')
      const delayMs = parseInt(el.style.getPropertyValue('--stagger-delay') || '0', 10) || 0
      const timer = window.setTimeout(() => {
        el.style.setProperty('--stagger-delay', '0ms')
        el.classList.add('is-reveal-settled')
      }, 700 + delayMs)
      settleTimers.push(timer)
    }

    // 3. IntersectionObserver for scroll reveals
    const targets = Array.from(document.querySelectorAll(REVEAL_SELECTORS))
    targets.forEach(el => {
      el.setAttribute('data-reveal', '')
    })

    let revealObserver = null
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              revealElement(entry.target, false)
              revealObserver.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
      )

      targets.forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.94) {
          revealElement(el, true)
        } else {
          revealObserver.observe(el)
        }
      })
    } else {
      targets.forEach(el => revealElement(el, true))
    }

    // 4. Active section scroll-spy for Services sidebar
    const sidebarLinks = Array.from(document.querySelectorAll('.service-sidebar a[href^="#"]'))
    let spyObserver = null
    if (sidebarLinks.length > 0 && 'IntersectionObserver' in window) {
      const linkById = new Map(
        sidebarLinks.map(link => [link.getAttribute('href').slice(1), link])
      )
      const sections = Array.from(linkById.keys())
        .map(id => document.getElementById(id))
        .filter(Boolean)

      spyObserver = new IntersectionObserver(
        entries => {
          const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          if (visible.length === 0) return
          const activeId = visible[0].target.id
          sidebarLinks.forEach(link => {
            const isMatch = link.getAttribute('href') === `#${activeId}`
            link.classList.toggle('is-active-domain', isMatch)
          })
        },
        { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
      )

      sections.forEach(section => spyObserver.observe(section))
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      settleTimers.forEach(t => window.clearTimeout(t))
      if (revealObserver) revealObserver.disconnect()
      if (spyObserver) spyObserver.disconnect()
    }
  }, [pageKey])
}
