import Icon from '../components/Icon.jsx'
import { photo } from '../data/about.js'
import { solutionCapabilities, industries } from '../data/solutions.js'
import './SolutionsPage.css'

const engagementPrinciples = [
  ['Outcome-first scoping', 'Every engagement starts with measurable business goals before selecting tools or vendors.'],
  ['Cross-functional delivery', 'Strategy, architecture, engineering, and security work inside one integrated team.'],
  ['Built for long-term ownership', 'Clean documentation, maintainable code, and smooth handover to your internal teams.'],
]

export default function SolutionsPage() {
  return (
    <div className="solutions-page">
      {/* Editorial Split Hero with Real Photography */}
      <section className="solutions-hero container">
        <div className="solutions-hero-copy">
          <span className="eyebrow">SOLUTIONS</span>
          <h1>Solutions built around your industry and your outcomes.</h1>
          <p className="solutions-hero-lede">
            We pair the right mix of strategy, engineering, and ongoing support to match how your
            organization actually works—not a one-size-fits-all package.
          </p>
          <div className="solutions-hero-actions">
            <a className="button" href="/contact">
              Talk to our team <Icon name="arrow" size={14} />
            </a>
            <a className="solutions-inline-link" href="#capabilities">
              Explore capabilities ↓
            </a>
          </div>
        </div>
        <figure className="solutions-hero-media">
          <img
            src={photo('photo-1486406146926-c627a92ad1ab', 1200)}
            alt="Modern enterprise headquarters representing scalable organizational architecture"
            width="600"
            height="450"
          />
        </figure>
      </section>

      {/* Outcome-Led Editorial Overview Split */}
      <section id="overview" className="solutions-overview container">
        <div className="solutions-overview-grid">
          <figure className="solutions-overview-media">
            <img
              src={photo('photo-1522071820081-009f0129c71c', 1000)}
              alt="Cross-functional engineering and advisory team collaborating on solution architecture"
              loading="lazy"
              width="560"
              height="400"
            />
          </figure>
          <div className="solutions-overview-copy">
            <span className="eyebrow">HOW WE HELP</span>
            <h2>Solutions shaped by outcomes, not templates.</h2>
            <p>
              Every engagement starts with what your business needs to be true in six months, then
              works backward to the architecture and delivery plan that gets you there.
            </p>
            <ul className="solutions-principles">
              {engagementPrinciples.map(([title, detail]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Photo-Led Cross-Functional Capabilities */}
      <section id="capabilities" className="solutions-capabilities container">
        <header className="solutions-section-head">
          <span className="eyebrow">CAPABILITIES</span>
          <h2>Cross-functional solution areas</h2>
          <p>
            Drawing on the same engineering and advisory practices behind our services, organized
            around concrete business outcomes.
          </p>
        </header>

        <div className="solutions-capability-grid">
          {solutionCapabilities.map((capability) => (
            <article className="solutions-capability-card" id={capability.id} key={capability.id}>
              <div className="solutions-card-media">
                <img
                  src={photo(capability.image, 760)}
                  alt={capability.alt}
                  loading="lazy"
                  width="400"
                  height="250"
                />
              </div>
              <div className="solutions-card-body">
                <div className="solutions-card-icon">
                  <Icon name={capability.icon} size={18} />
                </div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <ul>
                  {capability.points.map((point) => (
                    <li key={point}>
                      <Icon name="check" size={13} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Photo-Led Industry Practice Band */}
      <section id="industries" className="solutions-industries">
        <div className="container">
          <header className="solutions-section-head">
            <span className="eyebrow">WHO WE SERVE</span>
            <h2>Industries we partner with</h2>
            <p>
              Sectors where our teams bring domain fluency and practical delivery experience. Ask us
              about yours even if it isn’t listed here.
            </p>
          </header>

          <div className="solutions-industry-grid">
            {industries.map((industry) => (
              <article className="solutions-industry-card" id={industry.id} key={industry.id}>
                <div className="solutions-industry-media">
                  <img
                    src={photo(industry.image, 720)}
                    alt={industry.alt}
                    loading="lazy"
                    width="380"
                    height="214"
                  />
                </div>
                <div className="solutions-industry-body">
                  <h3>{industry.name}</h3>
                  <p>{industry.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="solutions-cta container">
        <div className="solutions-cta-inner">
          <div>
            <h2>Not sure which solution fits?</h2>
            <p>Tell us what you’re trying to solve and we’ll point you in the right direction.</p>
          </div>
          <a className="button" href="/contact">
            Start the conversation <Icon name="arrow" size={14} />
          </a>
        </div>
      </section>
    </div>
  )
}
