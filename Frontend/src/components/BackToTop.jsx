import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      const next = window.scrollY > 320
      setVisible(prev => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToTop() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? 'is-visible' : ''}`}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <svg className="back-to-top-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="back-to-top-track" cx="22" cy="22" r="20" />
        <circle className="back-to-top-progress" cx="22" cy="22" r="20" />
      </svg>
      <span className="back-to-top-icon" aria-hidden="true">
        <Icon name="up" size={16} />
      </span>
    </button>
  )
}
