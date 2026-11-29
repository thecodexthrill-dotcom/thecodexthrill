import {
  AnnouncementBarConfig,
  CompanyServiceItem,
  CaseStudyItem,
  CompanySettings,
  HeroConfig,
  HeroSlide,
  MegaMenuCategory,
  TechStackItem,
  TestimonialItem,
  VerificationRecord,
  LeadItem,
  UserProfile,
  InvitationRecord,
  AuditLogItem,
  ClientAccount,
  ProjectItem,
  TaskItem,
  NotificationItem,
  BillingInvoice,
  SupportTicket,
  BlogArticle,
  FileAsset,
  AboutContentConfig,
  OfficeHubConfig
} from '../types/company';

export const initialCompanySettings: CompanySettings = {
  companyName: 'TheCodexThrill',
  brandWordmark: 'TheCodexThrill',
  tagline: 'Build. Innovate. Deploy. Scale.',
  phone: '+91 99176 70047',
  email: 'contact@thecodexthrill.com',
  securityEmail: 'security@thecodexthrill.com',
  mathuraEmail: 'mathura.office@thecodexthrill.com',
  mathuraPhone: '+91 99176 70047',
  canonicalOrigin: 'https://thecodexthrill.com',
  address: 'Commercial Complex, Sanjay Place / MG Road, Agra, Uttar Pradesh 282002, India',
  agraAddress: 'Commercial Complex, Sanjay Place / MG Road, Agra, Uttar Pradesh 282002, India',
  mathuraAddress: 'Krishna Nagar Tech Corridor, Mathura, Uttar Pradesh 281001, India',
  workingHours: 'Mon – Sat: 9:30 AM – 7:30 PM IST',
  mathuraWorkingHours: 'Mon – Sat: 10:00 AM – 7:00 PM IST',
  responseTimeNotice: 'We respond to all technical inquiries with a preliminary architectural assessment within 2 business hours.',
  superAdminEmail: '',
  ratingScore: '4.98',
  totalReviews: '180+ Enterprise Reviews'
};

export const initialAnnouncementBar: AnnouncementBarConfig = {
  enabled: true,
  badge: 'NEXT RELEASE WINDOW',
  text: 'Q1 2026 Engineering Sprint slots open for Enterprise Web, Autonomous AI Agents & Cloud Platforms.',
  linkText: 'Configure Scope & Estimate',
  linkTab: 'estimator'
};

export const initialHeroConfig: HeroConfig = {
  badgeText: 'Engineering Software Company • Enterprise & High Growth Scale',
  primaryTitle: 'Engineering High Performance Digital Products That Scale.',
  mainTitleStart: 'Engineering High Performance',
  highlightedWord: 'Digital Products',
  mainTitleEnd: 'That Scale.',
  leadParagraph: 'We architect and build web applications, cloud backends, autonomous AI systems, and mission-critical enterprise software. Engineered with strict type safety, zero trust security, and verifiable performance.',
  subTitle: 'We architect and build web applications, cloud backends, autonomous AI systems, and mission-critical enterprise software. Engineered with strict type safety, zero trust security, and verifiable performance.',
  primaryCtaLabel: 'Initiate Project Inquiry',
  primaryCtaUrl: '/contact',
  primaryCtaText: 'Initiate Project Inquiry',
  primaryCtaTab: 'contact',
  secondaryCtaLabel: 'Explore Case Studies',
  secondaryCtaUrl: '/portfolio',
  secondaryCtaText: 'Explore Case Studies',
  secondaryCtaTab: 'portfolio',
  stats: [
    { id: '1', label: 'Production Releases', value: '180', suffix: '+' },
    { id: '2', label: 'System Uptime SLA', value: '99.99', suffix: '%' },
    { id: '3', label: 'Core Architects & Engineers', value: '50', suffix: '+' },
    { id: '4', label: 'Global Enterprise Tenants', value: '24', suffix: ' Orgs' }
  ]
};

export const initialHeroSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    title: 'TheCodexThrill Engineering Studio',
    subtitle: 'Agra Head Office & Mathura Branch Pods · Dual-Hub IT Delivery',
    status: 'published',
    order: 1,
    mediaUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'slide-2',
    title: 'High-Concurrency Distributed Cloud Architecture',
    subtitle: 'Sub-20ms edge latency, Kubernetes clusters & multi-region failover',
    status: 'published',
    order: 2,
    mediaUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'slide-3',
    title: 'Autonomous AI Agents & Multi-Model Inference Mesh',
    subtitle: 'Gemini 3.8 Live, agentic tool workflows, RAG & vector ledgers',
    status: 'published',
    order: 3,
    mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'slide-4',
    title: 'Zero-Trust Multi-Tenant Database & Cryptographic Verification',
    subtitle: 'PostgreSQL Row-Level Security with tamper-proof sign-off ledgers',
    status: 'published',
    order: 4,
    mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80'
  }
];

