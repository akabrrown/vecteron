import Icon from '../components/Icon.jsx'
import { photo } from '../data/about.js'
import {
  featuredGuides,
  resourceCategories,
  resourceDownloads,
  resourceFaqs,
} from '../data/resources.js'
import './ResourcesPage.css'

export default function ResourcesPage() {
  return (
    <div className="resources-page">
      {/* Editorial Split Hero with Real Photography */}
      <section className="resources-hero container">
        <div className="resources-hero-copy">
          <span className="eyebrow">RESOURCES</span>
          <h1>Resources to help you plan, build, and scale.</h1>
          <p className="resources-hero-lede">
            Practical guides, downloadable overviews, and technical notes from our engineering and
            advisory teams—published as they are reviewed and approved.
          </p>
          <div className="resources-hero-actions">
            <a className="button" href="#guides">
              Explore Guides <Icon name="arrow" size={14} />
            </a>
            <a className="resources-hero-link" href="#downloads">
              Jump to downloads ↓
            </a>
          </div>
        </div>
        <figure className="resources-hero-media">
          <img
            src={photo('photo-1497366811353-6870744d04b2', 1200)}
            alt="Quiet modern architectural workspace designed for technical research and planning"
            width="600"
            height="450"
          />
        </figure>
      </section>

      {/* Resource Library Index */}
      <section id="library" className="resources-library container">
        <header className="resources-section-head">
          <span className="eyebrow">BROWSE</span>
          <h2>Resource library</h2>
          <p>Start here, or jump directly to guides, downloads, or FAQs below.</p>
        </header>
        <div className="resources-category-grid">
          {resourceCategories.map((category) => (
            <a className="resources-category-card" href={`#${category.id}`} key={category.id}>
              <span className="resources-cat-icon"><Icon name={category.icon} size={18} /></span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <span className="resources-cat-cue">Explore →</span>
            </a>
          ))}
        </div>
      </section>

      {/* Photo-Led Featured Guides */}
      <section id="guides" className="resources-guides container">
        <header className="resources-section-head">
          <span className="eyebrow">GUIDES</span>
          <h2>Featured guides</h2>
          <p>An initial set of technical checklists and architecture notes currently in review.</p>
        </header>
        <div className="resources-guide-grid">
          {featuredGuides.map((guide) => (
            <article className="resources-guide-item" id={guide.id} key={guide.id}>
              <div className="resources-guide-media">
                <img
                  src={photo(guide.image, 760)}
                  alt={guide.alt}
                  loading="lazy"
                  width="400"
                  height="250"
                />
              </div>
              <div className="resources-guide-body">
                <div className="resources-guide-meta">
                  <span className="resources-guide-topic">{guide.topic}</span>
                  <span className="resources-coming-soon">Coming soon</span>
                </div>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Publications Band (Case Studies & Blog) */}
      <section className="resources-upcoming" aria-label="Upcoming publications">
        <div className="container">
          <header className="resources-section-head">
            <span className="eyebrow">IN PROGRESS</span>
            <h2>Case studies &amp; engineering insights</h2>
            <p>Upcoming publications currently moving through client sign-off and editorial review.</p>
          </header>

          <div className="resources-upcoming-grid">
            <article id="case-studies" className="resources-status-card">
              <div className="resources-status-media">
                <img
                  src={photo('photo-1552664730-d307ca884978', 840)}
                  alt="Advisory team reviewing client engagement outcomes"
                  loading="lazy"
                  width="540"
                  height="304"
                />
              </div>
              <div className="resources-status-body">
                <div className="resources-guide-meta">
                  <span className="resources-guide-topic">Case Studies</span>
                  <span className="resources-coming-soon">In review</span>
                </div>
                <h3>Client Case Studies</h3>
                <p>
                  Outcome-focused write-ups published with client permission. We are finalizing
                  approvals before publishing full engagement details.
                </p>
              </div>
            </article>

            <article id="blog" className="resources-status-card">
              <div className="resources-status-media">
                <img
                  src={photo('photo-1522071820081-009f0129c71c', 840)}
                  alt="Software engineers collaborating on architecture notes"
                  loading="lazy"
                  width="540"
                  height="304"
                />
              </div>
              <div className="resources-status-body">
                <div className="resources-guide-meta">
                  <span className="resources-guide-topic">Insights</span>
                  <span className="resources-coming-soon">Publishing soon</span>
                </div>
                <h3>Blog &amp; Engineering Notes</h3>
                <p>
                  Practical updates from our engineering and advisory teams on architecture,
                  security, and delivery patterns.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="resources-downloads container">
        <header className="resources-section-head">
          <span className="eyebrow">DOWNLOADS</span>
          <h2>Reference documents</h2>
          <p>Quick plain-text overviews you can share internally while branded PDFs are finalized.</p>
        </header>
        <div className="resources-download-grid">
          {resourceDownloads.map((item) => (
            <div className="resources-download-card" key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <a className="button" href={item.href} download>
                {item.label} <Icon name="download" size={14} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 2-Column Editorial FAQ */}
      <section id="faqs" className="resources-faq container">
        <div className="resources-faq-layout">
          <div className="resources-faq-head">
            <span className="eyebrow">FAQS</span>
            <h2>Resources FAQs</h2>
            <p>Common questions about our published guides, case studies, and downloads.</p>
            <a className="text-link" href="/contact">Request a specific topic →</a>
          </div>
          <div className="faq-list">
            {resourceFaqs.map((faq) => (
              <details key={faq.id}>
                <summary>
                  {faq.question}
                  <span className="faq-plus" aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="resources-cta container">
        <div className="resources-cta-inner">
          <div>
            <h2>Looking for something specific?</h2>
            <p>Get in touch and we’ll help you find it, or connect you with the right specialist.</p>
          </div>
          <a className="button" href="/contact">
            Contact us <Icon name="arrow" size={14} />
          </a>
        </div>
      </section>
    </div>
  )
}
