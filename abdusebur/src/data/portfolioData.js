import projectCommerceImg from '../assets/project-commerce.jpg'
import projectFintechImg from '../assets/project-fintech.jpg'
import projectLogisticsImg from '../assets/project-logistics.jpg'
import projectSystemsImg from '../assets/project-systems.jpg'

/**
 * ============================================================================
 *  PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *  Edit this single file to update Abdusebur's entire portfolio:
 *  - Name, role, location, availability, headline, bio, stats, links
 *  - Optional real portrait image (import from ../assets/portrait.jpg)
 *  - Projects (detail modal, case study, metrics, stack, links, cover art)
 *  - Services & Technical Stack
 *  - Experience & Education timeline
 *  - Contact form endpoint (Formspree / custom API) or mailto fallback
 *
 *  Placeholder copy is marked cleanly so you can swap it in minutes.
 * ============================================================================
 */

export const portfolioData = {
  profile: {
    brandMark: 'Abdusebur',
    monogram: 'AB',
    fullName: 'Abdusebur',
    role: 'Software & Web Developer',
    tagline: 'Full-Stack Engineering · UI Systems · Scalable APIs',
    location: 'Addis Ababa, Ethiopia',
    timezone: 'Africa/Addis_Ababa',
    availability: {
      available: true,
      label: 'Available for select projects',
      year: 'Q1 2027',
    },
    hero: {
      eyebrow: 'Software & Web Developer',
      headlineLead: 'Engineering digital products',
      headlineItalic: 'built to endure',
      headlineTrail: 'and crafted to feel effortless.',
      subcopy:
        'I partner with founders, product teams, and studios to architect fast web applications, resilient backend systems, and interfaces with lasting editorial clarity.',
      primaryCta: 'View Selected Work',
      secondaryCta: 'Start a Conversation',
    },
    about: {
      sectionLabel: 'About',
      headingLead: 'Code with architectural restraint and',
      headingItalic: 'product intuition.',
      /**
       * To use Abdusebur's real portrait:
       * 1. Place the photo at `src/assets/abdusebur.jpg`
       * 2. Add `import portraitImg from '../assets/abdusebur.jpg'` at top
       * 3. Set `portraitImage: portraitImg`
       */
      portraitImage: null,
      portraitCaption: 'Abdusebur — Software & Web Developer',
      paragraphs: [
        'I am a software and web developer focused on the intersection of clean systems architecture and thoughtful user experience. Over the past five years, I have helped teams turn ambiguous product specs into reliable, high-performing applications shipped to real users.',
        'Whether designing a component library in React and TypeScript, tuning a PostgreSQL query path under heavy load, or owning a full-stack build from database schema to deployment pipeline, I favor clarity, maintainability, and measurable outcomes over hype.',
      ],
      principles: [
        {
          title: 'Clarity over cleverness',
          detail: 'Readable architecture and explicit data flows that teams enjoy inheriting.',
        },
        {
          title: 'Performance by default',
          detail: 'Lean bundles, deliberate caching, and sub-second interactions on every device.',
        },
        {
          title: 'End-to-end ownership',
          detail: 'From initial interface prototyping to production monitoring and CI/CD.',
        },
      ],
      stats: [
        { value: '5+', label: 'Years building software' },
        { value: '28+', label: 'Products & systems shipped' },
        { value: '99.9%', label: 'Target uptime mindset' },
        { value: '14', label: 'Happy clients & teams' },
      ],
    },
    email: 'hello@abdusebur.dev',
    resumeUrl: '#contact', // Replace with '/resume.pdf' or Google Drive / URL
    socials: [
      { label: 'GitHub', handle: '@abdusebur', url: 'https://github.com/' },
      { label: 'LinkedIn', handle: '/in/abdusebur', url: 'https://linkedin.com/' },
      { label: 'X / Twitter', handle: '@abdusebur', url: 'https://x.com/' },
      { label: 'Telegram', handle: '@abdusebur', url: 'https://t.me/' },
    ],
  },

  /**
   * Projects shown in Selected Work.
   * `coverKey` maps to bespoke artwork in `src/Components/ProjectArtwork.jsx`.
   * Replace `coverImage` with an imported image (`import img from '../assets/...'`)
   * whenever you want to display a custom screenshot or generated visual.
   */
  projects: [
    {
      id: 'kinetix-treasury',
      index: '01',
      title: 'Kinetix Treasury',
      subtitle: 'Real-time multi-currency cash flow & reconciliation platform',
      category: 'Full-Stack',
      year: '2026',
      client: 'Kinetix Financial Labs',
      role: 'Lead Full-Stack Developer',
      duration: '14 Weeks',
      coverKey: 'fintech',
      coverImage: projectFintechImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A unified financial workspace enabling growing businesses to track multi-currency balances, forecast 90-day runway, and automate bank reconciliation.',
      challenge:
        'Finance teams relied on fragmented spreadsheets across four regional banks, causing delayed close cycles and frequent manual reconciliation errors.',
      solution:
        'Engineered an event-driven ingestion pipeline feeding a PostgreSQL ledger with strict idempotency guarantees, paired with a responsive React dashboard featuring instant filtering and keyboard-first workflows.',
      highlights: [
        'Automated matching engine reconciling 94% of incoming transactions without manual intervention',
        'Role-based access control, immutable audit trails, and encrypted webhook verification',
        'Virtualized ledger views rendering 50,000+ rows smoothly at 60fps',
      ],
      metrics: [
        { value: '68%', label: 'Faster monthly close' },
        { value: '<120ms', label: 'Median API latency' },
        { value: '$14M+', label: 'Monthly volume tracked' },
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
      featured: true,
    },
    {
      id: 'meridian-freight',
      index: '02',
      title: 'Meridian Freight',
      subtitle: 'Live corridor routing & fleet dispatch control system',
      category: 'Full-Stack',
      year: '2026',
      client: 'Meridian Logistics Group',
      role: 'Full-Stack Engineer',
      duration: '12 Weeks',
      coverKey: 'logistics',
      coverImage: projectLogisticsImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'An operational dispatch console connecting regional warehouse hubs, live vehicle telemetry, and automated shipment milestone notifications.',
      challenge:
        'Dispatchers lacked a single live view of corridor bottlenecks and depended on phone calls for shipment handoffs, driving unpredictable delivery windows.',
      solution:
        'Built a WebSocket-backed dispatch board with resilient offline-first driver check-ins, automated delay alerts, and clean route-cost comparisons.',
      highlights: [
        'Real-time shipment timeline synced across web ops console and low-bandwidth mobile views',
        'Smart alert rules escalating stalled corridors and customs delays automatically',
        'Exportable manifest PDFs and SLA performance summaries for enterprise shippers',
      ],
      metrics: [
        { value: '31%', label: 'Drop in missed ETAs' },
        { value: '420+', label: 'Active fleet units' },
        { value: '99.94%', label: 'Sync reliability' },
      ],
      stack: ['React', 'Next.js', 'Express', 'PostgreSQL', 'WebSockets', 'AWS'],
      featured: true,
    },
    {
      id: 'atelier-ui',
      index: '03',
      title: 'Atelier Commerce & UI',
      subtitle: 'Headless storefront & multi-brand component system',
      category: 'Frontend',
      year: '2025',
      client: 'Atelier Collective',
      role: 'Senior Frontend Developer',
      duration: '9 Weeks',
      coverKey: 'commerce',
      coverImage: projectCommerceImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A bespoke editorial e-commerce architecture paired with an accessible, token-driven React component library shared across three sister brands.',
      challenge:
        'Slow legacy storefront templates hurt mobile conversion and made every seasonal campaign require weeks of duplicated front-end work.',
      solution:
        'Architected a modular design system with strict WCAG AA contrast, zero-layout-shift media loading, instant client-side cart state, and clean CMS-driven landing blocks.',
      highlights: [
        '42 accessible, documented UI primitives with keyboard navigation and RTL readiness',
        'Editorial lookbook sections with smooth hardware-accelerated transitions',
        'Edge-cached catalog pages and optimistic checkout updates',
      ],
      metrics: [
        { value: '98', label: 'Lighthouse Performance' },
        { value: '+24%', label: 'Mobile checkout lift' },
        { value: '3×', label: 'Faster campaign launch' },
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Storybook', 'CSS Modules', 'Cloudflare'],
      featured: true,
    },
    {
      id: 'pulsegrid-ops',
      index: '04',
      title: 'PulseGrid Observability',
      subtitle: 'Lightweight API tracing & uptime monitor for engineering teams',
      category: 'Systems',
      year: '2025',
      client: 'Internal / Open Source',
      role: 'Creator & Architect',
      duration: '10 Weeks',
      coverKey: 'systems',
      coverImage: projectSystemsImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A self-hostable observability platform providing request latency histograms, structured log search, and multi-region health checks with minimal overhead.',
      challenge:
        'Small engineering teams needed dependable API visibility without paying steep per-seat enterprise observability pricing.',
      solution:
        'Designed a compact ingestion service with batched writes, rolling time-series aggregation, and a calm dark interface built for incident triage at 2 AM.',
      highlights: [
        'Sub-second search across structured request traces and error fingerprints',
        'Single-command Docker Compose deployment for effortless self-hosting',
        'Configurable webhook, email, and Telegram alerting with smart deduplication',
      ],
      metrics: [
        { value: '18k/s', label: 'Events ingested' },
        { value: '45MB', label: 'Collector memory' },
        { value: '620+', label: 'GitHub stars (placeholder)' },
      ],
      stack: ['Go', 'React', 'ClickHouse', 'Docker', 'Nginx', 'GitHub Actions'],
      featured: true,
    },
    {
      id: 'sable-booking',
      index: '05',
      title: 'Sable Studio Booking',
      subtitle: 'Editorial scheduling, deposits & client portal for creatives',
      category: 'Frontend',
      year: '2024',
      client: 'Sable Creative Spaces',
      role: 'Lead Developer',
      duration: '6 Weeks',
      coverKey: 'commerce',
      coverImage: null,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A streamlined studio booking experience combining visual room calendars, instant deposit checkout, and automated prep reminders.',
      challenge:
        'Manual DM and spreadsheet bookings caused double-booked slots and inconsistent deposit collection.',
      solution:
        'Delivered an intuitive calendar-first interface integrated with timezone-safe slot locking and automated confirmation emails.',
      highlights: [
        'Optimistic slot holding preventing concurrent double bookings',
        'Self-serve client rescheduling portal with policy enforcement',
        'Clean mobile-first flow converting 80% of inquiries on phones',
      ],
      metrics: [
        { value: '0', label: 'Double bookings' },
        { value: '2.1×', label: 'Online booking share' },
        { value: '1.1s', label: 'First contentful paint' },
      ],
      stack: ['React', 'Tailwind CSS', 'Node.js', 'Prisma', 'PostgreSQL'],
      featured: false,
    },
    {
      id: 'verve-api-kit',
      index: '06',
      title: 'Verve Auth & API Core',
      subtitle: 'Production starter kit for multi-tenant SaaS backends',
      category: 'Systems',
      year: '2024',
      client: 'Client Accelerator',
      role: 'Backend Architect',
      duration: '5 Weeks',
      coverKey: 'systems',
      coverImage: null,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A battle-tested backend foundation featuring tenant isolation, OAuth/JWT rotation, rate limiting, and automated OpenAPI specs.',
      challenge:
        'Early-stage teams repeatedly spent their first month rebuilding auth, permissions, and billing webhooks before shipping core features.',
      solution:
        'Packaged clean modular services with strict integration tests, structured logging, and reproducible local development containers.',
      highlights: [
        'Zero-downtime migration workflows and seeded staging environments',
        'Fine-grained RBAC guards and sliding-window API rate limits',
        'End-to-end typed client SDK generated directly from OpenAPI schema',
      ],
      metrics: [
        { value: '3 wks', label: 'Saved per launch' },
        { value: '96%', label: 'Core test coverage' },
        { value: '5', label: 'Apps powered' },
      ],
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Playwright'],
      featured: false,
    },
  ],

  services: [
    {
      number: '01',
      title: 'Full-Stack Web Applications',
      summary:
        'End-to-end product engineering from data modeling and API design through polished, responsive user interfaces ready for production traffic.',
      deliverables: ['MVPs & SaaS platforms', 'Admin & ops dashboards', 'Auth, RBAC & payments'],
    },
    {
      number: '02',
      title: 'Frontend Architecture & UI Systems',
      summary:
        'Fast, accessible, and deeply crafted interfaces built with React and modern CSS—plus reusable component libraries that keep product teams aligned.',
      deliverables: ['Design-system tokens', 'Interactive web apps', 'Motion & responsive polish'],
    },
    {
      number: '03',
      title: 'APIs, Databases & Cloud Delivery',
      summary:
        'Reliable backend services, relational schema design, third-party integrations, and automated deployment pipelines built to scale predictably.',
      deliverables: ['REST & GraphQL APIs', 'PostgreSQL optimization', 'CI/CD & containerization'],
    },
    {
      number: '04',
      title: 'Performance Audits & Modernization',
      summary:
        'Untangling slow legacy frontends and fragile codebases into lean, testable, maintainable software with measurable Core Web Vitals gains.',
      deliverables: ['Bundle & render tuning', 'TypeScript migrations', 'Codebase refactoring'],
    },
  ],

  skillGroups: [
    {
      category: 'Frontend',
      items: ['React 19', 'TypeScript', 'Next.js', 'JavaScript (ES2024)', 'HTML5 / Semantic Markup', 'CSS / Design Systems', 'Vite', 'Framer Motion'],
    },
    {
      category: 'Backend & Data',
      items: ['Node.js', 'Express', 'Go', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma / SQL'],
    },
    {
      category: 'Infrastructure & Tools',
      items: ['Git & GitHub Actions', 'Docker', 'AWS', 'Linux / Nginx', 'Cloudflare', 'Playwright / Vitest', 'REST & WebSockets', 'OpenAPI'],
    },
    {
      category: 'Craft & Collaboration',
      items: ['System Architecture', 'UI/UX Implementation', 'Accessibility (WCAG)', 'Performance Profiling', 'Technical Writing', 'Agile Delivery'],
    },
  ],

  timeline: [
    {
      id: 'exp-1',
      type: 'experience',
      period: '2024 — Present',
      role: 'Independent Software & Web Developer',
      organization: 'Self-Employed / Client Practice',
      location: 'Remote · Addis Ababa',
      summary:
        'Partnering directly with startups, agencies, and businesses to architect and ship custom web platforms, internal tooling, and high-converting marketing experiences.',
      highlights: [
        'Delivered 12+ client launches across fintech, logistics, and e-commerce with zero missed critical deadlines.',
        'Owned full product lifecycle including technical scoping, UI execution, API integration, and production support.',
      ],
    },
    {
      id: 'exp-2',
      type: 'experience',
      period: '2022 — 2024',
      role: 'Full-Stack Software Engineer',
      organization: 'BrightPath Digital Systems',
      location: 'Addis Ababa',
      summary:
        'Led frontend architecture and core backend API features for a multi-tenant B2B workflow platform serving regional enterprise customers.',
      highlights: [
        'Reduced initial page load time by 52% through code splitting, query tuning, and asset optimization.',
        'Established a shared React component library adopted across four internal web products.',
      ],
    },
    {
      id: 'exp-3',
      type: 'experience',
      period: '2021 — 2022',
      role: 'Junior Web Developer',
      organization: 'Horizon Tech Studio',
      location: 'Addis Ababa',
      summary:
        'Built responsive web interfaces, CMS integrations, and RESTful backend endpoints for SME clients across East Africa.',
      highlights: [
        'Shipped responsive production sites with clean semantic markup and cross-browser QA.',
        'Collaborated daily with UI designers to translate Figma specs into pixel-accurate components.',
      ],
    },
    {
      id: 'edu-1',
      type: 'education',
      period: '2018 — 2022',
      role: 'B.Sc. in Computer Science / Software Engineering',
      organization: 'University (Replace with institution)',
      location: 'Ethiopia',
      summary:
        'Focused on algorithms, database systems, software architecture, computer networks, and distributed web engineering.',
      highlights: [
        'Senior capstone project focused on real-time collaborative web tooling with Node.js and React.',
      ],
    },
    {
      id: 'edu-2',
      type: 'education',
      period: 'Ongoing',
      role: 'Continuous Certifications & Specialization',
      organization: 'AWS · Full-Stack Architecture · Web Accessibility',
      location: 'Online',
      summary:
        'Regularly deepening expertise in cloud-native infrastructure, database internals, and accessible interface engineering.',
      highlights: [],
    },
  ],

  contact: {
    eyebrow: 'Contact',
    headingLead: 'Have an ambitious project?',
    headingItalic: "Let's build it properly.",
    description:
      'Currently booking select freelance builds, technical collaborations, and full-time engineering opportunities. I typically respond within 24 hours.',
    /**
     * Optional Formspree or custom POST endpoint.
     * Leave as `null` to run in demo confirmation mode with a direct email fallback.
     * Example: formEndpoint: 'https://formspree.io/f/yourFormId'
     */
    formEndpoint: null,
  },
}