export const initialMegaMenuCategories: MegaMenuCategory[] = [
  {
    id: 'services',
    label: 'Engineering Services',
    description: 'Production-ready software engineering, cloud architectures, and agentic AI systems',
    featuredCard: {
      title: 'Enterprise Web & SaaS Platforms',
      desc: 'Next.js App Router, React 19, TypeScript, and microservice architectures with 99.99% uptime guarantees.',
      tag: 'FLAGSHIP CAPABILITY',
      actionText: 'Explore Engineering Services',
      actionTab: 'services'
    },
    items: [
      {
        id: 'web-apps',
        title: 'High-Performance Web Applications',
        description: 'Next.js, React 19, TypeScript with zero layout shift and sub-second page performance.',
        icon: 'Globe',
        badge: 'Popular',
        tab: 'services',
        category: 'services'
      },
      {
        id: 'enterprise-software',
        title: 'Enterprise Platforms & Microservices',
        description: 'Distributed event-driven architectures, multi-tenant databases, and high-throughput APIs.',
        icon: 'Server',
        tab: 'services',
        category: 'services'
      },
      {
        id: 'ai-agents',
        title: 'Autonomous AI Systems & Agents',
        description: 'Production LLM orchestration, structured tool execution, RAG knowledge pipelines, and self-correcting agents.',
        icon: 'Cpu',
        badge: 'GenAI 2026',
        tab: 'services',
        category: 'services'
      },
      {
        id: 'mobile-dev',
        title: 'Cross-Platform Mobile Products',
        description: 'High-performance React Native and native iOS/Android applications with offline-first synchronization.',
        icon: 'Smartphone',
        tab: 'services',
        category: 'services'
      },
      {
        id: 'cloud-devsecops',
        title: 'Mission-Critical Cloud & DevSecOps',
        description: 'Kubernetes, multi-region failover, automated CI/CD pipelines, and zero-trust security postures.',
        icon: 'Cloud',
        tab: 'services',
        category: 'services'
      },
      {
        id: 'saas-architecture',
        title: 'Turnkey SaaS Platforms',
        description: 'Subscription billing, multi-tenant RBAC, enterprise audit logs, and self-serve onboarding.',
        icon: 'Layers',
        tab: 'services',
        category: 'services'
      }
    ]
  },
  {
    id: 'solutions',
    label: 'Industry Solutions',
    description: 'Tailored technology stacks engineered for regulated, high-velocity industries',
    featuredCard: {
      title: 'Fintech & Payment Escrows',
      desc: 'PCI-DSS compliant ledgers, double-entry accounting, and instant reconciliation engines.',
      tag: 'CASE STUDY FEATURED',
      actionText: 'View Case Studies',
      actionTab: 'portfolio'
    },
    items: [
      {
        id: 'fintech-sol',
        title: 'Fintech & Digital Banking',
        description: 'Cryptographically audited transaction ledgers, fraud detection algorithms, and payment gateways.',
        icon: 'CreditCard',
        badge: 'High Security',
        tab: 'portfolio',
        category: 'solutions'
      },
      {
        id: 'health-sol',
        title: 'HealthTech & Telehealth',
        description: 'HIPAA-grade telemedicine platforms, EHR integration, and medical appointment scheduling.',
        icon: 'Activity',
        tab: 'portfolio',
        category: 'solutions'
      },
      {
        id: 'logistics-sol',
        title: 'Logistics & Global Supply Chain',
        description: 'Real-time telemetry tracking, automated dispatch routing, and customs document compliance.',
        icon: 'Truck',
        badge: 'Real-time',
        tab: 'portfolio',
        category: 'solutions'
      },
      {
        id: 'retail-sol',
        title: 'High-Load Ecommerce & Retail',
        description: 'Omnichannel inventory sync, headless storefronts, and flash-sale traffic absorption architectures.',
        icon: 'ShoppingBag',
        tab: 'portfolio',
        category: 'solutions'
      }
    ]
  },
  {
    id: 'delivery',
    label: 'Delivery Pods & Sprints',
    description: 'Flexible engagement models designed for velocity, technical precision, and accountability',
    featuredCard: {
      title: 'Autonomous Engineering Pods',
      desc: 'Dedicated cross-functional teams including Lead Architect, Senior Developers, QA, and DevOps.',
      tag: 'FAST ONBOARDING',
      actionText: 'Estimate Team Pod Cost',
      actionTab: 'estimator'
    },
    items: [
      {
        id: 'dedicated-pods',
        title: 'Dedicated Engineering Pods',
        description: 'Autonomous engineering units working in 2-week agile sprints with direct GitHub/Slack access.',
        icon: 'Users',
        badge: 'Flexible',
        tab: 'estimator',
        category: 'delivery'
      },
      {
        id: 'mvp-sprint',
        title: 'Rapid MVP Launch (4–6 Weeks)',
        description: 'Fast-track engineering to take your prototype to production with zero tech debt.',
        icon: 'Zap',
        badge: 'Rapid',
        tab: 'estimator',
        category: 'delivery'
      },
      {
        id: 'arch-audit',
        title: 'Architecture & Security Audits',
        description: 'Comprehensive code review, penetration vulnerability assessment, and scalability bottleneck identification.',
        icon: 'ShieldCheck',
        tab: 'services',
        category: 'delivery'
      },
      {
        id: 'perf-hardening',
        title: 'Performance & Latency Hardening',
        description: 'Database query optimization, edge caching strategies, and Core Web Vitals optimization.',
        icon: 'Gauge',
        tab: 'services',
        category: 'delivery'
      }
    ]
  },
  {
    id: 'governance',
    label: 'Trust & Verification',
    description: 'Tamper-proof deliverable verification, cryptographic sign-offs, and SLA governance',
    featuredCard: {
      title: 'Cryptographic Sign-Off Portal',
      desc: 'Verify authentic TheCodexThrill deliverables, release hashes, warranties, and lead architect signatures.',
      tag: 'VERIFICATION LEDGER',
      actionText: 'Launch Verification Engine',
      actionTab: 'verify'
    },
    items: [
      {
        id: 'project-verify',
        title: 'Project Deliverable Sign-Off Check',
        description: 'Enter your TCT Project Verification ID to view cryptographic sign-off and Git commit hash.',
        icon: 'FileCheck',
        badge: 'Live Tool',
        tab: 'verify',
        category: 'governance'
      },
      {
        id: 'warranty-ledger',
        title: 'Code Warranty & SLA Records',
        description: 'Inspect active software warranties, SLA uptime guarantees, and maintenance tier terms.',
        icon: 'Award',
        tab: 'verify',
        category: 'governance'
      },
      {
        id: 'sec-policy',
        title: 'Security & Vulnerability Reporting',
        description: 'Learn about our ISO/IEC-aligned secure SDLC, vulnerability disclosure policy, and safe harbors.',
        icon: 'Lock',
        tab: 'about',
        category: 'governance'
      },
      {
        id: 'client-portal-nav',
        title: 'Client Operations Portal',
        description: 'Secure workspace for customer milestone approvals, sprint deliverables, and ticket support.',
        icon: 'Terminal',
        tab: 'portal',
        category: 'governance'
      }
    ]
  }
];

