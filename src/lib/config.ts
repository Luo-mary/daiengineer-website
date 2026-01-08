// Site-wide configuration
// Update these values with your actual company information

export const siteConfig = {
  name: 'Daiengineer',
  legalName: 'Daiengineer', // TODO: Update to "Daiengineer B.V." if applicable
  tagline: 'AI solutions built for real operations',
  description:
    'Daiengineer helps businesses design, build, and deploy practical AI solutions. We specialize in LLM applications, data engineering, and responsible AI implementation.',
  url: process.env.SITE_URL || 'https://daiengineer.com',

  // Contact Information
  contact: {
    email: 'dai2engineer@gmail.com', // TODO: Update with actual email
    phone: null, // Add if available
  },

  // Location (general, no specific street address)
  address: {
    city: 'Amsterdam',
    country: 'Netherlands',
    full: 'Amsterdam, Netherlands',
  },

  // Social Links (optional)
  social: {
    linkedin: '', // TODO: Add LinkedIn URL if available
    github: '', // TODO: Add GitHub URL if available
  },

  // SEO
  seo: {
    titleTemplate: '%s | Daiengineer',
    defaultTitle: 'Daiengineer - AI Solutions Built for Real Operations',
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Daiengineer',
    },
    twitter: {
      cardType: 'summary_large_image',
    },
  },
}

export const services = [
  {
    id: 'ai-strategy',
    title: 'AI Strategy & Roadmapping',
    shortDescription:
      'We help you identify where AI can deliver real value and create a practical implementation plan.',
    description:
      'We work with your team to understand your business context, assess AI readiness, and develop a clear roadmap for AI adoption. No hype, just practical recommendations based on your specific situation.',
    deliverables: [
      'AI opportunity assessment report',
      'Prioritized use case inventory',
      'Implementation roadmap with milestones',
      'Technology recommendations',
      'Risk and governance considerations',
    ],
    timeline: '2-4 weeks',
    forWhom:
      'Organizations exploring AI adoption or looking to optimize existing AI investments.',
    icon: 'strategy',
  },
  {
    id: 'llm-apps',
    title: 'LLM Apps & Agents',
    shortDescription:
      'We design and build intelligent applications powered by large language models.',
    description:
      'From RAG-powered knowledge assistants to autonomous agents with tool-use capabilities, we help you harness the power of LLMs for practical business applications. We focus on reliability, safety, and maintainability.',
    deliverables: [
      'Custom LLM application development',
      'RAG system implementation',
      'Agent workflow design and deployment',
      'Integration with existing systems',
      'Documentation and training materials',
    ],
    timeline: '4-12 weeks depending on complexity',
    forWhom:
      'Teams looking to build AI-powered applications, chatbots, or automated workflows.',
    icon: 'llm',
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering & MLOps',
    shortDescription:
      'We build the data infrastructure that makes AI systems reliable and scalable.',
    description:
      'Good AI starts with good data. We help you design and implement data pipelines, feature stores, and MLOps practices that enable your AI initiatives to succeed and scale.',
    deliverables: [
      'Data pipeline architecture and implementation',
      'Feature engineering and feature stores',
      'Model deployment and monitoring setup',
      'CI/CD for ML workflows',
      'Performance optimization',
    ],
    timeline: '4-8 weeks',
    forWhom:
      'Organizations needing robust data infrastructure for AI/ML workloads.',
    icon: 'data',
  },
  {
    id: 'responsible-ai',
    title: 'Responsible AI & Governance',
    shortDescription:
      'We help you implement AI responsibly with proper oversight, explainability, and risk management.',
    description:
      'AI systems require careful governance. We help you establish frameworks for explainability, bias detection, risk assessment, and ongoing monitoring to ensure your AI implementations are ethical and compliant.',
    deliverables: [
      'AI governance framework',
      'Model documentation standards',
      'Explainability and interpretability tooling',
      'Bias and fairness assessment',
      'Monitoring and alerting setup',
    ],
    timeline: '3-6 weeks',
    forWhom:
      'Organizations in regulated industries or those prioritizing ethical AI practices.',
    icon: 'governance',
  },
]

export const pricingModels = [
  {
    id: 'discovery',
    name: 'Discovery Sprint',
    description:
      'A focused engagement to explore AI opportunities, validate ideas, and create a clear plan forward.',
    duration: '2-4 weeks',
    priceRange: '€5,000 - €15,000',
    includes: [
      'Stakeholder interviews and workshops',
      'Technical assessment',
      'Opportunity prioritization',
      'Implementation roadmap',
      'Executive summary and recommendations',
    ],
    notIncludes: [
      'Production code development',
      'System integration',
      'Ongoing support',
    ],
    idealFor:
      'Organizations at the beginning of their AI journey or exploring new use cases.',
  },
  {
    id: 'build',
    name: 'Build',
    description:
      'End-to-end development of AI solutions, from design through deployment.',
    duration: '6-16 weeks',
    priceRange: '€20,000 - €100,000+',
    includes: [
      'Solution architecture and design',
      'Development and testing',
      'Integration with existing systems',
      'Deployment to production',
      'Documentation and knowledge transfer',
      '30 days post-launch support',
    ],
    notIncludes: [
      'Ongoing maintenance (available as Retainer)',
      'Hardware or cloud infrastructure costs',
      'Third-party API costs',
    ],
    idealFor:
      'Teams ready to build and deploy AI-powered applications or systems.',
  },
  {
    id: 'retainer',
    name: 'Retainer',
    description:
      'Ongoing support, maintenance, and advisory services for your AI systems.',
    duration: 'Monthly',
    priceRange: '€3,000 - €15,000/month',
    includes: [
      'Dedicated hours per month',
      'System monitoring and maintenance',
      'Performance optimization',
      'Feature enhancements',
      'Strategic advisory calls',
      'Priority response times',
    ],
    notIncludes: [
      'Major new feature development (quoted separately)',
      'Third-party costs',
    ],
    idealFor:
      'Organizations with production AI systems requiring ongoing care and evolution.',
  },
]

export const processSteps = [
  {
    step: 1,
    title: 'Understand',
    description:
      'We start by listening. We learn about your business, challenges, and goals to ensure we focus on what matters most.',
  },
  {
    step: 2,
    title: 'Design',
    description:
      'We create a clear solution design with defined scope, timeline, and expected outcomes. No surprises.',
  },
  {
    step: 3,
    title: 'Build',
    description:
      'We develop iteratively, keeping you informed and involved. Regular check-ins ensure we stay aligned.',
  },
  {
    step: 4,
    title: 'Deploy & Support',
    description:
      'We help you launch successfully and provide support to ensure your AI solution delivers lasting value.',
  },
]

export const trustPoints = [
  {
    title: 'Transparent Process',
    description:
      'Clear communication, honest timelines, and no hidden costs. You always know where your project stands.',
    icon: 'transparent',
  },
  {
    title: 'Data Privacy First',
    description:
      'Your data stays yours. We implement strict confidentiality measures and never use client data for other purposes.',
    icon: 'privacy',
  },
  {
    title: 'Responsible AI',
    description:
      'We build AI systems with proper safeguards, documentation, and human oversight built in from the start.',
    icon: 'responsible',
  },
  {
    title: 'Clear Terms',
    description:
      'Straightforward contracts, defined deliverables, and fair policies. We believe good partnerships start with clarity.',
    icon: 'terms',
  },
]
