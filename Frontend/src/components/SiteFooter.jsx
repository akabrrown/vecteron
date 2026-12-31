import Icon from './Icon.jsx'
import './SiteFooter.css'

const directory = [
  {
    title: 'Company',
    links: [
      ['About Us', '/about'],
      ['Leadership', '/about#leadership'],
      ['Our Process', '/about#our-process'],
      ['Careers', '/about#careers'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Strategy & Design', '/services#it-consulting'],
      ['Development & DevOps', '/services#software-development'],
      ['Cloud & Infrastructure', '/services#cloud-architecture'],
      ['Cybersecurity & AI', '/services#cybersecurity'],
    ],
  },
  {
    title: 'Solutions',
    links: [
      ['All Solutions', '/solutions'],
      ['Digital Strategy', '/solutions#digital-strategy'],
      ['Product Engineering', '/solutions#product-engineering'],
      ['Industries', '/solutions#industries'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Resource Library', '/resources'],
      ['Featured Guides', '/resources#guides'],
      ['Downloads', '/resources#downloads'],
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <a href="/" className="footer-brand" aria-label="Vecteron home">
              <svg viewBox="0 0 64 42" aria-hidden="true">
                <path fill="#ffffff" d="M2 2h17l15 26-8 14Z" />
                <path fill="#2bd48f" d="M40 2h22L36 42H17Z" />
                <path d="m9 7 14 26M13 7l14 24" stroke="#06112e" strokeWidth=".7" />
              </svg>
              <strong>VECTERON<span>IT</span></strong>
            </a>
            <p>Engineering the digital foundation of the modern enterprise.</p>
            <a className="footer-utility-link" href="/vecteron-service-guide.txt" download>
              <span>Download service guide</span>
              <Icon name="download" size={13} />
            </a>
          </div>

          {directory.map(group => (
            <nav className="footer-col" key={group.title} aria-label={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vecteron. All rights reserved. · Powered by Codey Dev</span>
          <span>Built on trust. Driven by possibility.</span>
        </div>
      </div>
    </footer>
  )
}
