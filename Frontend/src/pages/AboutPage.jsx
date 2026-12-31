import Icon from '../components/Icon.jsx'
import { faqs, leaders, photo, steps } from '../data/about.js'
import './AboutPage.css'

const culturePrinciples = [
  ['globe', 'Global Mindset', 'Work across borders and bring diverse perspective to every system.'],
  ['people', 'Human First', 'A collaborative culture built on trust, candor, and mutual respect.'],
  ['rocket', 'Purposeful Growth', 'Own your craft, learn continuously, and deliver measurable work.'],
  ['shield', 'Equity & Diversity', 'Different backgrounds make our engineering decisions stronger.'],
]

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Editorial Light Hero + Visual Banner */}
      <section className="about-hero" id="our-story">
        <div className="container">
          <div className="about-hero-head">
            <span className="eyebrow">ABOUT VECTERON</span>
            <h1>
              Pioneering the digital<br />
              <span>enterprise frontier.</span>
            </h1>
            <p className="about-hero-lede">
              We are builders, architects, and strategic partners engineering resilient
              technology foundations for ambitious organizations.
            </p>
            <div className="about-hero-actions">
              <a className="button" href="/services">
                Explore Services <Icon name="arrow" size={14} />
              </a>
              <a className="about-hero-link" href="#mission-vision">
                Read our story ↓
              </a>
            </div>
          </div>

          <figure className="about-hero-banner">
            <img
              src={photo('photo-1497366754035-f200968a6e72', 1400)}
              alt="Vecteron architectural workspace built for collaborative engineering"
              width="1160"
              height="480"
            />
          </figure>
        </div>
      </section>

      {/* Mission & Vision: Swiss Hairline Editorial Split */}
      <section className="values-section container" id="mission-vision" aria-label="Our vision and mission">
        <div className="values-grid">
          <article className="value-block">
            <div className="value-block-head">
              <Icon name="eye" size={22} />
              <span>OUR VISION</span>
            </div>
            <h2>Adaptive foundations for sustainable growth.</h2>
            <p>
              To lead a future where adaptive enterprise digital transformation, intelligent
              foundations, and disciplined engineering empower businesses to grow with confidence.
            </p>
          </article>

          <article className="value-block">
            <div className="value-block-head value-mission-head">
              <Icon name="rocket" size={22} />
              <span>OUR MISSION</span>
            </div>
            <h2>Precision engineering and enduring partnerships.</h2>
            <p>
              We deliver mission-critical technology solutions that help organizations navigate
              the digital era—building resilient, scalable platforms that hold up in production.
            </p>
          </article>
        </div>
      </section>

      {/* Executive Leadership */}
      <section className="leadership-section" id="leadership">
        <div className="container">
          <header className="about-section-head">
            <span className="eyebrow">LEADERSHIP</span>
            <h2>Executive Leadership</h2>
            <p>
              Led by industry veterans with a shared commitment to engineering rigor,
              thoughtful architecture, and durable client outcomes.
            </p>
          </header>

          <div className="leader-grid">
            {leaders.map(leader => (
              <article className="leader-card" key={leader.name}>
                <div className="leader-photo">
                  <img
                    src={photo(leader.image, 700)}
                    alt={leader.name}
                    style={{ objectPosition: leader.position }}
                    loading="lazy"
                  />
                </div>
                <div className="leader-info">
                  <h3>{leader.name}</h3>
                  <span>{leader.role}</span>
                  <p>{leader.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Operate: Alternating Center-Line Timeline */}
      <section className="process-section container" id="our-process">
        <div className="section-heading">
          <span className="eyebrow">FROM AMBITION TO IMPACT</span>
          <h2>How We Operate</h2>
          <p>A systematic approach to engineering excellence.</p>
        </div>

        <div className="timeline">
          {steps.map((step, index) => (
            <article className={`process-step step-${index + 1}`} key={step.title}>
              <div className="step-copy">
                <span className="step-label">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <div className="timeline-dot" aria-hidden="true" />
              <img src={photo(step.image, 800)} alt={step.alt} loading="lazy" />
            </article>
          ))}
        </div>
      </section>

      {/* Careers */}
      <section className="careers-section" id="careers">
        <div className="container careers-grid">
          <div className="careers-copy">
            <span className="eyebrow">CAREERS</span>
            <h2>Precision in talent.</h2>
            <p>
              Exceptional technology starts with exceptional people. Our culture is built on
              curiosity, continuous learning, and a relentless standard for engineering quality.
            </p>
            <div className="benefits">
              {culturePrinciples.map(([icon, title, copy]) => (
                <div className="benefit-item" key={title}>
                  <Icon name={icon} size={18} />
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </div>
              ))}
            </div>
            <a className="button" href="/careers">
              View Career Paths <Icon name="arrow" size={14} />
            </a>
          </div>

          <figure className="careers-media">
            <img
              src={photo('photo-1521737711867-e3b97375f902', 1100)}
              alt="Engineering team collaborating in a bright workspace"
              loading="lazy"
              width="560"
              height="440"
            />
          </figure>
        </div>
      </section>

      {/* Common Inquiries: 2-Column Editorial FAQ */}
      <section className="about-faq container" id="faqs">
        <div className="about-faq-layout">
          <div className="about-faq-head">
            <span className="eyebrow">FAQS</span>
            <h2>Common Inquiries</h2>
            <p>Everything you need to know about partnering with Vecteron.</p>
            <a className="text-link" href="/contact">Still have questions? Contact us →</a>
          </div>

          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <span className="faq-plus" aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
