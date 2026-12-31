import Icon from '../components/Icon.jsx'
import { photo } from '../data/about.js'
import {
  homeCapabilities,
  industryVerticals,
  latestInsights,
  partnerLogos,
  partnerReasons,
  processStages,
  successStories,
  techStack,
  verticalShowcase,
} from '../data/home.js'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="home-page">
      {/* 1. Editorial Enterprise Hero */}
      <section className="home-hero">
        <div className="container home-hero-layout">
          <div className="home-hero-copy">
            <h1>
              World-Class IT Solutions for the <span>Enterprise.</span>
            </h1>
            <p className="home-hero-lede">
              Accelerate your business with bespoke software engineering, cloud strategy,
              zero-trust cybersecurity, and end-to-end digital transformation.
            </p>
            <div className="home-hero-actions">
              <a className="button" href="/services">
                Explore Services <Icon name="arrow" size={14} />
              </a>
              <a className="home-hero-secondary" href="/portfolio">
                View Our Work
              </a>
            </div>
          </div>

          <figure className="home-hero-media">
            <img
              src={photo('photo-1497366754035-f200968a6e72', 1300)}
              alt="Modern enterprise engineering headquarters"
              width="620"
              height="465"
            />
          </figure>
        </div>

        {/* Trust Bar */}
        <div className="home-trust-bar">
          <div className="container home-trust-inner" aria-label="Enterprise partner organizations">
            {partnerLogos.map(name => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Our Capabilities — Engineered for Complexity */}
      <section className="home-capabilities container">
        <header className="home-section-head home-section-center">
          <span className="eyebrow">OUR CAPABILITIES</span>
          <h2>Engineered for Complexity</h2>
        </header>

        <div className="home-cap-grid">
          {homeCapabilities.map(cap => (
            <a className="home-cap-card" href={cap.href} key={cap.title}>
              <span className="home-cap-icon"><Icon name={cap.icon} size={18} /></span>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Industry-Specific Innovation & Vertical Excellence */}
      <section className="home-industries">
        <div className="container">
          <header className="home-section-head">
            <span className="eyebrow">INDUSTRY-SPECIFIC INNOVATION</span>
            <h2>Vertical Excellence</h2>
            <p>
              We tailor our technical expertise to meet the unique regulatory and operational
              demands of your industry.
            </p>
          </header>

          <div className="home-vertical-cards">
            {verticalShowcase.map(item => (
              <a className="home-vertical-card" href={item.href} key={item.title}>
                <img
                  src={photo(item.image, 840)}
                  alt={item.alt}
                  loading="lazy"
                  width="400"
                  height="320"
                />
                <div className="home-vertical-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="home-industry-strip">
            {industryVerticals.map(ind => (
              <a className="home-industry-tile" href={ind.href} key={ind.title}>
                <Icon name={ind.icon} size={18} />
                <h3>{ind.title}</h3>
                <p>{ind.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Enterprise Leaders Partner with Vecteron */}
      <section className="home-why container">
        <div className="home-why-grid">
          <div className="home-why-copy">
            <span className="eyebrow">WHY VECTERON</span>
            <h2>Why Enterprise Leaders Partner with Vecteron</h2>
            <div className="home-reasons-grid">
              {partnerReasons.map(reason => (
                <div className="home-reason-item" key={reason.title}>
                  <span className="home-reason-check" aria-hidden="true">
                    <Icon name="check" size={14} />
                  </span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <figure className="home-why-media">
            <img
              src={photo('photo-1522071820081-009f0129c71c', 1000)}
              alt="Vecteron engineering leaders collaborating with enterprise stakeholders"
              loading="lazy"
              width="560"
              height="420"
            />
          </figure>
        </div>
      </section>

      {/* 5. Our Systematic Process */}
      <section className="home-process">
        <div className="container">
          <header className="home-section-head home-section-center home-section-light">
            <h2>Our Systematic Process</h2>
          </header>

          <div className="home-process-track">
            {processStages.map((stage, idx) => (
              <article className="home-process-step" key={stage.title}>
                <span className="home-process-icon">
                  <Icon name={stage.icon} size={18} />
                </span>
                <span className="home-process-num">0{idx + 1}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Mastering the Stack */}
      <section className="home-stack container">
        <header className="home-section-head home-section-center">
          <h2>Mastering the Stack</h2>
        </header>
        <div className="home-stack-pills">
          {techStack.map(tech => (
            <span className="home-stack-pill" key={tech.label}>
              <Icon name={tech.icon} size={15} />
              <span>{tech.label}</span>
            </span>
          ))}
        </div>
      </section>

      {/* 7. Success Stories */}
      <section className="home-stories">
        <div className="container">
          <header className="home-section-head">
            <span className="eyebrow">CLIENT IMPACT</span>
            <h2>Success Stories</h2>
          </header>

          <div className="home-stories-grid">
            {successStories.map(story => (
              <article className="home-story-card" key={story.title}>
                <div className="home-story-media">
                  <img
                    src={photo(story.image, 880)}
                    alt={story.alt}
                    loading="lazy"
                    width="540"
                    height="300"
                  />
                </div>
                <div className="home-story-body">
                  <div className="home-story-meta">
                    <span className="home-story-sector">{story.sector}</span>
                    <strong className="home-story-metric">{story.metric}</strong>
                  </div>
                  <h3>{story.title}</h3>
                  <blockquote>“{story.quote}”</blockquote>
                  <div className="home-story-author">
                    <img
                      src={photo(story.avatar, 120)}
                      alt={story.author}
                      loading="lazy"
                      width="38"
                      height="38"
                    />
                    <div>
                      <strong>{story.author}</strong>
                      <span>{story.role}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Latest Insights */}
      <section className="home-insights container">
        <header className="home-section-head home-section-center">
          <span className="eyebrow">PERSPECTIVES</span>
          <h2>Latest Insights</h2>
        </header>

        <div className="home-insights-grid">
          {latestInsights.map(post => (
            <a className="home-insight-card" href={post.href} key={post.title}>
              <div className="home-insight-media">
                <img
                  src={photo(post.image, 760)}
                  alt={post.alt}
                  loading="lazy"
                  width="380"
                  height="230"
                />
              </div>
              <div className="home-insight-body">
                <span className="home-insight-cat">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 9. Final Enterprise CTA */}
      <section className="home-cta container">
        <div className="home-cta-banner">
          <h2>Ready to Transform Your Infrastructure?</h2>
          <p>
            Join enterprise leaders who trust Vecteron for their critical IT foundations. Let’s
            build the future together.
          </p>
          <a className="button home-cta-button" href="/contact">
            Schedule a Consultation <Icon name="arrow" size={14} />
          </a>
        </div>
      </section>
    </div>
  )
}
