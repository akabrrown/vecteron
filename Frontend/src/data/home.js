// Homepage content adapted from HOME.pdf reference.
// Replace sample metrics, partner names, testimonials, and placeholder photos with approved assets before launch.

export const partnerLogos = [
  'GLOBALTECH',
  'INNOVABANK',
  'HEALTHCORE',
  'SKYLOGISTICS',
  'NEXUSCORP',
]

export const homeCapabilities = [
  { icon: 'code', title: 'Software Engineering', description: 'Scalable custom applications built with performance and security at the core.', href: '/services#software-development' },
  { icon: 'cloud', title: 'Cloud Infrastructure', description: 'Multi-cloud and hybrid architectures optimized for enterprise workloads.', href: '/services#cloud-architecture' },
  { icon: 'shield', title: 'Cybersecurity', description: 'Zero-trust frameworks and 24/7 threat monitoring for total data integrity.', href: '/services#cybersecurity' },
  { icon: 'chart', title: 'AI Solutions', description: 'Generative AI and predictive modeling to unlock hidden business insights.', href: '/services#artificial-intelligence' },
  { icon: 'story', title: 'Data Governance', description: 'Ensuring compliance and quality across your entire data lifecycle.', href: '/services#artificial-intelligence' },
  { icon: 'rocket', title: 'Legacy Modernization', description: 'Transitioning monolithic systems to agile microservices without downtime.', href: '/services#software-development' },
  { icon: 'settings', title: 'DevOps & SRE', description: 'CI/CD automation that bridges the gap between development and operations.', href: '/services#devops' },
  { icon: 'case', title: 'Mobile Strategy', description: 'High-performance native and cross-platform mobile experiences.', href: '/services#mobile-apps' },
  { icon: 'globe', title: 'Managed Services', description: 'Reliable 24/7 IT management letting you focus on your core business.', href: '/services#managed-it' },
  { icon: 'eye', title: 'IT Consulting', description: 'Strategic roadmap development for digital-first enterprises.', href: '/services#it-consulting' },
  { icon: 'code', title: 'API Integration', description: 'Seamless connectivity between your tech ecosystem and third-party tools.', href: '/services#web-development' },
]

export const industryVerticals = [
  { icon: 'shield', title: 'Healthcare', description: 'HIPAA-compliant systems and secure patient data management.', href: '/solutions#healthcare' },
  { icon: 'chart', title: 'Finance', description: 'High-frequency trading platforms and secure banking cores.', href: '/solutions#financial-services' },
  { icon: 'globe', title: 'Government', description: 'Digital citizen services and critical infrastructure protection.', href: '/solutions#public-sector' },
  { icon: 'story', title: 'Education', description: 'Scalable LMS platforms and campus-wide digital transformation.', href: '/solutions#education' },
  { icon: 'settings', title: 'Manufacturing', description: 'IoT integration and AI-driven supply chain optimization.', href: '/solutions#manufacturing-logistics' },
  { icon: 'case', title: 'Retail', description: 'Omnichannel commerce engines and predictive inventory systems.', href: '/solutions#retail-commerce' },
]

export const verticalShowcase = [
  {
    title: 'Healthcare',
    description: 'HIPAA-compliant software and secure patient data management systems.',
    image: 'photo-1576091160399-112ba8d25d1d',
    alt: 'Healthcare specialist working with clinical digital systems',
    href: '/solutions#healthcare',
  },
  {
    title: 'Finance',
    description: 'Algorithmic trading platforms, fintech apps, and high-security banking cores.',
    image: 'photo-1486406146926-c627a92ad1ab',
    alt: 'Modern financial district headquarters representing core banking systems',
    href: '/solutions#financial-services',
  },
  {
    title: 'Education',
    description: 'Digital learning platforms and campus infrastructure built for modern institutions.',
    image: 'photo-1523240795612-9a054b0db644',
    alt: 'Students and faculty collaborating with digital learning platforms',
    href: '/solutions#education',
  },
]

export const partnerReasons = [
  { title: 'Proven Track Record', description: 'Over 500 successful enterprise deployments globally.' },
  { title: 'Agile Velocity', description: 'Rapid development cycles without compromising quality.' },
  { title: 'Security First', description: 'Security is woven into every line of code we write.' },
  { title: 'Elite Talent', description: 'Senior engineers and principal solution architects.' },
  { title: 'Bespoke Approach', description: 'No cookie-cutter solutions; every plan is unique.' },
  { title: 'Global Support', description: 'Round-the-clock assistance across all time zones.' },
]

export const processStages = [
  { icon: 'eye', title: 'Discovery', description: 'In-depth audit of current systems and business goals.' },
  { icon: 'story', title: 'Architecture', description: 'Designing a robust, scalable blueprint for the solution.' },
  { icon: 'code', title: 'Engineering', description: 'Agile development sprints with continuous feedback.' },
  { icon: 'rocket', title: 'Deployment', description: 'Seamless rollout with zero operational disruption.' },
  { icon: 'shield', title: 'Support', description: 'Managed oversight and continuous performance scaling.' },
]

export const techStack = [
  { icon: 'code', label: 'React & Node.js' },
  { icon: 'cloud', label: 'AWS / Azure / GCP' },
  { icon: 'settings', label: 'Postgres & Redis' },
  { icon: 'globe', label: 'Kubernetes & Docker' },
  { icon: 'shield', label: 'CrowdStrike & Okta' },
  { icon: 'chart', label: 'PyTorch & TensorFlow' },
]

export const successStories = [
  {
    sector: 'FINTECH',
    metric: '+140% Scalability',
    title: 'Global Bank Cloud Migration',
    quote: 'Vecteron redefined our entire backend architecture, enabling us to handle 3x the transaction volume with 50% less latency.',
    author: 'Sarah Jenkins',
    role: 'CTO, Nexus Financial',
    image: 'photo-1558494949-ef010cbdcc31',
    alt: 'Enterprise cloud data center powering financial infrastructure',
    avatar: 'photo-1580489944761-15a19d654956',
  },
  {
    sector: 'CYBERSECURITY',
    metric: '99.9% Threat Block',
    title: 'Zero-Trust Implementation',
    quote: 'The security framework implemented by the Vecteron team has become our new standard for global operations.',
    author: 'Mark Chen',
    role: 'Director of IT, HealthCore',
    image: 'photo-1563986768609-322da13575f3',
    alt: 'Zero-trust network security monitoring environment',
    avatar: 'photo-1519085360753-af0119f7cbe7',
  },
]

export const latestInsights = [
  {
    category: 'AI STRATEGY',
    title: 'The ROI of Generative AI in Manufacturing',
    summary: 'How enterprises are leveraging LLMs to optimize supply chains and reduce operational waste by up to 20%.',
    image: 'photo-1586528116311-ad8dd3c8310d',
    alt: 'Automated enterprise manufacturing and logistics floor',
    href: '/resources#guides',
  },
  {
    category: 'CLOUD ARCHITECTURE',
    title: 'Serverless vs Containers: Architecture Guide',
    summary: 'A technical deep-dive into choosing the right abstraction layer for your next enterprise application.',
    image: 'photo-1555066931-4365d14bab8c',
    alt: 'Cloud engineering code and container architecture',
    href: '/resources#guide-cloud-migration',
  },
  {
    category: 'SECURITY',
    title: 'Navigating New GDPR Regulations',
    summary: 'Essential steps for global organizations to remain compliant with evolving data privacy laws.',
    image: 'photo-1551288049-bebda4e38f71',
    alt: 'Compliance reporting and security analytics dashboard',
    href: '/resources#guide-security-basics',
  },
]
