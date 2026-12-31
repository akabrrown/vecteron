export const serviceNavigation = [
  { title: 'Strategy & Design', links: [
    { title: 'IT Consulting', description: 'Strategic roadmap development', id: 'it-consulting' },
    { title: 'UI/UX Design', description: 'User-centric digital interfaces', id: 'ui-ux-design' },
    { title: 'Branding & Identity', description: 'Visual storytelling for enterprises', id: 'branding' },
  ] },
  { title: 'Development', links: [
    { title: 'Software Development', description: 'Bespoke enterprise applications', id: 'software-development' },
    { title: 'Web Development', description: 'High-performance web systems', id: 'web-development' },
    { title: 'Mobile Applications', description: 'iOS & Android excellence', id: 'mobile-apps' },
    { title: 'DevOps & Platform', description: 'CI/CD & Kubernetes operations', id: 'devops' },
  ] },
  { title: 'Infrastructure', links: [
    { title: 'Cloud Solutions', description: 'Migration & optimization', id: 'cloud-architecture' },
    { title: 'Network & Infrastructure', description: 'Secure backbone design', id: 'network-infrastructure' },
    { title: 'Managed IT Services', description: '24/7 proactive monitoring', id: 'managed-it' },
  ] },
  { title: 'Next Gen', links: [
    { title: 'Cybersecurity', description: 'Zero-trust frameworks', id: 'cybersecurity' },
    { title: 'Artificial Intelligence', description: 'LLM & predictive modeling', id: 'artificial-intelligence' },
  ] },
]

export const serviceDomains = [
  ['Cloud Architecture', 'cloud-architecture'], ['IT Consulting', 'it-consulting'],
  ['Software Development', 'software-development'], ['Web Development', 'web-development'],
  ['Mobile Apps', 'mobile-apps'], ['Cybersecurity', 'cybersecurity'],
  ['Network & Infrastructure', 'network-infrastructure'], ['Managed IT', 'managed-it'],
  ['UI/UX Design', 'ui-ux-design'], ['AI', 'artificial-intelligence'], ['Branding', 'branding'],
]

export const cloudServices = [
  {
    title: 'Multi-Cloud Strategy',
    description: 'Vendor-neutral strategic planning to optimize architecture, governance, and spend across AWS, Azure, and GCP.',
    deliverables: [
      'Cloud readiness & architecture assessments',
      'Landing zone & identity governance',
      'Phased workload migration blueprints',
    ],
    tags: ['AWS', 'Azure', 'Google Cloud'],
  },
  {
    title: 'Serverless Engineering',
    description: 'Event-driven architectures built to eliminate idle infrastructure overhead and scale cleanly with workload demand.',
    deliverables: [
      'Event-driven microservices & queues',
      'API gateway & edge routing design',
      'Usage-aligned autoscaling & observability',
    ],
    tags: ['Event-Driven', 'Auto-Scaling'],
  },
]

export const securityServices = [
  {
    title: 'Zero Trust Implementation',
    description: 'Strict identity verification and least-privilege access for every user, service, and device across your network.',
    focus: 'Identity · Micro-segmentation · Policy enforcement',
    icon: 'shield',
  },
  {
    title: 'Threat Detection',
    description: 'Continuous visibility, anomaly detection, and structured response workflows for modern infrastructure risks.',
    focus: 'SIEM telemetry · Alert triage · Incident playbooks',
    icon: 'eye',
  },
  {
    title: 'Compliance Auditing',
    description: 'Assess existing security controls and map industry obligations to a clear, prioritized remediation roadmap.',
    focus: 'Control gap reviews · Audit readiness · Documentation',
    icon: 'story',
  },
]

export const platformServices = [
  {
    title: 'CI/CD Modernization',
    description: 'Automated build, test, and release pipelines that shorten delivery cycles while protecting production stability.',
    deliverables: [
      'Automated quality & security gates',
      'Infrastructure as Code templates',
      'Blue-green & canary release flows',
    ],
    tags: ['CI/CD', 'IaC', 'Release Engineering'],
  },
  {
    title: 'Kubernetes Management',
    description: 'Production-grade container orchestration, workload isolation, and telemetry for distributed services.',
    deliverables: [
      'Cluster architecture & hardening',
      'Centralized logging & tracing',
      'Capacity planning & disaster recovery',
    ],
    tags: ['Kubernetes', 'Containers', 'Observability'],
  },
]

export const additionalServices = [
  {
    id: 'it-consulting',
    icon: 'rocket',
    title: 'IT Consulting',
    description: 'Turn business priorities into a clear technology roadmap, with architecture reviews and pragmatic delivery planning.',
    deliverables: [
      'Systems & architecture audits',
      'Technology vendor selection',
      'Multi-quarter modernization roadmaps',
    ],
  },
  {
    id: 'software-development',
    icon: 'code',
    title: 'Software Development',
    description: 'Purpose-built enterprise applications engineered around your workflows, integrations, and long-term maintainability.',
    deliverables: [
      'Custom internal & client platforms',
      'Legacy system modernization',
      'API & third-party ERP integrations',
    ],
  },
  {
    id: 'web-development',
    icon: 'globe',
    title: 'Web Development',
    description: 'Accessible, responsive web platforms combining clean interface craft with resilient backend engineering.',
    deliverables: [
      'Enterprise portals & web apps',
      'Performance & Core Web Vitals tuning',
      'WCAG accessibility implementation',
    ],
  },
  {
    id: 'mobile-apps',
    icon: 'case',
    title: 'Mobile Applications',
    description: 'Connected iOS and Android applications built for reliability in the field, from early architecture to store release.',
    deliverables: [
      'Cross-platform & native mobile builds',
      'Offline-first sync & local caching',
      'Secure authentication & push workflows',
    ],
  },
  {
    id: 'network-infrastructure',
    icon: 'settings',
    title: 'Network & Infrastructure',
    description: 'Resilient connectivity and secure backbone architecture designed to keep distributed teams and critical systems online.',
    deliverables: [
      'Hybrid & multi-site network design',
      'VPN, firewall & segmentation hardening',
      'Redundancy & failover planning',
    ],
  },
  {
    id: 'ui-ux-design',
    icon: 'eye',
    title: 'UI/UX Design',
    description: 'User research, interaction design, and reusable design systems that make complex enterprise tools intuitive.',
    deliverables: [
      'Workflow mapping & prototyping',
      'Scalable component & token libraries',
      'Usability testing & design QA',
    ],
  },
  {
    id: 'branding',
    icon: 'story',
    title: 'Branding & Identity',
    description: 'A cohesive visual identity and digital language that communicates enterprise credibility across every touchpoint.',
    deliverables: [
      'Visual identity & typography systems',
      'Digital brand guidelines',
      'Executive presentation & collateral kits',
    ],
  },
]
