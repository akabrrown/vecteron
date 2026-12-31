import Icon from '../components/Icon.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { photo } from '../data/about.js'
import {
  additionalServices,
  cloudServices,
  platformServices,
  securityServices,
  serviceNavigation,
} from '../data/services.js'
import './ServicesPage.css'

const byId = Object.fromEntries(additionalServices.map(item => [item.id, item]))
const strategyServices = [byId['it-consulting'], byId['ui-ux-design'], byId.branding]
const developmentServices = [byId['software-development'], byId['web-development'], byId['mobile-apps']]
const networkService = byId['network-infrastructure']

function PracticeCard({ service, category }) {
  return (
    <article id={service.id} className="practice-card">
      <div className="additional-card-top">
        <span className="additional-cat">{category}</span>
        <Icon name={service.icon} size={18} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      {service.deliverables?.length > 0 && (
        <ul className="additional-deliverables">
          {service.deliverables.map(item => (
            <li key={item}>
              <Icon name="check" size={13} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      <a className="text-link additional-link" href="/contact">
        Discuss {service.title.toLowerCase()} →
      </a>
    </article>
  )
}

export default function ServicesPage() {
  return (
    <div className="services-page">
      {/* Editorial Split Hero */}
      <section className="services-hero">
        <div className="container services-hero-layout">
          <div className="services-hero-copy">
            <h1>Technology services engineered for real scale.</h1>
            <p>
              From strategy and product engineering to cloud infrastructure, cybersecurity, and AI,
              we partner with enterprise teams from blueprint through production.
            </p>
            <div className="services-actions">
              <a className="button" href="/contact">
                Schedule a Consultation <Icon name="arrow" size={14} />
              </a>
              <a className="services-hero-link" href="/vecteron-service-guide.txt" download>
                Download service guide <Icon name="download" size={14} />
              </a>
            </div>
          </div>

          <figure className="services-hero-media">
            <img
              src={photo('photo-1558494949-ef010cbdcc31', 1200)}
              alt="Enterprise data center infrastructure supporting cloud and managed operations"
              width="600"
              height="450"
            />
          </figure>
        </div>
      </section>

      {/* Sticky Editorial Index + Sequentially Ordered Capabilities */}
      <div className="container services-layout" id="capabilities">
        <aside className="service-sidebar">
          <nav aria-label="Service capabilities">
            <h2>Capabilities</h2>
            <div className="sidebar-groups">
              {serviceNavigation.map(group => (
                <div className="sidebar-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="sidebar-links">
                    {group.links.map(link => (
                      <a key={link.id} href={`#${link.id}`}>{link.title}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        </aside>

        <div className="service-content">
          {/* 1. Strategy & Design */}
          <section className="service-domain" aria-labelledby="strategy-design-heading">
            <header className="domain-head">
              <span className="eyebrow">STRATEGY &amp; DESIGN</span>
              <h2 id="strategy-design-heading">Advisory, Experience &amp; Brand</h2>
              <p>Aligning technology investment, product usability, and enterprise identity before a line of code ships.</p>
            </header>
            <div className="practice-grid practice-grid-3">
              {strategyServices.map(service => (
                <PracticeCard key={service.id} service={service} category="Strategy & Design" />
              ))}
            </div>
          </section>

          {/* 2. Development */}
          <section className="service-domain" aria-labelledby="development-heading">
            <header className="domain-head">
              <span className="eyebrow">DEVELOPMENT</span>
              <h2 id="development-heading">Product &amp; Platform Engineering</h2>
              <p>Bespoke enterprise software, responsive web platforms, mobile apps, and automated delivery pipelines.</p>
            </header>
            <div className="practice-grid practice-grid-3">
              {developmentServices.map(service => (
                <PracticeCard key={service.id} service={service} category="Development" />
              ))}
            </div>

            <div id="devops" className="subdomain-block">
              <h3 className="subdomain-title">DevOps &amp; Platform Engineering</h3>
              <div className="service-card-grid">
                {platformServices.map(service => (
                  <ServiceCard key={service.title} {...service} />
                ))}
              </div>
            </div>
          </section>

          {/* 3. Infrastructure */}
          <section className="service-domain" aria-labelledby="infrastructure-heading">
            <header className="domain-head">
              <span className="eyebrow">INFRASTRUCTURE</span>
              <h2 id="infrastructure-heading">Cloud, Network &amp; Managed Operations</h2>
              <p>Resilient multi-cloud foundations, secure connectivity, and continuous operational support.</p>
            </header>

            <div id="cloud-architecture" className="subdomain-block subdomain-first">
              <h3 className="subdomain-title">Cloud Transformation &amp; Architecture</h3>
              <div className="service-card-grid">
                {cloudServices.map(service => (
                  <ServiceCard key={service.title} {...service} />
                ))}
              </div>
            </div>

            <div className="subdomain-block">
              <PracticeCard service={networkService} category="Infrastructure" />
            </div>

            <div id="managed-it" className="subdomain-block">
              <div className="managed-band">
                <div className="managed-band-copy">
                  <h3>Strategic Managed Operations</h3>
                  <p>
                    Our managed operations team works as a direct extension of your internal IT
                    department, providing continuous monitoring and proactive optimization.
                  </p>
                  <dl className="managed-details">
                    <div><dt>Service approach</dt><dd>Proactive by design</dd></div>
                    <div><dt>Support model</dt><dd>Always connected</dd></div>
                  </dl>
                </div>
                <div className="managed-pillars">
                  {[
                    ['24/7', 'Monitoring'],
                    ['Cloud', 'Operations'],
                    ['Global', 'Collaboration'],
                    ['Expert', 'Support'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. Next Gen */}
          <section className="service-domain" aria-labelledby="next-gen-heading">
            <header className="domain-head">
              <span className="eyebrow">NEXT GEN</span>
              <h2 id="next-gen-heading">Cybersecurity &amp; Applied AI</h2>
              <p>Zero-trust resilience and production data intelligence built for complex enterprise environments.</p>
            </header>

            <div id="cybersecurity" className="subdomain-block subdomain-first">
              <h3 className="subdomain-title">Cyber Resilience &amp; Security</h3>
              <div className="security-strip">
                {securityServices.map(service => (
                  <article className="security-item" key={service.title}>
                    <Icon name={service.icon} size={20} />
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    {service.focus && <span className="security-focus">{service.focus}</span>}
                  </article>
                ))}
              </div>
            </div>

            <div id="artificial-intelligence" className="subdomain-block ai-editorial">
              <div className="ai-editorial-copy">
                <h3>Cognitive Data &amp; AI Strategy</h3>
                <p>
                  Turn organizational data into reliable decision systems through structured ML
                  pipelines, applied automation, and real-time analytical reporting.
                </p>
                <ul>
                  {[
                    'Predictive Maintenance Models',
                    'NLP-Driven Customer Insights',
                    'Automated Financial Reporting',
                  ].map(item => (
                    <li key={item}><Icon name="check" size={14} />{item}</li>
                  ))}
                </ul>
              </div>
              <figure className="ai-editorial-media">
                <img
                  src={photo('photo-1521737711867-e3b97375f902', 900)}
                  alt="Engineering and strategy team reviewing enterprise data architecture"
                  loading="lazy"
                  width="540"
                  height="380"
                />
              </figure>
            </div>
          </section>
        </div>
      </div>

      {/* Editorial Closing Band */}
      <section className="services-cta">
        <div className="container services-cta-inner">
          <div>
            <h2>Ready to modernize your infrastructure?</h2>
            <p>Speak with a principal architect to scope your roadmap and priorities.</p>
          </div>
          <div className="services-actions">
            <a className="button" href="/contact">
              Schedule a Consultation <Icon name="arrow" size={14} />
            </a>
            <a className="button button-light" href="/vecteron-service-guide.txt" download>
              Download Service Guide <Icon name="download" size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
