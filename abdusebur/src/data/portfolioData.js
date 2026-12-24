import profileImg from '../assets/profile.jpg'
import projectChatgptImg from '../assets/project-chatgpt.png'
import projectForumImg from '../assets/project-forum.png'
import projectNetflixImg from '../assets/project-netflix.png'

/**
 * ============================================================================
 *  PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *  Brand identity synced from:
 *  - Official Abdusebur Brand Sheet (Build. Innovate. Inspire.)
 *  - src/assets/abdusebur-brand-kit/abdusebur/colors.css
 *      Primary Blue: #2563EB
 *      Navy Dark:    #0B1F44
 *      Accent Blue:  #38BDF8
 *      Light:        #F8FAFC
 *
 *  Edit this single file to update Abdusebur's entire portfolio:
 *  - Bio, location, availability, links, email, resume
 *  - Optional real portrait image (import from ../assets/portrait.jpg)
 *  - Projects (detail modal, case study, metrics, stack, links, cover art)
 *  - Services & Technical Stack
 *  - Experience & Education timeline
 *  - Contact form endpoint (Formspree / custom API) or mailto fallback
 * ============================================================================
 */

export const portfolioData = {
  brand: {
    name: 'Abdusebur',
    subtitle: 'Portfolio · Developer · Innovator',
    motto: 'Build. Innovate. Inspire.',
    colors: [
      { name: 'Primary Blue', hex: '#2563EB' },
      { name: 'Navy Dark', hex: '#0B1F44' },
      { name: 'Accent Blue', hex: '#38BDF8' },
      { name: 'Light', hex: '#F8FAFC' },
    ],
  },

  profile: {
    brandMark: 'Abdusebur',
    monogram: 'A',
    fullName: 'Abdusebur',
    role: 'Developer · Innovator',
    tagline: 'Portfolio · Developer · Innovator',
    motto: 'Build. Innovate. Inspire.',
    location: 'Addis Ababa, Ethiopia',
    timezone: 'Africa/Addis_Ababa',
    availability: {
      available: true,
      label: 'Available for select projects',
      year: 'Q1 2027',
    },
    hero: {
      eyebrow: 'Portfolio · Developer · Innovator',
      headlineLead: 'Build.',
      headlineAccent: 'Innovate.',
      headlineTrail: 'Inspire.',
      subcopy:
        'Crafting fast web applications, scalable backend systems, and refined digital experiences that turn bold ideas into lasting software.',
      primaryCta: 'View Projects',
      secondaryCta: 'Start a Conversation',
    },
    about: {
      sectionLabel: 'About',
      headingLead: 'Engineering with precision and',
      headingAccent: 'purposeful innovation.',
      /**
       * To add Abdusebur's real profile photo:
       * 1. Save the image to `abdusebur/src/assets/profile.jpg` (or .png / .webp)
       * 2. Uncomment the import below (or add it at the top of this file):
       *    import profileImg from '../assets/profile.jpg'
       * 3. Set `portraitImage: profileImg`
       */
      portraitImage: profileImg,
      portraitCaption: 'Abdusebur — Developer · Innovator',
      paragraphs: [
        'I am a software and web developer focused on the intersection of clean systems architecture and thoughtful user experience. Guided by the motto Build. Innovate. Inspire., I help teams turn ambitious ideas into reliable, high-performing products shipped to real users.',
        'Whether building a component library in React, designing a scalable backend API, or tuning database performance under load, I prioritize clarity, maintainability, and measurable outcomes.',
      ],
      principles: [
        {
          title: 'Build cleanly',
          detail: 'Readable architecture and explicit data flows that teams enjoy inheriting.',
        },
        {
          title: 'Innovate purposefully',
          detail: 'Modern tooling and smart automation focused strictly on solving real problems.',
        },
        {
          title: 'Inspire through craft',
          detail: 'Responsive speed, sharp visual hierarchy, and reliable end-to-end execution.',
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
    resumeUrl: '#contact', // Replace with '/resume.pdf' or Google Drive URL
    socials: [
      { label: 'GitHub', handle: '@abdusebur', url: 'https://github.com/' },
      { label: 'LinkedIn', handle: '/in/abdusebur', url: 'https://linkedin.com/' },
      { label: 'X / Twitter', handle: '@abdusebur', url: 'https://x.com/' },
      { label: 'Telegram', handle: '@abdusebur', url: 'https://t.me/' },
    ],
  },

  /**
   * Projects shown in the Projects section.
   * Replace liveUrl / repoUrl with the deployed URLs and GitHub repositories.
   */
  projects: [
    {
      id: 'evangadi-forum',
      index: '01',
      title: 'AI powered EvangadiForum',
      subtitle:
        'A full-stack developer Q&A community platform enabling authenticated users to ask technical questions, post answers, and browse discussions.',
      category: 'Full-Stack',
      year: '2026',
      client: 'Community Platform',
      role: 'Full-Stack Developer',
      duration: 'Featured Build',
      coverKey: 'fintech',
      coverImage: projectForumImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A full-stack developer Q&A community platform enabling authenticated users to ask technical questions, post answers, and browse discussions — enhanced with AI-assisted workflows.',
      challenge:
        'Developers needed a structured, distraction-free space to ask technical questions, share verified solutions, and search prior discussions without losing thread context.',
      solution:
        'Built an authenticated React frontend connected to a Node.js and Express REST API backed by a relational MySQL schema for users, questions, and answers.',
      highlights: [
        'JWT-based authentication guarding question creation and answer submission',
        'Structured relational MySQL tables linking developers, threads, and responses',
        'Clean REST API powering real-time browsing, filtering, and thread detail views',
      ],
      metrics: [
        { value: 'Full-Stack', label: 'Architecture' },
        { value: 'MySQL', label: 'Relational storage' },
        { value: 'AI + Q&A', label: 'Core experience' },
      ],
      stack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
      featured: true,
    },
    {
      id: 'chatgpt-ai-web-app',
      index: '02',
      title: 'ChatGPT AI Web App',
      subtitle:
        'An AI-powered conversational web application built to deliver prompt-based assistance through a clean chat interface and backend API integration.',
      category: 'Full-Stack',
      year: '2026',
      client: 'Personal / Client Build',
      role: 'Full-Stack Developer',
      duration: 'Featured Build',
      coverKey: 'systems',
      coverImage: projectChatgptImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'An AI-powered conversational web application built to deliver prompt-based assistance through a clean chat interface and backend API integration.',
      challenge:
        'Delivering fast, intuitive AI assistance requires a distraction-free chat experience while keeping API keys, prompt formatting, and conversation data safely handled server-side.',
      solution:
        'Paired a responsive React chat interface with a dedicated Node.js and Express backend exchanging structured JSON payloads via REST APIs and storing conversations in MySQL.',
      highlights: [
        'Clean prompt-and-response chat UI optimized for desktop and mobile reading',
        'Secure backend API proxy managing JSON requests and error handling gracefully',
        'MySQL persistence for structured conversation history and user sessions',
      ],
      metrics: [
        { value: 'REST + JSON', label: 'API layer' },
        { value: 'MySQL', label: 'Persistence' },
        { value: 'AI Chat', label: 'Interface' },
      ],
      stack: ['React', 'Node.js', 'Express', 'REST API', 'JSON', 'MySQL'],
      featured: true,
    },
    {
      id: 'netflix-streaming-build',
      index: '03',
      title: 'Netflix Streaming Build',
      subtitle:
        'An entertainment-platform build showcasing dynamic media discovery, responsive poster rows, and modern streaming-style interfaces.',
      category: 'Frontend',
      year: '2025',
      client: 'Frontend Showcase',
      role: 'Frontend Developer',
      duration: 'Featured Build',
      coverKey: 'commerce',
      coverImage: projectNetflixImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'An entertainment-platform build showcasing dynamic media discovery, responsive poster rows, and modern streaming-style interfaces.',
      challenge:
        'Recreating a cinematic streaming browsing experience demands smooth horizontal rows, dynamic remote catalog loading, and crisp layout responsiveness across every screen size.',
      solution:
        'Developed a component-driven React interface consuming live JSON catalog endpoints via REST APIs, styled with custom CSS for dark hero banners and scrollable poster collections.',
      highlights: [
        'Dynamic hero showcase pulling featured media metadata from REST API endpoints',
        'Horizontally scrollable, responsive poster rows grouped by genre and category',
        'Clean CSS hover states and mobile-ready layout across phones, tablets, and desktops',
      ],
      metrics: [
        { value: 'REST + JSON', label: 'Media feed' },
        { value: 'Responsive', label: 'Poster rows' },
        { value: 'React UI', label: 'Architecture' },
      ],
      stack: ['React', 'JavaScript', 'CSS', 'REST API', 'JSON'],
      featured: true,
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
      category: 'Frontend Development',
      description: 'Building responsive, interactive, and accessible user interfaces.',
      items: [
        'HTML',
        'CSS',
        'Bootstrap',
        'JavaScript',
        'React',
        'Next.js',
        'JSX',
        'jQuery',
        'JSON',
      ],
    },
    {
      category: 'Backend Development',
      description: 'Developing application logic, APIs, and server-side functionality.',
      items: [
        'Node.js',
        'Express',
        'NestJS',
        'REST API',
        'API',
        'PHP',
        'Java',
      ],
    },
    {
      category: 'Database Management',
      description: 'Structuring, managing, and querying application data.',
      items: ['PostgreSQL', 'MongoDB', 'MySQL'],
    },
    {
      category: 'DevOps & Cloud Engineering',
      description:
        'Understanding deployment workflows, infrastructure, automation, and application delivery.',
      items: [
        'Git & GitHub',
        'Linux',
        'Docker',
        'CI/CD Pipelines',
        'GitHub Actions',
        'Cloud Deployment',
        'Server Management',
        'Nginx',
        'Environment Configuration',
        'Monitoring',
      ],
    },
  ],

  timeline: [
    {
      id: 'exp-evangadi',
      type: 'experience',
      period: '6 Months',
      role: 'AI-Powered Full-Stack Web App Development (6 Months)',
      organization: 'Evangadi Tech',
      location: 'Intensive Bootcamp',
      summary:
        'Intensive hands-on engineering training covering frontend development, Node.js/Express REST APIs, relational/NoSQL databases, and AI-powered web workflows.',
      highlights: [
        'Completed end-to-end full-stack web application projects',
        'Earned verified Evangadi Certificate upon completion',
      ],
    },
    {
      id: 'exp-1',
      type: 'experience',
      period: '2024 — Present',
      role: 'Independent Developer & Innovator',
      organization: 'Abdusebur Studio / Client Practice',
      location: 'Remote · Addis Ababa',
      summary:
        'Partnering directly with startups, agencies, and businesses to architect and ship custom web platforms, internal tooling, and high-converting digital experiences.',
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

  credentials: [
    {
      id: 'cred-evangadi',
      title: 'Evangadi Certificate — AI Powered Full-Stack Web App Development',
      issuer: 'Evangadi Tech',
      description:
        'Verified completion credential for the 6-month AI-powered Full-Stack Web App Development program.',
      verifyUrl: null, // Optional: add certificate URL or '/certificate.pdf'
    },
  ],

  contact: {
    eyebrow: 'Contact',
    headingLead: 'Ready to build something',
    headingAccent: 'that inspires?',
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
