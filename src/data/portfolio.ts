export interface Project {
  no: string;
  title: string;
  description: string;
  stack: string[];
  /** Public source; client and company work has none. */
  repo?: string;
  /** Live site, used as the card's link when there is one. */
  live?: string;
  /** Short status line, e.g. a client project in daily use. */
  note?: string;
  /** Category pill shown on the project card. */
  tag: string;
  /** Shown as a full-width card in the home page's featured stack. */
  featured?: boolean;
  /** Has its own case-study page at /projects/<slug> (see case-studies.ts). */
  slug?: string;
  /** Screenshot for the case-study card. */
  cover?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  qualification: string;
  institution: string;
  period: string;
  note?: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  percent: number;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  /** Scan of the certificate; without one the card shows the issuer instead. */
  image?: string;
  credentialId?: string;
}

export const profile = {
  name: 'Riflan Mohamed',
  title: 'Software Engineer & AI Engineer',
  tagline: 'Software Engineer · AI Engineer',
  status: 'Available for Work',
  year: '2026',
  photos: {
    hero: '/riflan-portrait-cutout.webp',
    about: '/riflan-about.webp',
    contact: '/riflan-contact.webp',
  },
  location: 'Colombo, Sri Lanka',
  shortBio:
    'Software engineer and AI engineer based in Colombo, building and shipping full-stack web, mobile and AI products for clients.',
  about:
    'I have over a year of freelance experience shipping client projects end to end, from an offline point-of-sale desktop app to an Android construction app and company websites. Right now I am an AI Engineer at Innov8Smart (remote, Liverpool, UK), building AI agents and automation for a live event management platform.',
} as const;

export const contact = {
  email: 'rizlanahmd4545@gmail.com',
  github: 'https://github.com/RizAhd',
  linkedin: 'https://www.linkedin.com/in/riflan/',
  whatsapp: 'https://wa.me/94784342391',
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
];

