import certificateCoffeeImg from '../assets/certificate-coffee.jpg'
import profileImg from '../assets/profile.png'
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
 *  Content integrated and standardized from:
 *  - Existing live projects & Evangadi Tech credentials
 *  - Abdusebur's multidisciplinary profile (Tech · Construction · Coffee)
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
    fullName: 'Abdusebur Abdusemed Ali',
    role: 'Entrepreneur · Full-Stack Developer · Civil Engineer',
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
        'Multidisciplinary entrepreneur bridging full-stack software engineering, interior & exterior construction, and specialty coffee — turning bold ideas into lasting ventures.',
      primaryCta: 'View Projects',
      secondaryCta: 'Start a Conversation',
    },
    about: {
      sectionLabel: 'About',
      headline:
        'Multidisciplinary Entrepreneur | Full-Stack Web Developer | Civil Engineer & Coffee Specialist',
      headingLead: 'Bridging software, construction &',
      headingAccent: 'specialty coffee.',
      /**
       * Profile photo: abdusebur/src/assets/profile.jpg
       */
      portraitImage: profileImg,
      portraitCaption: 'Abdusebur Abdusemed Ali — Developer · Innovator',
      paragraphs: [
        'I am Abdusebur Abdusemed Ali, a versatile entrepreneur and technologist bridging the gap between software engineering, physical construction, and specialty coffee. With dual bachelor’s degrees in Computer Science and Civil Engineering, alongside specialized credentials in Web Development, Coffee Cupping, and Arabic & Sharia, I bring a unique, analytical, and business-driven perspective to every venture.',
        'Over the past decade, I have founded and scaled businesses across construction, tech, and specialty coffee — combining strategic leadership with hands-on technical execution.',
      ],
      principles: [
        {
          title: 'Software Engineering',
          detail:
            'Full-stack web applications, REST APIs, and database-driven systems built for real users.',
        },
        {
          title: 'Civil Engineering & Construction',
          detail:
            'Over a decade directing end-to-end interior, exterior, and architectural finishing projects.',
        },
        {
          title: 'Specialty Coffee & Ventures',
          detail:
            'Certified cupping expertise, quality evaluation, and hands-on brand building across industries.',
        },
      ],
    },
    email: 'abdusebur1@gmail.com',
    phone: '+251911464229',
    resumeUrl: '#contact', // Replace with '/resume.pdf' or Google Drive URL
    socials: [
      { label: 'GitHub', handle: '@AbdiAAlie-126', url: 'https://github.com/AbdiAAlie-126' },
      { label: 'Telegram', handle: '@mahtiz', url: 'https://t.me/mahtiz' },
      { label: 'Phone', handle: '+251 911 464 229', url: 'tel:+251911464229' },
    ],
  },

  /**
   * Projects & Ventures shown in the Projects section.
   * Grouped cleanly under "Tech & Software" and "Ventures & Businesses".
   * Replace liveUrl / repoUrl with real deployed URLs and repositories.
   */
  projects: [
    {
      id: 'evangadi-forum',
      index: '01',
      title: 'AI powered EvangadiForum',
      subtitle:
        'A full-stack developer Q&A community platform enabling authenticated users to ask technical questions, post answers, and browse discussions.',
      category: 'Tech & Software',
      groupLabel: 'Full-Stack Web App',
      year: '2026',
      client: 'Community Platform',
      role: 'Full-Stack Developer',
      duration: 'Featured Build',
      coverKey: 'forum',
      coverImage: projectForumImg,
      liveUrl: 'https://forum.abdusebur.com/',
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
      category: 'Tech & Software',
      groupLabel: 'Full-Stack Web App',
      year: '2026',
      client: 'Personal / Client Build',
      role: 'Full-Stack Developer',
      duration: 'Featured Build',
      coverKey: 'chatgpt',
      coverImage: projectChatgptImg,
      liveUrl: 'https://abduchats.abdusebur.com',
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
      category: 'Tech & Software',
      groupLabel: 'Frontend Web App',
      year: '2025',
      client: 'Frontend Showcase',
      role: 'Frontend Developer',
      duration: 'Featured Build',
      coverKey: 'netflix',
      coverImage: projectNetflixImg,
      liveUrl: 'https://netflix.abdusebur.com',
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
    {
      id: 'apple-responsive-clone',
      index: '04',
      title: 'Apple Responsive Clone',
      subtitle:
        'A pixel-conscious responsive web build reproducing modern product storytelling, grid sections, and crisp multi-device layout structure.',
      category: 'Tech & Software',
      groupLabel: 'Frontend Web App',
      year: '2025',
      client: 'Frontend Showcase',
      role: 'Frontend Developer',
      duration: 'Featured Build',
      coverKey: 'apple',
      coverImage: null,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      summary:
        'A responsive frontend showcase recreating minimalist product landing architecture, typography rhythm, and seamless layout transitions from mobile to desktop.',
      challenge:
        'Maintaining crisp visual balance, editorial spacing, and image framing across mobile, tablet, and widescreen breakpoints without layout shifts.',
      solution:
        'Engineered modular React components styled with Bootstrap, CSS3, and clean JavaScript interactions built around flexible grids and semantic HTML5.',
      highlights: [
        'Faithful multi-breakpoint product grid adapting smoothly across phones, tablets, and desktops',
        'Clean reusable React component structure with semantic HTML5 markup',
        'Balanced typography hierarchy and responsive navigation bar',
      ],
      metrics: [
        { value: 'Responsive', label: 'All viewports' },
        { value: 'React', label: 'Component UI' },
        { value: 'HTML5/CSS3', label: 'Semantic base' },
      ],
      stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      featured: false,
    },
    {
      id: 'velvia-coffee',
      index: '05',
      title: 'VELVIA COFFEE',
      subtitle:
        'Specialty coffee brand founded from the ground up, applying certified cupping and quality control expertise to sourcing, roasting, and positioning.',
      category: 'Ventures',
      groupLabel: 'Specialty Coffee Brand',
      year: 'Ongoing',
      client: 'Founder & Owner',
      role: 'Founder & Coffee Specialist',
      duration: 'Ongoing Venture',
      coverKey: 'coffee',
      coverImage: null,
      liveUrl: null,
      repoUrl: null,
      summary:
        'Founded and built a specialty coffee brand from the ground up, applying certified coffee cupping and quality control expertise to sourcing, roasting, and market positioning.',
      challenge:
        'Building a differentiated specialty coffee brand requires consistent green bean quality, disciplined sensory grading, and strong commercial execution.',
      solution:
        'Combined certified cupping and quality evaluation standards with direct sourcing relationships, cohesive brand development, and sustainable supply-chain planning.',
      highlights: [
        'End-to-end brand creation, packaging direction, and commercial market positioning',
        'Green bean selection guided by certified sensory analysis and cupping standards',
        'Direct oversight of sourcing, roasting quality, and business operations',
      ],
      metrics: [
        { value: 'Founder', label: 'Leadership role' },
        { value: 'Certified', label: 'Cupping standards' },
        { value: 'End-to-End', label: 'Sourcing & brand' },
      ],
      stack: ['Coffee Cupping', 'Quality Grading', 'Specialty Sourcing', 'Branding', 'Operations'],
      featured: true,
    },
    {
      id: 'afni-construction',
      index: '06',
      title: 'Afni Interior & Exterior Construction',
      subtitle:
        'End-to-end residential and commercial finishing, interior remodeling, and exterior structural projects led for over 10 years.',
      category: 'Ventures',
      groupLabel: 'Construction & Design',
      year: '10+ Years',
      client: 'Founder & Owner',
      role: 'Civil Engineer & Owner',
      duration: '10+ Years · Present',
      coverKey: 'construction',
      coverImage: null,
      liveUrl: null,
      repoUrl: null,
      summary:
        'Led end-to-end residential and commercial finishing, interior remodeling, and exterior structural projects for over 10 years through Afni Interior & Exterior Construction.',
      challenge:
        'Delivering architectural finishing and structural work on schedule requires tight coordination between design intent, material sourcing, site supervision, and client budgets.',
      solution:
        'Directed full-cycle project delivery grounded in civil engineering discipline — pairing quality finishing materials (including marble and tiles) with disciplined site management.',
      highlights: [
        'Over a decade directing residential and commercial interior/exterior construction',
        'Hands-on engineering oversight, quality control, and contractor coordination',
        'Long-term client relations and steady commercial business growth',
      ],
      metrics: [
        { value: '10+ Yrs', label: 'Track record' },
        { value: 'Full-Cycle', label: 'Project delivery' },
        { value: 'Founder', label: 'Leadership role' },
      ],
      stack: ['Civil Engineering', 'Interior & Exterior', 'Site Supervision', 'Project Management', 'Marble & Tiles'],
      featured: true,
    },
    {
      id: 'semaphore-tech',
      index: '07',
      title: 'Semaphore Tech',
      subtitle:
        'Technology venture co-founded to establish strong technical operations, strategic direction, and digital product delivery.',
      category: 'Ventures',
      groupLabel: 'Technology Venture',
      year: '2 Years',
      client: 'Co-Founder & Shareholder',
      role: 'Co-Founder & Shareholder',
      duration: '2 Years',
      coverKey: 'venture',
      coverImage: null,
      liveUrl: null,
      repoUrl: null,
      summary:
        'Co-founded and helped establish technical operations and digital product delivery as a founding shareholder at Semaphore Tech.',
      challenge:
        'Launching a software and IT venture from zero requires aligning technical execution, team processes, and long-term business strategy early.',
      solution:
        'Contributed to company formation, strategic planning, and hands-on early-stage software and IT solution delivery.',
      highlights: [
        'Founding shareholder involved in company formation and governance',
        'Shaped strategic direction and early-stage digital product roadmap',
        'Supported software and IT solution delivery for initial clients',
      ],
      metrics: [
        { value: 'Co-Founder', label: 'Ownership' },
        { value: '2 Yrs', label: 'Tenure' },
        { value: 'Tech & IT', label: 'Focus area' },
      ],
      stack: ['Startup Founding', 'Strategic Planning', 'Software Delivery', 'IT Solutions', 'Operations'],
      featured: true,
    },
  ],

  skillGroups: [
    {
      category: 'Frontend Development',
      description: 'Building responsive, interactive, and accessible user interfaces.',
      items: [
        'HTML5',
        'CSS3',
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
      category: 'Backend & Database Engineering',
      description:
        'Developing server-side application logic, REST APIs, and structured relational/NoSQL data layers.',
      items: [
        'Node.js',
        'Express',
        'NestJS',
        'REST APIs',
        'API Integration',
        'PHP',
        'Java',
        'PostgreSQL',
        'MongoDB',
        'MySQL',
      ],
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
    {
      category: 'Engineering & Construction',
      description:
        'Full-cycle civil engineering, interior/exterior design execution, and finishing materials management.',
      items: [
        'Civil Engineering',
        'Interior & Exterior Design Execution',
        'Project Management',
        'Site Supervision',
        'Construction Materials (Marble & Tiles)',
      ],
    },
    {
      category: 'Business & Leadership',
      description:
        'Founding and scaling cross-industry ventures with disciplined operations and commercial strategy.',
      items: [
        'Entrepreneurship',
        'Startup Founding',
        'Sales Management',
        'Operations & Supply Chain',
        'Strategic Planning',
      ],
    },
    {
      category: 'Coffee & Agro-Industry',
      description:
        'Certified sensory evaluation, specialty green bean sourcing, and brand positioning.',
      items: [
        'Coffee Cupping',
        'Quality Grading & Sensory Analysis',
        'Specialty Coffee Sourcing',
        'Coffee Branding',
      ],
    },
  ],

  /**
   * Education & Experience — ordered in reverse chronological order.
   * Update institution names and exact start/end years whenever available.
   */
  education: [
    {
      id: 'edu-civil',
      degree: 'BA Degree in Civil Engineering',
      institution: 'Higher Education Institution', // Replace with university name
      dates: 'Completed · 2010 EC', // Replace with exact start — end dates
      location: 'Ethiopia',
      status: 'Graduated',
      description:
        'Focused on structural planning, construction execution, materials engineering, and site project management.',
    },
    {
      id: 'edu-arabic',
      degree: 'Diploma in Arabic & Sharia',
      institution: 'Academic Institution', // Replace with institution name
      dates: 'Dates — Completed', // Replace with exact start — end dates
      location: 'Ethiopia',
      status: 'Completed',
      description:
        'Specialized academic diploma building analytical, linguistic, and ethical depth across diverse business and community contexts.',
    },
    {
      id: 'edu-cs',
      degree: 'BA Degree in Computer Science',
      institution: 'Higher Education Institution', // Replace with university name
      dates: 'Completed · 2000 EC', // Replace with exact start — end dates
      location: 'Ethiopia',
      status: 'Graduated',
      description:
        'Foundational degree covering software engineering, programming principles, database systems, and computing architecture.',
    },
  ],

  experience: [
    {
      id: 'exp-afni',
      role: 'Founder & Owner',
      organization: 'Afni Interior & Exterior Construction',
      dates: '10+ Years — Present',
      employmentType: 'Full-Time · Founder',
      description:
        'Directing full-cycle interior and exterior construction projects, client relations, engineering oversight, and business growth.',
      skills: [
        'Civil Engineering',
        'Interior & Exterior Execution',
        'Project Management',
        'Site Supervision',
        'Client Relations',
      ],
    },
    {
      id: 'exp-velvia',
      role: 'Founder & Owner',
      organization: 'VELVIA COFFEE',
      dates: 'Ongoing — Present',
      employmentType: 'Founder',
      description:
        'Managing brand development, green bean selection, quality cupping standards, and commercial operations for a specialty coffee brand.',
      skills: [
        'Coffee Cupping',
        'Quality Grading',
        'Specialty Sourcing',
        'Branding',
        'Operations',
      ],
    },
    {
      id: 'exp-evangadi',
      role: 'AI-Powered Full-Stack Web App Development',
      organization: 'Evangadi Tech',
      dates: '6 Months',
      employmentType: 'Intensive Bootcamp',
      description:
        'Completed end-to-end full-stack web application projects covering frontend development, Node.js/Express REST APIs, databases, and AI-powered workflows; earned verified Evangadi Certificate.',
      skills: ['React', 'Node.js', 'Express', 'MySQL', 'REST APIs', 'AI Workflows'],
    },
    {
      id: 'exp-semaphore',
      role: 'Co-Founder & Shareholder',
      organization: 'Semaphore Tech',
      dates: '2 Years',
      employmentType: 'Co-Founder',
      description:
        'Contributed to company formation, strategic direction, and early-stage software and IT solution delivery.',
      skills: [
        'Startup Founding',
        'Strategic Planning',
        'Software Delivery',
        'IT Solutions',
      ],
    },
    {
      id: 'exp-sofumer',
      role: 'Sales Manager',
      organization: 'Sof Umer Marble & Tiles',
      dates: '5 Years',
      employmentType: 'Full-Time',
      description:
        'Spearheaded B2B and retail sales strategies, managed key contractor accounts, and drove revenue growth in architectural finishing materials.',
      skills: [
        'Sales Management',
        'B2B Strategy',
        'Account Management',
        'Marble & Tiles',
      ],
    },
  ],

  credentials: [
    {
      id: 'cred-evangadi',
      title: 'Evangadi Certificate — AI Powered Full-Stack Web App Development',
      issuer: 'Evangadi Tech',
      program: '6 Months · Intensive',
      description:
        'Verified completion credential for the 6-month AI-powered Full-Stack Web App Development program.',
      verifyUrl: null, // Optional: add certificate URL or '/certificate.pdf'
    },
    {
      id: 'cred-coffee',
      title: 'Certificate in Coffee Cupping & Quality Evaluation',
      issuer: 'Spirallabs',
      program: 'Sensory & Grading',
      description:
        'Specialized certification in professional coffee cupping, sensory analysis, green bean selection, and quality grading standards.',
      image: certificateCoffeeImg,
      verifyUrl: null, // Optional: add external verification link if available
    },
  ],

  services: [
    {
      number: '01',
      title: 'Full-Stack Web Development',
      summary:
        'Designing, building, and deploying fast, responsive websites, custom admin dashboards, and database-backed full-stack web applications. From React and Next.js interfaces to secure Node.js, Express, and NestJS REST APIs with PostgreSQL, MongoDB, or MySQL, every build is engineered for clean maintainability, accessibility, and dependable cloud delivery using Docker and CI/CD pipelines.',
      deliverables: [
        'Responsive websites',
        'Custom dashboards',
        'REST APIs & databases',
        'Cloud deployment',
      ],
    },
    {
      number: '02',
      title: 'Interior & Exterior Construction Consulting',
      summary:
        'End-to-end architectural finishing, structural planning, and contracting services backed by over 10 years of hands-on leadership through Afni Interior & Exterior Construction. I guide residential and commercial projects from concept coordination and material selection (including marble and tiles) through disciplined site supervision, quality control, and on-schedule delivery.',
      deliverables: [
        'Interior remodeling',
        'Exterior structural work',
        'Architectural finishing',
        'Site supervision',
      ],
    },
    {
      number: '03',
      title: 'Specialty Coffee Sourcing & Quality Consulting',
      summary:
        'Professional sensory evaluation, cupping analysis, and brand or supply-chain guidance rooted in certified coffee cupping expertise and hands-on venture building at Velvia Coffee. I help buyers, roasters, and emerging coffee brands strengthen green bean selection, establish consistent grading standards, and position specialty lots for stronger commercial value.',
      deliverables: [
        'Coffee cupping & grading',
        'Green bean sourcing',
        'Quality control',
        'Brand & supply chain',
      ],
    },
    {
      number: '04',
      title: 'Business & Technical Strategy',
      summary:
        'Helping founders, startups, and SMEs bridge traditional business operations with modern digital infrastructure. Drawing on cross-industry experience founding ventures across construction, specialty coffee, and software (Semaphore Tech), I support practical technical scoping, workflow digitization, sales and operations alignment, and scalable execution roadmaps.',
      deliverables: [
        'Digital transformation',
        'Venture & startup planning',
        'Operations optimization',
        'Technical roadmapping',
      ],
    },
  ],

  contact: {
    eyebrow: 'Contact',
    headingLead: 'Ready to build something',
    headingAccent: 'that inspires?',
    description:
      'Open to full-stack web development projects, construction consulting, specialty coffee partnerships, and strategic collaborations. I typically respond within 24 hours.',
    /**
     * Live zero-backend email delivery via FormSubmit AJAX directly to abdusebur1@gmail.com.
     * On the very first submission from your deployed domain, FormSubmit emails a one-time
     * activation link to abdusebur1@gmail.com. Once confirmed, all messages arrive directly.
     * You can also replace this URL anytime with Formspree or your own API endpoint.
     */
    formEndpoint: 'https://formsubmit.co/ajax/abdusebur1@gmail.com',
  },
}