export const initialServices: CompanyServiceItem[] = [
  {
    id: 'srv-1',
    title: 'High-Performance Web Applications',
    slug: 'web-applications',
    icon: 'Globe',
    category: 'Web Architecture',
    shortDesc: 'Modern Next.js and React 19 web applications built for extreme speed, accessibility, and SEO.',
    fullDesc: 'We architect and build bespoke enterprise web applications using modern full-stack TypeScript, Next.js App Router, React 19, and Tailwind CSS. Every project is engineered for sub-second LCP, zero layout shifts, and flawless responsive performance across devices.',
    features: [
      'Next.js 15+ App Router architecture',
      'TypeScript strict mode enforcement',
      'Progressive Web App (PWA) with offline capabilities',
      'Automated CI/CD with staging preview environments',
      'SEO/GEO/AEO optimized structured metadata'
    ],
    techStack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vercel / Cloudflare Edge'],
    startingPrice: '$4,500',
    turnaroundTime: '2–4 Weeks',
    isPopular: true
  },
  {
    id: 'srv-2',
    title: 'Enterprise Software & Microservices',
    slug: 'enterprise-software',
    icon: 'Server',
    category: 'Backend',
    shortDesc: 'Distributed, resilient backend architectures with multi-tenant data isolation and high throughput.',
    fullDesc: 'Our enterprise backend architectures combine robust PostgreSQL database schemas, Row Level Security (RLS) tenant isolation, Redis caching, and resilient message brokers. We design for 99.99% availability and audit-ready data governance.',
    features: [
      'Multi-tenant architecture with cryptographic isolation',
      'PostgreSQL with strict Row Level Security (RLS)',
      'High-throughput REST and GraphQL endpoints',
      'Comprehensive audit logging and role-based access control',
      'Event-driven asynchronous background job processing'
    ],
    techStack: ['Node.js', 'Go', 'PostgreSQL', 'Supabase Cloud', 'Redis', 'Docker'],
    startingPrice: '$7,500',
    turnaroundTime: '4–8 Weeks',
    isPopular: true
  },
  {
    id: 'srv-3',
    title: 'Autonomous AI Systems & Agents',
    slug: 'ai-solutions',
    icon: 'Cpu',
    category: 'GenAI',
    shortDesc: 'Production-ready LLM orchestration, agentic workflows, structured function calling, and RAG.',
    fullDesc: 'We move beyond brittle chatbot demos to deliver production-grade Autonomous AI Agents. We build deterministic multi-step workflows, tool-augmented agents, vector database retrieval (RAG), and human-in-the-loop validation dashboards.',
    features: [
      'Multi-agent orchestration and task decomposition',
      'Context-grounded RAG with hybrid semantic search',
      'Deterministic JSON schema validation for LLM outputs',
      'Self-healing workflows with automatic retry and fallback',
      'Comprehensive prompt evaluation and token cost monitoring'
    ],
    techStack: ['Python', 'Gemini 2.5 / 3.8', 'LangChain', 'FastAPI', 'pgvector', 'Claude API'],
    startingPrice: '$6,000',
    turnaroundTime: '3–6 Weeks',
    isPopular: true
  },
  {
    id: 'srv-4',
    title: 'Cross-Platform Mobile Products',
    slug: 'mobile-products',
    icon: 'Smartphone',
    category: 'Mobile',
    shortDesc: 'Native-feel iOS and Android applications with offline-first synchronization and biometric security.',
    fullDesc: 'We deliver fluid, battery-efficient mobile applications built with React Native and Flutter. From hardware sensor integration to background sync and biometric authentication, we ensure smooth App Store and Google Play submissions.',
    features: [
      'Unified codebase across iOS and Android',
      'Offline-first SQLite local caching with conflict resolution',
      'Biometric authentication (FaceID / Fingerprint)',
      'Automated Fastlane deployment pipelines',
      'Push notification orchestration with deep linking'
    ],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Swift / Kotlin', 'Expo EAS'],
    startingPrice: '$5,000',
    turnaroundTime: '4–6 Weeks'
  },
  {
    id: 'srv-5',
    title: 'Mission-Critical Cloud & DevSecOps',
    slug: 'cloud-devops',
    icon: 'Cloud',
    category: 'Infrastructure',
    shortDesc: 'Immutable Infrastructure-as-Code, Kubernetes clusters, and automated security scanning.',
    fullDesc: 'We architect secure, scalable cloud environments across AWS, Google Cloud, and Azure. With Terraform, Kubernetes, and automated zero-trust security scanners, your infrastructure scales automatically under peak load.',
    features: [
      'Infrastructure as Code (Terraform / Pulumi)',
      'Automated container build and vulnerability scanning',
      'Multi-region failover and disaster recovery automation',
      'Real-time Datadog / Prometheus observability dashboards',
      'Strict IAM least-privilege policies and secret management'
    ],
    techStack: ['AWS', 'Google Cloud', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Docker'],
    startingPrice: '$4,000',
    turnaroundTime: '2–3 Weeks'
  },
  {
    id: 'srv-6',
    title: 'Turnkey SaaS Platforms',
    slug: 'saas-platforms',
    icon: 'Layers',
    category: 'Product',
    shortDesc: 'End-to-end subscription platforms with multi-tier billing, team workspaces, and developer APIs.',
    fullDesc: 'Launch your SaaS product in weeks rather than months. We provide turnkey SaaS foundations complete with Stripe billing, tiered pricing, team invitation workflows, developer API keys, webhooks, and an administrative metrics dashboard.',
    features: [
      'Stripe Billing & customer subscription portal',
      'Tenant team invitations with expiry and token revocation',
      'Developer API keys with rate-limiting and quota tracking',
      'Granular administrative RBAC and audit logs',
      'Embedded analytics and usage-based billing'
    ],
    techStack: ['Next.js', 'PostgreSQL', 'Stripe', 'Supabase', 'Tailwind CSS', 'Redis'],
    startingPrice: '$8,000',
    turnaroundTime: '4–8 Weeks'
  }
];

export const initialCaseStudies: CaseStudyItem[] = [
  {
    id: 'cs-1',
    title: 'Global Maritime Logistics Control Plane',
    client: 'Apex Maritime Corp',
    industry: 'Logistics & Supply Chain',
    projectType: 'Web Platform',
    completionYear: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://demo.thecodexthrill.com/apex-maritime',
    demoUrl: 'https://demo.thecodexthrill.com/apex-maritime',
    summary: 'Architected an automated vessel telemetry and dispatch orchestration platform handling 45,000+ real-time container movements daily.',
    impactMetric1: '99.99%',
    impactLabel1: 'Continuous System Uptime',
    impactMetric2: '-42%',
    impactLabel2: 'Vessel Turnaround Delay',
    techStack: ['Next.js 15', 'TypeScript', 'PostgreSQL RLS', 'Go Microservices', 'Kafka', 'Docker'],
    challenge: 'Apex Maritime relied on fragmented legacy terminal databases that caused frequent communication delays, manual paperwork errors, and slow container clearing times across 14 international ports.',
    solution: 'TheCodexThrill engineered a centralized telemetry control plane with event-driven synchronization, automated customs document verification, and a sub-second dispatch console for port operators.',
    isFeatured: true
  },
  {
    id: 'cs-2',
    title: 'Multi-Tenant Escrow & Payment Engine',
    client: 'Vanguard Payment Systems',
    industry: 'Fintech & Digital Banking',
    projectType: 'SaaS Platform',
    completionYear: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://demo.thecodexthrill.com/vanguard-escrow',
    demoUrl: 'https://demo.thecodexthrill.com/vanguard-escrow',
    summary: 'Built a high-security cryptographic payment escrow platform processing $35M+ in monthly B2B cross-border transactions.',
    impactMetric1: '$35M+',
    impactLabel1: 'Monthly Processed Volume',
    impactMetric2: '0',
    impactLabel2: 'Security Breaches / Discrepancies',
    techStack: ['React 19', 'TypeScript', 'PostgreSQL RLS', 'Supabase Cloud', 'AWS KMS', 'Node.js'],
    challenge: 'Cross-border supply chain transactions required multi-sign-off escrow guarantees with strict regulatory compliance, immutable ledger history, and multi-factor authorization.',
    solution: 'We engineered an immutable double-entry escrow ledger with hardware MFA sign-offs, automated milestone disbursements, and tamper-proof verification hashes for every transaction.',
    isFeatured: true
  },
  {
    id: 'cs-3',
    title: 'Autonomous Clinical Telehealth Cloud',
    client: 'BioSync Health Networks',
    industry: 'HealthTech & Medicine',
    projectType: 'Web Platform',
    completionYear: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://demo.thecodexthrill.com/biosync-health',
    demoUrl: 'https://demo.thecodexthrill.com/biosync-health',
    summary: 'Delivered a HIPAA-compliant telemedicine platform featuring real-time patient vitals monitoring and AI-assisted clinical note generation.',
    impactMetric1: '3.5x',
    impactLabel1: 'Clinician Patient Capacity',
    impactMetric2: '150k+',
    impactLabel2: 'Consultations Completed',
    techStack: ['Next.js 15', 'WebRTC', 'FastAPI', 'Gemini AI API', 'PostgreSQL', 'Tailwind CSS'],
    challenge: 'Doctors were spending up to 3 hours per day on administrative documentation, causing physician burnout and limiting patient booking availability.',
    solution: 'TheCodexThrill developed an end-to-end encrypted video consultation platform with real-time audio transcription and structured clinical note generation with doctor review sign-offs.',
    isFeatured: true
  },
  {
    id: 'cs-4',
    title: 'PulseHealth iOS & Android Telemedicine App',
    client: 'PulseHealth Mobility Corp',
    industry: 'Mobile Health & Diagnostics',
    projectType: 'Mobile App',
    completionYear: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://demo.thecodexthrill.com/pulsehealth-app',
    demoUrl: 'https://demo.thecodexthrill.com/pulsehealth-app',
    summary: 'Native-feel cross-platform mobile application for real-time doctor appointments, prescription storage, and biometric secure health vaults.',
    impactMetric1: '4.9★',
    impactLabel1: 'App Store Rating',
    impactMetric2: '80k+',
    impactLabel2: 'Active Patient Accounts',
    techStack: ['React Native', 'Expo EAS', 'TypeScript', 'WebRTC', 'Firebase', 'SQLite'],
    challenge: 'Patients struggled with clunky booking interfaces and high latency during remote video calls on weak cellular networks.',
    solution: 'Engineered an adaptive WebRTC mobile app with offline-first local prescription sync, biometric FaceID login, and low-bandwidth fallback.',
    isFeatured: true
  },
  {
    id: 'cs-5',
    title: 'BharatAgri Smart Mandi & Trade Logistics',
    client: 'Agra-Mathura AgroTech Syndicate',
    industry: 'AgriTech & Regional Commerce',
    projectType: 'Mobile App',
    completionYear: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://demo.thecodexthrill.com/bharat-agri',
    demoUrl: 'https://demo.thecodexthrill.com/bharat-agri',
    summary: 'High-speed mandi marketplace and logistics platform connecting farmers and buyers across Agra, Mathura, and Western Uttar Pradesh.',
    impactMetric1: '₹18 Cr+',
    impactLabel1: 'Gross Trade Volume',
    impactMetric2: '12,500+',
    impactLabel2: 'Registered Farmers & Traders',
    techStack: ['Flutter', 'Dart', 'Node.js', 'PostgreSQL', 'Razorpay UPI', 'Redis'],
    challenge: 'Traditional agricultural markets had severe middlemen price gouging and zero digital price transparency for local crop producers.',
    solution: 'Delivered an intuitive multilingual Flutter app with real-time APMC mandi live rates, instant UPI escrow settlements, and truck booking logistics.',
    isFeatured: true
  },
  {
    id: 'cs-6',
    title: 'OmniDoc AI Autonomous Document Extraction Agent',
    client: 'Lexis Veritas Legal Tech',
    industry: 'LegalTech & Enterprise AI',
    projectType: 'AI Agent System',
    completionYear: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://demo.thecodexthrill.com/omnidoc-ai',
    demoUrl: 'https://demo.thecodexthrill.com/omnidoc-ai',
    summary: 'Autonomous agentic pipeline extracting legal clauses, liability terms, and compliance risks from 500+ page contracts in seconds.',
    impactMetric1: '99.4%',
    impactLabel1: 'Extraction Accuracy',
    impactMetric2: '10x',
    impactLabel2: 'Faster Due Diligence',
    techStack: ['Python', 'Gemini 2.5 Pro', 'LangChain', 'pgvector', 'FastAPI', 'Docker'],
    challenge: 'Legal teams were losing hundreds of billable hours manually cross-referencing multi-jurisdictional compliance clauses and debt covenants.',
    solution: 'Constructed a deterministic RAG agent using hybrid semantic embeddings, JSON schema validation, and human-in-the-loop review dashboards.',
    isFeatured: true
  }
];

export const initialVerificationRecords: VerificationRecord[] = [
  {
    id: 'vr-1',
    verificationCode: 'TCT-PRJ-2026-9042',
    recipientName: 'Apex Maritime Corp',
    projectTitle: 'Global Maritime Telemetry & Control Plane v2.4',
    type: 'Project Delivery Sign-off',
    issueDate: '2026-01-15',
    validUntil: '2027-01-15',
    status: 'Valid',
    architectureStack: ['Next.js 15 App Router', 'Go Microservices', 'PostgreSQL RLS', 'Kafka', 'Docker'],
    deliverables: [
      'Full source code repository with 94.8% unit & integration test coverage',
      'Automated CI/CD deployment pipelines on AWS EKS',
      'Complete Swagger/OpenAPI documentation and system architecture manual',
      'Penetration test certification and OWASP Top 10 compliance audit'
    ],
    gitCommitHash: 'e7f89a2b1c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f',
    leadArchitect: 'Priyanshu Gautam, Principal Systems Architect',
    issuer: 'TheCodexThrill Engineering Review Board',
    cryptographicHash: '0x8f4c2e1b9a7d6f5e3c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d'
  },
  {
    id: 'vr-2',
    verificationCode: 'TCT-AUD-2026-7711',
    recipientName: 'Vanguard Payment Systems',
    projectTitle: 'Cryptographic Escrow Architecture & Security Audit',
    type: 'Architecture Audit',
    issueDate: '2026-02-04',
    validUntil: '2027-02-04',
    status: 'Valid',
    architectureStack: ['PostgreSQL RLS', 'Supabase Cloud', 'AWS KMS', 'Node.js Security Suite'],
    deliverables: [
      'Threat model analysis for cross-border fund movement',
      'PostgreSQL RLS isolation verification across 50+ enterprise tenants',
      'MFA AAL2 enforcement and TOTP factor verification audit',
      'Automated disaster recovery and data encryption at rest certification'
    ],
    gitCommitHash: '3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    leadArchitect: 'TheCodexThrill Platform Security Directorate',
    issuer: 'TheCodexThrill Security Standards Committee',
    cryptographicHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b'
  },
  {
    id: 'vr-3',
    verificationCode: 'TCT-REL-2026-4018',
    recipientName: 'BioSync Health Networks',
    projectTitle: 'Clinical Telehealth Cloud & Agent Engine Release 1.2',
    type: 'Cryptographic Release',
    issueDate: '2026-02-18',
    validUntil: '2027-02-18',
    status: 'Valid',
    architectureStack: ['Next.js 15', 'WebRTC Enclave', 'FastAPI', 'Gemini AI', 'HIPAA Shield'],
    deliverables: [
      'HIPAA compliant video stream gateway with zero server storage of audio/video',
      'Deterministic structured medical summary generation with doctor approval locks',
      'iOS & Android native client binaries with biometric access enforcement'
    ],
    gitCommitHash: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e',
    leadArchitect: 'Priyanshu Gautam, Principal Systems Architect',
    issuer: 'TheCodexThrill Engineering Review Board',
    cryptographicHash: '0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e'
  }
];

export const initialTestimonials: TestimonialItem[] = [
  {
    id: 'test-1',
    clientName: 'Marcus Sterling',
    role: 'Chief Technology Officer',
    company: 'Apex Maritime Corp',
    rating: 5,
    review: 'TheCodexThrill delivered our international telemetry platform ahead of schedule with immaculate code quality. Their architecture has operated without a single outage during peak shipping seasons.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    projectType: 'Enterprise Cloud Platform'
  },
  {
    id: 'test-2',
    clientName: 'Elena Rostova',
    role: 'VP of Product Engineering',
    company: 'Vanguard Payment Systems',
    rating: 5,
    review: 'The cryptographic verification and multi-tenant security architecture engineered by TheCodexThrill exceeded our rigorous banking compliance audits. Truly world-class engineers.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    projectType: 'Fintech Escrow Core'
  },
  {
    id: 'test-3',
    clientName: 'Dr. Aaron Vance',
    role: 'Co-Founder & Chief Medical Officer',
    company: 'BioSync Health Networks',
    rating: 5,
    review: 'Working with TheCodexThrill transformed our telehealth operations. Their autonomous agent integration cut physician note-taking time by 60%, allowing us to double daily patient consultations.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    projectType: 'Autonomous AI Telehealth'
  }
];

export const initialTechStack: TechStackItem[] = [
  { id: '1', name: 'Next.js 15+ App Router', category: 'Frontend', icon: 'FileCode', level: 'Core Stack', featuredInHero: true },
  { id: '2', name: 'React 19 & TypeScript', category: 'Frontend', icon: 'Code', level: 'Strict Mode', featuredInHero: true },
  { id: '3', name: 'Tailwind CSS', category: 'Frontend', icon: 'Palette', level: 'Design System', featuredInHero: true },
  { id: '4', name: 'PostgreSQL & RLS', category: 'Database', icon: 'Database', level: 'Multi-Tenant', featuredInHero: true },
  { id: '5', name: 'Supabase Cloud', category: 'Backend', icon: 'Shield', level: 'Auth & Storage', featuredInHero: true },
  { id: '6', name: 'Node.js & Go Microservices', category: 'Backend', icon: 'Server', level: 'High Throughput', featuredInHero: true },
  { id: '7', name: 'Gemini & Claude Agents', category: 'AI / Agents', icon: 'Cpu', level: 'Autonomous Sprints', featuredInHero: true },
  { id: '8', name: 'Kubernetes & Docker', category: 'Cloud & DevOps', icon: 'Box', level: 'Orchestration', featuredInHero: true },
  { id: '9', name: 'Terraform & AWS KMS', category: 'Cloud & DevOps', icon: 'Lock', level: 'Zero Trust', featuredInHero: false },
  { id: '10', name: 'React Native & Flutter', category: 'Mobile', icon: 'Smartphone', level: 'Cross-Platform', featuredInHero: false }
];

export const initialLeads: LeadItem[] = [];

export const initialClients: ClientAccount[] = [];

export const initialProjects: ProjectItem[] = [];

export const initialTasks: TaskItem[] = [];

export const initialNotifications: NotificationItem[] = [];

export const initialInvoices: BillingInvoice[] = [];

export const initialSupportTickets: SupportTicket[] = [];

export const initialBlogArticles: BlogArticle[] = [];

export const initialFiles: FileAsset[] = [];

export const initialUsers: UserProfile[] = [];

export const initialInvitations: InvitationRecord[] = [];

export const initialAuditLogs: AuditLogItem[] = [];

export const initialOfficeHubConfig: OfficeHubConfig = {
  sectionBadge: 'Strategic Regional Infrastructure',
  sectionTitle: 'Our Offices: Agra Head Office & Mathura Branch',
  sectionDesc: 'Serving clients with direct in-person availability and dedicated engineering desks across two premier hubs in Uttar Pradesh.',
  // Agra Global Head Office
  agraBadge: 'GLOBAL HEAD OFFICE',
  agraTitle: 'Head Office — Agra',
  agraSubtitle: 'Corporate Headquarters & Enterprise Architecture Center',
  agraDesc: 'Located in the commercial nerve center of Agra, our Head Office directs enterprise architecture, large-scale full-stack development, cloud security governance, and domestic & international client partnerships.',
  agraAddress: 'Sanjay Place Commercial Hub, Agra, Uttar Pradesh 282002, India',
  agraPhone: '+91 91490 62452',
  agraEmail: 'priyanshugautamji0001@gmail.com',
  agraHours: 'Mon – Sat: 9:30 AM – 7:30 PM IST',
  agraTags: ['Enterprise Cloud Systems', 'Large-Scale Web Platforms', 'Executive Strategy & SLA'],
  // Mathura Regional Branch & AI Lab
  mathuraBadge: 'REGIONAL BRANCH & AI LAB',
  mathuraTitle: 'Branch Office — Mathura',
  mathuraSubtitle: 'High-Tech Product Development & AI Innovation Lab',
  mathuraDesc: 'Situated in the vibrant cultural & tech corridor of Mathura, our branch office serves as our specialized innovation lab for autonomous AI agents, mobile applications, modern frontend experiences, and rapid agile development sprints.',
  mathuraAddress: 'Krishna Nagar Tech Corridor, Mathura, Uttar Pradesh 281001, India',
  mathuraPhone: '+91 91490 62452',
  mathuraEmail: 'mathura.office@thecodexthrill.com',
  mathuraHours: 'Mon – Sat: 10:00 AM – 7:00 PM IST',
  mathuraTags: ['Autonomous AI Workflows', 'Mobile Apps (iOS & Android)', 'Agile Product Sprints']
};

export const initialAboutContent: AboutContentConfig = {
  badge: 'PREMIER SOFTWARE & IT COMPANY • AGRA & MATHURA',
  headline: 'About TheCodexThrill',
  subheadline: 'The Undisputed Best Software & IT Company of Agra and Mathura — Engineering World-Class Web, Mobile, Cloud, & AI Systems',
  missionStatement: 'TheCodexThrill is the leading software development and IT solutions company based in Agra (Head Office) and Mathura (Branch Office). We engineer high-performance web platforms, enterprise software, cross-platform mobile apps, and autonomous AI systems for local industry leaders and international enterprises.',
  offices: initialOfficeHubConfig,
  pillars: [
    {
      id: 'pil-1',
      title: 'Enterprise Security & Modern Architecture',
      desc: 'Every digital product is built with strict type safety, end-to-end data encryption, and industry-standard security protocols designed to safeguard critical business assets.',
      iconName: 'ShieldCheck'
    },
    {
      id: 'pil-2',
      title: 'Transparent Deliverables & Code Quality',
      desc: 'We uphold world-class development standards with clean codebase architecture, comprehensive automated testing, and verifiable milestones for complete client peace of mind.',
      iconName: 'Terminal'
    },
    {
      id: 'pil-3',
      title: 'Autonomous AI Agents & Intelligent Systems',
      desc: 'We pioneer modern AI workflows, fine-tuned LLM agents, and retrieval-augmented systems (RAG) that automate complex operations and boost business efficiency.',
      iconName: 'Cpu'
    },
    {
      id: 'pil-4',
      title: 'High-Concurrency Cloud & Database Engineering',
      desc: 'Scalable PostgreSQL, microservices, and serverless architectures engineered for multi-tenant isolation, sub-second responses, and 99.99% system uptime.',
      iconName: 'Layers'
    },
    {
      id: 'pil-5',
      title: 'Sub-Second Cloud Performance',
      desc: 'Architected with modern Next.js and React 19, edge caching, and optimized serverless compute, achieving 0.000 CLS and blazing-fast load times across mobile and desktop.',
      iconName: 'Server'
    },
    {
      id: 'pil-6',
      title: '6-Month Active Code Warranty',
      desc: 'Every deliverable includes our industry-leading 6-month SLA warranty covering maintenance, bug fixes, and continuous performance optimization at zero additional cost.',
      iconName: 'FileCheck'
    }
  ],
  leaders: [
    {
      id: 'lead-1',
      name: 'Priyanshu Gautam',
      role: 'Founder & Chief Systems Architect',
      email: 'contact@thecodexthrill.com',
      badge: 'Executive Leadership',
      bio: 'Directs platform architecture, core engineering innovations, and enterprise AI agent systems at TheCodexThrill with a vision to build Western UP into a premier tech corridor.'
    },
    {
      id: 'lead-2',
      name: 'Subhesh Gautam',
      role: 'Head of Client Relations & Strategic Growth',
      email: 'contact@thecodexthrill.com',
      badge: 'Strategic Growth',
      bio: 'Oversees client partnerships, strategic accounts, and enterprise delivery assurance across Agra, Mathura, and global client portfolios.'
    },
    {
      id: 'lead-3',
      name: 'Elena Rostova',
      role: 'VP of Delivery & Project Engineering',
      email: 'contact@thecodexthrill.com',
      badge: 'Delivery Operations',
      bio: 'Manages rapid 2-week engineering sprints, automated CI/CD deployment pipelines, and quality assurance frameworks across all deliverables.'
    },
    {
      id: 'lead-4',
      name: 'Marcus Sterling',
      role: 'Enterprise Solutions Advisor',
      email: 'contact@thecodexthrill.com',
      badge: 'Technical Advisory',
      bio: 'Advises on international enterprise architectures, high-throughput microservices, and multi-region cloud infrastructures.'
    }
  ],
  compliance: [
    { id: 'comp-1', name: 'SOC-2 Type II Invariant', status: 'Compliant Architecture', detail: 'Zero plain-text credential storage and automated audit trails.' },
    { id: 'comp-2', name: 'HIPAA & Telehealth RLS', status: 'Isolated PHI Schemas', detail: 'End-to-end encryption for healthcare and clinical consulting.' },
    { id: 'comp-3', name: 'ISO/IEC 27001 Ready', status: 'Verified Controls', detail: 'Rigorous key rotation and cloud infrastructure hardening.' },
    { id: 'comp-4', name: 'GDPR / DPDP Compliance', status: 'Data Sovereignty', detail: 'Cryptographic anonymization and right-to-erasure workflows.' }
  ]
};
