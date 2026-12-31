// Sample content for the Resources page.
// Replace with approved guides, case studies, and blog content once ready.

export const resourceCategories = [
  {
    id: 'guides',
    icon: 'check',
    title: 'Guides & Whitepapers',
    description: 'Practical breakdowns of how we approach common technology decisions.',
  },
  {
    id: 'case-studies',
    icon: 'case',
    title: 'Case Studies',
    description: 'Outcome-focused write-ups of past engagements, published as they are approved.',
  },
  {
    id: 'blog',
    icon: 'eye',
    title: 'Blog & Insights',
    description: 'Shorter updates from the team on tools, patterns, and lessons learned.',
  },
  {
    id: 'downloads',
    icon: 'download',
    title: 'Downloads',
    description: 'Reference documents you can share internally, starting with our draft overviews.',
  },
]

export const featuredGuides = [
  {
    id: 'guide-cloud-migration',
    image: 'photo-1558494949-ef010cbdcc31',
    alt: 'Enterprise server racks inside a cloud data center',
    topic: 'Cloud & Infrastructure',
    title: 'A practical checklist for cloud migration',
    summary: 'What to verify before, during, and after moving a workload off legacy infrastructure.',
  },
  {
    id: 'guide-data-readiness',
    image: 'photo-1551288049-bebda4e38f71',
    alt: 'Operational analytics dashboard showing structured metrics',
    topic: 'Data & Analytics',
    title: 'Is your data ready for analytics?',
    summary: 'Common data quality issues that quietly break dashboards and executive reports.',
  },
  {
    id: 'guide-security-basics',
    image: 'photo-1563986768609-322da13575f3',
    alt: 'Enterprise cybersecurity access control and monitoring',
    topic: 'Cybersecurity',
    title: 'Security basics every growing team should have in place',
    summary: 'A short list of practical controls worth prioritizing before a formal audit.',
  },
]

export const resourceDownloads = [
  {
    id: 'company-profile',
    title: 'Vecteron Company Profile (Draft)',
    description: 'A concise plain-text overview of our organization and core capabilities for internal sharing.',
    href: '/vecteron-company-profile.txt',
    label: 'Download profile',
  },
  {
    id: 'service-guide',
    title: 'Vecteron Service Guide (Draft)',
    description: 'A structured summary of our advisory, engineering, cloud, security, and managed IT practices.',
    href: '/vecteron-service-guide.txt',
    label: 'Download guide',
  },
]

export const resourceFaqs = [
  {
    id: 'faq-request-resource',
    question: 'Can I request a resource on a specific topic?',
    answer:
      "Yes. Reach out through our contact page and let us know what you're trying to solve; we'll point you to something relevant or add it to the list.",
  },
  {
    id: 'faq-case-study-permission',
    question: 'Do you publish client names in case studies?',
    answer:
      "Only with the client's approval. Case studies are published once the relevant client has reviewed and signed off on the details shared.",
  },
  {
    id: 'faq-company-profile',
    question: 'Where can I get an overview of Vecteron to share internally?',
    answer:
      'Use the company profile download above. It is a draft overview for now and will be replaced with an approved, branded version.',
  },
]