export const projects: Project[] = [
  {
    no: '01',
    tag: 'AI & Automation',
    featured: true,
    title: 'Event Management System',
    description:
      'Live platform where organisers publish events, sell tickets, check guests in by QR scan and receive payouts. I build its automation workflows and AI agents at Innov8Smart.',
    stack: ['n8n', 'Zapier', 'Make', 'OpenAI', 'LLM APIs'],
    live: 'https://quickevents.innov8smart.com',
    note: 'Ongoing at Innov8Smart',
  },
  {
    no: '02',
    tag: 'Desktop App',
    featured: true,
    title: 'SJD Shop System',
    description:
      'Fully offline point-of-sale app for a hardware and agro-chemicals shop: billing, credit customers, stock, reports and receipts, with audit trails, automatic backups and a self-updating installer.',
    stack: ['Electron', 'React', 'TypeScript', 'Node.js', 'Fastify', 'SQL Server', 'PowerShell', 'Tailwind CSS'],
    note: 'Client project, in daily use',
  },
  {
    no: '03',
    tag: 'Mobile App',
    featured: true,
    title: 'Bluemoon Site: Construction App',
    description:
      'Offline-first Android app for a construction company to track projects, expenses, wages, tools and quotations, with encrypted Google Drive backups, letterhead PDFs, three languages and 3,000+ tests.',
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'GitHub Actions'],
    repo: 'https://github.com/RizAhd/Bluemoon-Engineering-App',
    note: 'Client project',
  },
  {
    no: '04',
    tag: 'AI Agents',
    featured: true,
    title: 'TripWeaver: Travel Assistant',
    description:
      'LangGraph multi-agent system that routes each request by intent to hotel, flight, weather and general-knowledge agents through three MCP servers. Served with FastAPI and deployed with Docker on Render.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'MCP', 'OpenAI', 'Docker', 'Render'],
    repo: 'https://github.com/RizAhd/TripWeaver-Stemlink',
  },
  {
    no: '05',
    tag: 'AI Assistant',
    featured: true,
    title: 'Loki: AI Voice Assistant',
    description:
      'Wake-word voice assistant for Windows that transcribes speech, reasons over it with Claude and live MCP tools, and streams a real-time browser waveform. Works in English, Sinhala and Tamil.',
    stack: ['Python', 'Claude', 'MCP', 'FastMCP', 'LiveKit', 'OpenAI', 'WebSocket', 'aiohttp'],
    repo: 'https://github.com/RizAhd/Loki-AI-Personal-Assitant',
  },
  {
    no: '06',
    tag: 'Website',
    title: 'Bluemoon Engineering',
    description:
      '20-page, mobile-first website for a CIDA-registered construction contractor, with service and project pages, a gallery, quote forms and light and dark themes.',
    stack: ['Next.js', 'React', 'TypeScript', 'CSS', 'Web3Forms', 'GitHub Actions'],
    live: 'https://bluemoonengineering.lk',
    repo: 'https://github.com/RizAhd/Bluemoon-Private-limited-Website',
    note: 'Client project',
    slug: 'bluemoon-engineering',
    cover: '/projects/bluemoon-engineering/d01-home.webp',
  },
  {
    no: '07',
    tag: 'AI Automation',
    title: 'AI Social Media Manager',
    description:
      'Automation that researches topics with Claude, writes captions and hashtags for each platform, posts to several at once, replies to comments and flags negative ones using sentiment analysis.',
    stack: ['n8n', 'Docker', 'Claude API', 'OpenAI API', 'Meta API', 'REST APIs'],
  },
  {
    no: '08',
    tag: 'Website',
    title: 'Mr Adventure Tours',
    description:
      '49-page static website for a Sri Lankan taxi, safari and rental business, with a page for every route and destination and every booking sent to WhatsApp.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GA4', 'GitHub Actions'],
    live: 'https://mradventure.lk',
    note: 'Client project',
    slug: 'mr-adventure',
    cover: '/projects/mr-adventure/d01-home.webp',
  },
  {
    no: '09',
    tag: 'Website',
    title: 'REDAC & Associates',
    description:
      '25-page website for an Australian tax and accounting firm, with eight service pages, a booking calendar and scroll animation, all driven by one content file.',
    stack: ['React', 'Vite', 'GSAP', 'Lenis', 'CSS', 'GitHub Pages'],
    live: 'https://rizahd.github.io/Redac-Web/',
    repo: 'https://github.com/RizAhd/Redac-Web',
    note: 'Client project',
    slug: 'redac',
    cover: '/projects/redac/d01-home.webp',
  },
  {
    no: '10',
    tag: 'Website',
    title: 'Zyflo Tech',
    description:
      'Website for my digital studio: six static pages, seven services, a WhatsApp-first enquiry flow, scroll-driven motion and SEO written at build time.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Playwright', 'Cloudflare'],
    live: 'https://zyflo.tech',
    note: 'My studio',
    slug: 'zyflo-tech',
    cover: '/projects/zyflo-tech/d01-home.webp',
  },
  {
    no: '11',
    tag: 'Web App',
    title: 'Booksy: Online Book Marketplace',
    description:
      'Full-stack book marketplace with account management, listings, filters with pagination, order history and PayHere sandbox checkout.',
    stack: ['Java', 'Servlets', 'Hibernate', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/RizAhd/Booksy',
  },
  {
    no: '12',
    tag: 'Mobile App',
    title: 'Replate: Food Rescue App',
    description:
      'Complete full-stack, Firebase-connected food-rescue platform connecting surplus food with people in need.',
    stack: ['Kotlin', 'Java', 'JavaScript', 'Firebase', 'Android Studio', 'Gradle'],
    repo: 'https://github.com/RizAhd/Replate',
  },
  {
    no: '13',
    tag: 'Full-Stack',
    title: 'PingMe: Real-Time Chat',
    description:
      'Full-stack real-time chat application with authentication and WebSocket messaging across web & mobile.',
    stack: ['TypeScript', 'Java', 'WebSocket', 'Node.js', 'Express', 'Expo', 'MySQL', 'REST API'],
    repo: 'https://github.com/RizAhd/PingMe-Real-time-Chat-Application',
  },
  {
    no: '14',
    tag: 'AI Chatbot',
    title: 'Medi Guide Chatbot',
    description:
      'AI medical assistant for symptom checking, real-time conversational guidance, and personalized recommendations.',
    stack: ['Python', 'Flask', 'OpenAI', 'NLP', 'Pinecone'],
    repo: 'https://github.com/RizAhd/Medi-Guide-Chat-Bot',
  },
  {
    no: '15',
    tag: 'AI Research',
    title: 'Universal Research Assistant',
    description:
      'API-orchestration research chatbot that answers from multiple verified sources with citations and live summaries.',
    stack: ['Python', 'OpenAI', 'Jupyter', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/RizAhd/reasearch-asistant',
  },
  {
    no: '16',
    tag: 'Mobile App',
    title: 'Qiera: Real Estate App',
    description:
      'Real-estate mobile application with property search, listings, profiles, and a polished responsive UI.',
    stack: ['React Native', 'TypeScript', 'JavaScript', 'Appwrite'],
    repo: 'https://github.com/RizAhd/Qiera',
  },
  {
    no: '17',
    tag: 'Mobile App',
    title: 'Cinemax: Movie App',
    description:
      'Movie-discovery app with TMDB data, real-time features, and a sleek native UI with gradients & blur.',
    stack: ['React Native', 'TypeScript', 'Expo Router', 'NativeWind', 'Socket.io', 'TMDB API', 'Appwrite'],
    repo: 'https://github.com/RizAhd/cinemax-movie-app',
  },
  {
    no: '18',
    tag: 'Machine Learning',
    title: 'Heart Disease Prediction',
    description:
      'Machine-learning model predicting heart-disease risk, built as a Diploma in ML & AI project.',
    stack: ['Python', 'Jupyter', 'Pandas', 'scikit-learn', 'ML'],
    repo: 'https://github.com/RizAhd/Heart-Disease-Prediction',
  },
  {
    no: '19',
    tag: 'Full-Stack',
    title: 'Momento: To-Do App',
    description: 'Full-stack productivity to-do application with a relational backend.',
    stack: ['Java', 'JavaScript', 'React Native', 'MySQL', 'CSS'],
    repo: 'https://github.com/RizAhd/momento-todo-app',
  },
  {
    no: '20',
    tag: 'Desktop App',
    title: 'Z Gen Cinema Reservation',
    description:
      'Cinema reservation system with movie scheduling, cashier handling, and ticketing. Contributed as a junior developer.',
    stack: ['Java', 'MySQL', 'Jasper Reports'],
    repo: 'https://github.com/RizAhd/Cinema-Reservation-System',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Kotlin', 'PHP', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'React Native', 'Expo', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Fastify', 'FastAPI', 'Flask', 'Java (Servlets, Hibernate)', 'REST APIs', 'WebSocket', 'Socket.io', 'aiohttp', 'Authentication'],
  },
  {
    category: 'Databases',
    items: ['SQL Server', 'MySQL', 'Firebase', 'Appwrite', 'Pinecone'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'GitHub Actions', 'Linux', 'Git / GitHub', 'Render', 'GitHub Pages', 'Android Studio', 'VS Code'],
  },
  {
    category: 'AI & Automation',
    items: ['OpenAI', 'Claude', 'Claude Code', 'LangGraph', 'MCP', 'RAG', 'n8n', 'Zapier', 'Make'],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'AI Engineer',
    company: 'Innov8Smart, Liverpool, UK (Remote)',
    period: 'Oct 2026 – Present',
    points: [
      'Building AI agents and automation for a live event management platform: event publishing, ticket sales, QR check-in and organiser payouts.',
      'Integrating third-party and LLM APIs (OpenAI, Claude) for smart routing, summarisation and data enrichment.',
      'Building n8n, Zapier and Make workflows for lead capture, email and social campaigns, and CRM sync.',
    ],
  },
  {
    role: 'AI Engineer Intern',
    company: 'Innov8Smart, Liverpool, UK (Remote)',
    period: 'Feb 2026 – Oct 2026',
    points: [],
  },
  {
    role: 'Freelance Software Engineer',
    company: 'Self-employed, Colombo',
    period: 'Oct 2025 – Present',
    points: [
      'Shipped client projects end to end for Sri Lankan businesses: an offline point-of-sale desktop app, an Android construction app and two company websites.',
      'Handled requirements, full-stack development, testing, deployment and ongoing support.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    qualification: 'BSc (Hons) Software Engineering',
    institution: 'Birmingham City University',
    period: '2025 – 2026',
  },
  {
    qualification: 'Diploma in Machine Learning & AI',
    institution: 'ICBS International',
    period: '2025 – 2026',
  },
  {
    qualification: 'Level 5 Higher Diploma in Software Engineering',
    institution: 'Skills and Education Group Awards, UK',
    period: '2024 – 2025',
    note: 'Distinction in 6 of 9 units, including Software Testing and Quality Assurance and Object Oriented Design Patterns.',
  },
  {
    qualification: 'Diploma in English',
    institution: 'ESOFT Metro Campus',
    period: '2024 – 2025',
    note: 'Overall grade: Distinction.',
  },
  {
    qualification: 'Level 4 Diploma in Software Engineering',
    institution: 'Skills and Education Group Awards, UK',
    period: '2022 – 2023',
    note: 'Distinction in 5 of 10 units, including Software Project and Object Oriented Programming Concepts.',
  },
];

export const languages: LanguageItem[] = [
  { name: 'Tamil', level: 'Native', percent: 100 },
  { name: 'English', level: 'Professional', percent: 90 },
  { name: 'Sinhala', level: 'Conversational', percent: 80 },
];

// Strongest first. Very short or unrelated courses are left out on purpose.
// The first four show before "See all".
export const certifications: CertificationItem[] = [
  {
    title: 'AI Engineer for Developers Associate',
    issuer: 'DataCamp',
    date: 'Aug 2026',
    image: '/certificates/3.jpg',
  },
  {
    title: 'Essentials Automation Certification',
    issuer: 'Automation Anywhere',
    date: 'Nov 2026',
    credentialId: '201111046',
  },
  {
    title: 'AI Engineering Bootcamp (High Achiever)',
    issuer: 'STEM Link',
    date: 'Aug 2026',
    image: '/certificates/1.jpg',
  },
  {
    title: 'OCI 2024 Foundations Associate',
    issuer: 'Oracle',
    date: 'Feb 2025',
    image: '/certificates/10.jpg',
  },
  {
    title: 'OCI 2024 AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Feb 2025',
  },
  {
    title: 'Diploma in Data Science & Machine Learning',
    issuer: 'Skill Development Council Canada',
    date: 'Aug 2026',
    credentialId: '3026313',
  },
  {
    title: 'AI Fluency: Framework and Foundations',
    issuer: 'Anthropic',
    date: 'Nov 2026',
    credentialId: 'c06fbeae439b3a1c5ee7e4590c9f9414',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: 'Jun 2026',
    image: '/certificates/6.jpg',
  },
  {
    title: 'AWS Cloud Practitioner (CLF-C02) Course',
    issuer: 'DataCamp',
    date: 'Aug 2026',
    image: '/certificates/2.jpg',
  },
  {
    title: 'n8n Course Level 1',
    issuer: 'n8n',
    date: 'Jun 2026',
    image: '/certificates/5.jpg',
  },
  {
    title: 'Building Effective Human-Agent Teams (beta)',
    issuer: 'Anthropic',
    date: 'Nov 2026',
    credentialId: 'ad63aadff08661d46f20dd98220404a9',
  },
  {
    title: 'AI Capabilities and Limitations',
    issuer: 'Anthropic',
    date: 'Nov 2026',
    credentialId: 'e1eaae02a2e31c0f4c41e0800d7df1cc',
  },
  {
    title: 'Introduction to AI Agents',
    issuer: 'DataCamp',
    date: 'Nov 2026',
    credentialId: '93d3e2b5993a2a2778c4d0a8199e3f25242b25a6',
  },
  {
    title: 'Intermediate Machine Learning',
    issuer: 'Kaggle',
    date: 'Dec 2025',
    image: '/certificates/8.jpg',
  },
  {
    title: 'Exploratory Data Analysis for Machine Learning',
    issuer: 'Coursera',
    date: 'Jul 2025',
  },
  {
    title: 'The AI Filmmaking Pipeline',
    issuer: 'Higgsfield Academy',
    date: 'Jul 2026',
    image: '/certificates/4.jpg',
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: 'Apr 2026',
    image: '/certificates/7.jpg',
  },
  {
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    date: 'Dec 2025',
    image: '/certificates/9.jpg',
  },
];

export interface Service {
  title: string;
  description: string;
  tools: string[];
}

export const services: Service[] = [
  {
    title: 'AI & Machine Learning',
    description:
      'Multi-agent systems, RAG chatbots and voice assistants that use live tools and answer from your own sources.',
    tools: ['Python', 'Claude', 'OpenAI', 'LangGraph', 'MCP', 'Pinecone', 'FastAPI'],
  },
  {
    title: 'Full-Stack Development',
    description:
      'Company websites, web apps and offline desktop software, with clean REST APIs, authentication, testing and deployment handled end to end.',
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Fastify', 'SQL Server', 'Docker'],
  },
  {
    title: 'Mobile Apps',
    description:
      'Cross-platform and native Android apps, including offline-first ones that keep working without a connection and back up to the cloud.',
    tools: ['React Native', 'Expo', 'Kotlin', 'SQLite', 'Firebase', 'Appwrite'],
  },
  {
    title: 'AI Automation',
    description:
      'Workflows that take repetitive work off your team: lead capture, CRM sync, AI summarisation and smart routing.',
    tools: ['n8n', 'Zapier', 'Make', 'OpenAI', 'Claude'],
  },
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

export interface Tool {
  name: string;
  /** Logo URL; tools without a public logo get a drawn icon in the tech stack. */
  icon?: string;
  /** Dark artwork that has to be lightened on the dark theme. */
  dark?: boolean;
}

export interface ToolGroup {
  category: string;
  tools: Tool[];
}

const SI = 'https://cdn.simpleicons.org';
const dev = (slug: string, variant = 'original') => `${DEVICON}/${slug}/${slug}-${variant}.svg`;

export const techGroups: ToolGroup[] = [
  {
    category: 'Languages',
    tools: [
      { name: 'Python', icon: dev('python') },
      { name: 'Java', icon: dev('java') },
      { name: 'JavaScript', icon: dev('javascript') },
      { name: 'TypeScript', icon: dev('typescript') },
      { name: 'PHP', icon: dev('php') },
      { name: 'Kotlin', icon: dev('kotlin') },
      { name: 'SQL' },
      { name: 'HTML5', icon: dev('html5') },
      { name: 'CSS3', icon: dev('css3') },
    ],
  },
  {
    category: 'Frontend & Mobile',
    tools: [
      { name: 'React', icon: dev('react') },
      { name: 'Next.js', icon: dev('nextjs'), dark: true },
      { name: 'React Native', icon: dev('react') },
      { name: 'Expo', icon: dev('expo'), dark: true },
      { name: 'Tailwind CSS', icon: dev('tailwindcss') },
      { name: 'Framer Motion', icon: `${SI}/framer` },
      { name: 'Electron', icon: dev('electron') },
      { name: 'NativeWind' },
      { name: 'Android Studio', icon: dev('androidstudio') },
    ],
  },
  {
    category: 'Backend & Real-Time',
    tools: [
      { name: 'Node.js', icon: dev('nodejs') },
      { name: 'Express', icon: dev('express'), dark: true },
      { name: 'Fastify', icon: dev('fastify'), dark: true },
      { name: 'FastAPI', icon: dev('fastapi') },
      { name: 'Flask', icon: dev('flask'), dark: true },
      { name: 'Hibernate', icon: dev('hibernate') },
      { name: 'Socket.IO', icon: dev('socketio'), dark: true },
      { name: 'aiohttp', icon: `${SI}/aiohttp` },
      { name: 'WebSocket' },
      { name: 'REST APIs' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    tools: [
      { name: 'OpenAI', icon: 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg', dark: true },
      { name: 'Claude', icon: `${SI}/claude` },
      { name: 'Claude Code', icon: `${SI}/claudecode` },
      { name: 'LangGraph', icon: `${SI}/langgraph` },
      { name: 'MCP', icon: `${SI}/modelcontextprotocol`, dark: true },
      { name: 'LiveKit', icon: `${SI}/livekit/151413`, dark: true },
      { name: 'Pinecone' },
      { name: 'scikit-learn', icon: dev('scikitlearn') },
      { name: 'Pandas', icon: dev('pandas'), dark: true },
      { name: 'NumPy', icon: dev('numpy') },
      { name: 'Matplotlib', icon: dev('matplotlib') },
      { name: 'Seaborn' },
      { name: 'Jupyter', icon: dev('jupyter') },
      { name: 'Kaggle', icon: dev('kaggle') },
    ],
  },
  {
    category: 'Data & Cloud',
    tools: [
      { name: 'SQL Server', icon: dev('microsoftsqlserver') },
      { name: 'MySQL', icon: dev('mysql') },
      { name: 'SQLite', icon: dev('sqlite') },
      { name: 'Firebase', icon: dev('firebase') },
      { name: 'Appwrite', icon: dev('appwrite') },
      { name: 'Docker', icon: dev('docker') },
      { name: 'Linux', icon: dev('linux') },
      { name: 'Render', icon: `${SI}/render`, dark: true },
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', dark: true },
      { name: 'Oracle Cloud', icon: dev('oracle') },
    ],
  },
  {
    category: 'Automation & Tools',
    tools: [
      { name: 'n8n', icon: `${SI}/n8n` },
      { name: 'Zapier', icon: `${SI}/zapier` },
      { name: 'Make', icon: `${SI}/make` },
      { name: 'Git', icon: dev('git') },
      { name: 'GitHub', icon: dev('github'), dark: true },
      { name: 'GitHub Actions', icon: dev('githubactions') },
      { name: 'Postman', icon: dev('postman') },
      { name: 'VS Code', icon: dev('vscode') },
      { name: 'NetBeans', icon: dev('netbeans') },
      { name: 'Gradle', icon: dev('gradle'), dark: true },
    ],
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Discover & Plan',
    description:
      'I start with the problem, the people it affects and the constraints, then turn that into a clear scope and roadmap.',
  },
  {
    title: 'Design & Prototype',
    description:
      'Flows, data models and API contracts are sketched and validated early, so the build has a solid shape before code.',
  },
  {
    title: 'Build',
    description:
      'Clean, typed code across front-end, back-end and AI, shipped in small increments you can see working.',
  },
  {
    title: 'Test & Optimise',
    description:
      'I test across devices, profile performance and tune prompts and models until the experience feels right.',
  },
  {
    title: 'Ship & Support',
    description:
      'Deployment, monitoring and iteration after launch, so the product keeps working as it grows.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'What services do you offer?',
    answer:
      'AI agents and chatbots, full-stack websites and web apps, offline desktop software, mobile apps with React Native and Kotlin, and automation workflows with n8n, Zapier and Make.',
  },
  {
    question: 'Are you available for work?',
    answer:
      "Yes. I'm currently an AI Engineer at Innov8Smart (remote) and take on freelance work. I'm open to software engineering and AI roles and to new client projects.",
  },
  {
    question: 'Which technologies do you work with?',
    answer:
      'Mainly TypeScript, JavaScript, Python and Java, with React, Next.js, React Native, Node.js and FastAPI, SQL Server, MySQL and Firebase for data, and OpenAI, Claude, LangGraph and MCP for AI features.',
  },
  {
    question: 'How do you approach a new project?',
    answer:
      'Discover and plan, design and prototype, build in small increments, test and optimise, then ship and support. The process is laid out in more detail above.',
  },
  {
    question: 'Can I see your code?',
    answer:
      'Yes. Most projects here link to their GitHub repository, and more of my work is on github.com/RizAhd. Some client and company work is private, so those cards link to the live site where there is one.',
  },
  {
    question: 'How do we get started?',
    answer:
      "Send me a message with the form below or email me directly. Tell me what you're building and I'll get back to you.",
  },
];

// Built by N.M. Riflan Mohamed · GitHub: https://github.com/RizAhd · LinkedIn: https://www.linkedin.com/in/riflan/
