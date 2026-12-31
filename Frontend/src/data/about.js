// Sample content adapted from the supplied design. Confirm names and copy before release.
export const leaders = [
  { name: 'Arjun Thorne', role: 'Chief Executive Officer', description: 'Bringing a global perspective to enterprise technology and a clear vision for what comes next.', image: 'photo-1560250097-0b93528c311a', position: 'center 30%' },
  { name: 'Dr. Elena Vance', role: 'Chief Technology Officer', description: 'Turning deep technical expertise into thoughtful, scalable solutions for complex challenges.', image: 'photo-1580489944761-15a19d654956', position: 'center 35%' },
  { name: 'Marcus Sterling', role: 'Head of Delivery', description: 'Connecting exceptional teams with a shared commitment to quality, precision, and impact.', image: 'photo-1519085360753-af0119f7cbe7', position: 'center 25%' },
]
export const steps = [
  { label: '01 / Discovery', title: 'Contextual Audit', text: 'We begin by decoding your current ecosystem to understand the unique challenges and opportunities within your business.', image: 'photo-1521737711867-e3b97375f902', alt: 'Team collaborating around a table' },
  { label: '02 / Architecture', title: 'Blueprint & Prototyping', text: 'Leveraging cloud-native principles, we design scalable architectures that ensure security, performance, and future-readiness.', image: 'photo-1635070041078-e363dbe005cb', alt: 'Abstract interconnected technology structure' },
  { label: '03 / Deployment', title: 'Agile Execution', text: 'Our engineering teams execute with agility and rigor. Continuous integration and delivery bring reliable solutions to life.', image: 'photo-1558494949-ef010cbdcc31', alt: 'Server racks in a data center' },
]
export const faqs = [
  { question: 'What industries do you specialize in?', answer: 'We primarily focus on FinTech, healthcare infrastructure, and high-scale e-commerce, where security and reliable enterprise systems are essential.' },
  { question: 'Do you provide ongoing support?', answer: 'Our engagement can extend beyond delivery with managed services, maintenance, and dedicated engineering support tailored to your team.' },
  { question: 'How do you handle data security?', answer: 'Security is built into our delivery process, from architecture and access controls to testing and deployment. We work with your team to define the requirements for each project.' },
]
export const photo = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
