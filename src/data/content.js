/* ============================================================================
   PORTFOLIO CONTENT — the single source of truth for all copy & data.
   Edit this file to update the whole site.
   Search for "TODO" to find every placeholder you should personalize.
   Tip: wrap words in **double asterisks** inside `about.paragraphs`
   to render them as <strong>.
   ========================================================================== */

export const profile = {
  name: 'Hsu Hnin Htet',
  shortName: 'Hsu',
  role: 'Web Developer',
  location: 'Mandalay, Myanmar',
  email: 'hsuhninhtet.main@gmail.com',
  availability: 'Open to international opportunities — freelance & full-time',
  linkedin: 'https://www.linkedin.com/in/hsu-hnin-htet-412612345/',
  github: 'https://github.com/hsuhninhtet-dev',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  role: 'Web Developer',
  meta: [
    { icon: 'briefcase', text: '3+ Years of Experience' },
    { icon: 'mapPin', text: 'Mandalay, Myanmar' },
  ],
  lead: 'I’m a Web Developer with over three years of professional experience building web applications and interactive user interfaces. I enjoy turning ideas into functional digital experiences through clean code, thoughtful design, and continuous learning.',
  chips: ['React', 'JavaScript', 'Node.js', 'MobX', 'Material UI'],
  stats: [
    { value: '3+', label: 'years of experience' },
    { value: '4', label: 'featured projects' },
    { value: 'EN · 日本語', label: 'languages' },
  ],
};

export const about = {
  paragraphs: [
    'Passionate about building **clean, user-friendly applications** and continuously improving my skills as a developer. Over the past 3 years, I’ve gained hands-on experience in **frontend development, full-stack projects, and state management** using modern frameworks, turning complex problems into intuitive solutions.',
    'I enjoy learning new technologies, exploring efficient coding practices, and contributing to projects that make a real impact. Constantly curious, I balance work with self-study, including **Japanese language learning**, and always aim to grow both technically and personally.',
    'Looking to connect with fellow developers and tech enthusiasts, share knowledge, and take on challenging projects that push my skills further.',
  ],
  facts: [
    { icon: 'briefcase', label: 'Experience', value: '3+ years · web development' },
    { icon: 'mapPin', label: 'Based in', value: 'Mandalay, Myanmar' },
    { icon: 'sparkles', label: 'Currently learning', value: 'Japanese · N3 exam taken · now learning N2' },
  ],
  approach: [
    {
      icon: 'heart',
      tint: 'pink',
      title: 'Design with empathy',
      text: 'I start from the person using the product — their context, their patience, their bad days — and design flows that stay kind in all of them.',
    },
    {
      icon: 'code',
      tint: 'lavender',
      title: 'Build it simply',
      text: 'Small components, clear names, predictable state. Simple code is faster to read, easier to fix, and lives longer.',
    },
    {
      icon: 'layers',
      tint: 'cream',
      title: 'Think in systems',
      text: 'Every screen is part of a system. I build reusable pieces that keep a product consistent as it grows.',
    },
    {
      icon: 'sparkles',
      tint: 'purple',
      title: 'Learn by building',
      text: 'When something is new to me, I build a tiny version of it. Breaking things on purpose is how I learn fastest.',
    },
  ],
};

export const skills = [
  {
    title: 'Frontend Development',
    icon: 'code',
    tint: 'lavender',
    blurb: 'Interactive, responsive interfaces',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS', 'Next.js', 'TypeScript'],
  },
  {
    title: 'UI Libraries',
    icon: 'layout',
    tint: 'pink',
    blurb: 'Polished interfaces, fast',
    items: ['Bootstrap', 'Material UI', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    title: 'State Management & APIs',
    icon: 'layers',
    tint: 'purple',
    blurb: 'Predictable state, connected data',
    items: ['MobX', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    tint: 'cream',
    blurb: 'APIs & data-driven features',
    items: ['Node.js', 'Express.js', 'MongoDB', 'Prisma ORM', 'SQLite'],
  },
  {
    title: 'Web Craft & Quality',
    icon: 'globe',
    tint: 'blue',
    blurb: 'The details that make the web great',
    items: ['Responsive Web Design', 'Semantic HTML', 'Web Accessibility (WCAG)', 'SEO', 'Web Standards'],
  },
  {
    title: 'Tools',
    icon: 'tool',
    tint: 'pink',
    blurb: 'My daily companions',
    items: ['Git', 'GitHub', 'GitLab', 'Azure DevOps', 'npm', 'pnpm'],
  },
  {
    title: 'AI-Assisted Development',
    icon: 'sparkles',
    tint: 'blue',
    blurb: 'Working smarter with AI pair programmers',
    items: ['Cline', 'Claude Code', 'Codex'],
    wide: true,
  },
  {
    title: 'Testing & Documentation',
    icon: 'check',
    tint: 'purple',
    blurb: 'Quality through careful testing and clear docs',
    items: ['Unit Testing', 'Test Cases', 'Manual Testing', 'User Manuals', 'Documentation'],
    wide: true,
  },
  {
    title: 'Coursework & Exploration',
    icon: 'bookOpen',
    tint: 'lavender',
    blurb: 'From my Professional Web Developer course',
    items: ['React Router', 'React Query', 'React Native', 'PHP', 'MySQL', 'Laravel'],
    learning: true,
    wide: true,
  },
  {
    title: 'Currently Learning',
    icon: 'lightbulb',
    tint: 'pink',
    iconTint: 'blue',
    blurb: 'Growing every day — new languages and skills',
    items: ['Java', 'Networking', 'Backend APIs', 'ITPEC IP', 'ITPEC FE'],
    learning: true,
    wide: true,
  },
];


export const experience = [
  {
    period: 'Jan 2026 — Present',
    role: 'Web Developer',
    company: 'Kumo Solutions',
    location: 'Mandalay, Myanmar',
    current: true,
    points: [
      'Main project: NxStart — an ESG and carbon management platform, now working on both front-end and back-end.',
      'Developed the organization feature and user management functionality.',
      'Built and maintained batch upload functionality.',
      'Fix bugs across all company projects — NxMap, NxStart, NxPlan and Blue Onion.',
    ],
    stack: ['React.js', 'JavaScript', 'Node.js'],
  },
  {
    period: 'Oct 2023 — Dec 2025',
    role: 'Junior Web Developer',
    company: 'Kumo Solutions',
    location: 'Mandalay, Myanmar',
    current: false,
    points: [
      'Main project: NxMap — an emissions mapping and integration platform, working as the front-end developer on UI features and bug fixes.',
      'Owned the Excel feature: upload/import, download/export, template generation, data validation and mapping, custom processing, batch uploads and report generation.',
      'Developed and maintained user management functionality.',
      'Minor projects: NxPlan — testing and bug fixes · Blue Onion — UI features.',
      'Took part in backend work slowly and step by step, alongside front-end tasks.',
    ],
    stack: ['React.js', 'JavaScript', 'Node.js'],
  },
  {
    period: 'Jul 2023 — Oct 2023',
    role: 'Web Development Intern',
    company: 'Kumo Solutions',
    location: 'Mandalay, Myanmar',
    current: false,
    points: [
      'Joined Kumo Solutions as a web development intern.',
      'From day one, the team communicates in English, working closely with international partners.',
      'Also worked as a software tester — writing test cases, doing unit testing, and preparing user manuals and documentation.',
      'Promoted to Junior Web Developer after three months.',
    ],
    stack: [],
  },
];

export const projects = [
  {
    id: 'nxmap',
    name: 'NxMap',
    number: '01',
    category: 'Emissions Mapping & Integration',
    role: 'Front-End Developer',
    period: 'Jul 2023 — Jul 2025',
    description:
      'A corporate emissions mapping platform designed to help organizations visualize, monitor, and manage their greenhouse gas emissions data. It provides tools for analyzing emissions information, tracking environmental performance, and integrating data with external enterprise systems to support more effective sustainability management. Curated in accordance with the Greenhouse Gas Protocol methodology (ISO 14064-1/-2) and assured by Bureau Veritas.',
    contributions: [
      'Developed and maintained Excel upload and import functionality.',
      'Implemented Excel download and export features.',
      'Worked on Excel template generation.',
      'Implemented Excel data validation and mapping.',
      'Handled custom Excel processing.',
      'Worked on batch upload functionality.',
      'Contributed to Excel report generation.',
      'Developed and maintained user management functionality.',
      'Fixed application bugs and improved the user interface.',
    ],
    detailed: true,
    // TODO: shared initial stack — verify per project and edit freely.
    // Approved list only: React.js, JavaScript, Node.js, MongoDB,
    // Bootstrap, Material UI (MUI), Tailwind CSS.
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
      highlights: [
        'GHG Protocol methodology',
        'ISO 14064-1/-2',
        'Bureau Veritas assured',
        'GHG emissions tracking',
        'Environmental data disclosure',
        'External system integration',
        'Enterprise decarbonization',
      ],
    screenshot: '/projects/nxmap.png', // optional: drop the file in public/projects/ and set e.g. "/projects/nxstart.png"
    links: { live: null, github: null }, // TODO: add URLs when available
    visual: 'map',
    tint: 'lavender',
    url: 'nxmap',
  },
  {
    id: 'nxstart',
    name: 'NxStart',
    number: '02',
    category: 'ESG & Carbon Management',
    role: 'Web Developer',
    period: null,
    description:
      'An enterprise ESG and carbon management platform designed to help organizations collect, organize, monitor, and analyze environmental data. It supports corporate greenhouse gas emissions tracking, sustainability data management, and ESG reporting, providing businesses with better insights into their environmental impact and sustainability performance.',
    contributions: [
      'Front-end and back-end development of the platform.',
      'Developed the organization feature and user management functionality.',
      'Built and maintained batch upload functionality.',
      'Fixed application bugs across the platform.',
    ],
    detailed: true,
    // TODO: shared initial stack — verify per project and edit freely.
    // Approved list only: React.js, JavaScript, Node.js, MongoDB,
    // Bootstrap, Material UI (MUI), Tailwind CSS.
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
      highlights: [
        'ESG & carbon management',
        'GHG emissions tracking',
        'Sustainability reporting',
        'Passkey sign-in',
      ],
    screenshot: '/projects/nxstart.png', // optional: drop the file in public/projects/ and set e.g. "/projects/nxstart.png"
    links: { live: null, github: null }, // TODO: add URLs when available
    visual: 'start',
    tint: 'pink',
    url: 'nxstart',
  },
  {
    id: 'blue-onion',
    name: 'Blue Onion',
    number: '03',
    category: 'Web Collaboration Platform',
    role: 'Junior Web Developer',
    period: 'Jul 2024 — Sep 2025',
    description:
      'A web-based collaboration platform designed to provide users with convenient access to integrated web applications. It offers a streamlined navigation experience, allowing users to access the connected platform through dedicated buttons while maintaining a distinct visual identity and user interface.',
    contributions: [
      'Developed and improved user interface components.',
      'Implemented UI refinements to improve usability and consistency.',
      'Identified and fixed application bugs.',
      'Maintained and improved existing frontend functionality.',
    ],
    detailed: false,
    // TODO: shared initial stack — verify per project and edit freely.
    // Approved list only: React.js, JavaScript, Node.js, MongoDB,
    // Bootstrap, Material UI (MUI), Tailwind CSS.
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
      highlights: [
        'Web collaboration platform',
        'Integrated web applications',
        'Streamlined navigation',
      ],
    screenshot: '/projects/blueonion.png', // optional: drop the file in public/projects/ and set e.g. "/projects/nxstart.png"
    links: { live: null, github: null }, // TODO: add URLs when available
    visual: 'onion',
    tint: 'blue',
    url: 'blue-onion',
  },
  {
    id: 'nxplan',
    name: 'NxPlan',
    number: '04',
    category: 'Decarbonisation Planning',
    role: 'Junior Web Developer',
    period: 'Sep 2024 — Dec 2024',
    description:
      'A decarbonisation planning platform that helps organizations develop and evaluate strategies for reducing their carbon emissions. It enables businesses to explore emission-reduction scenarios, simulate potential outcomes, and create structured decarbonisation plans based on their emissions data and sustainability targets.',
    contributions: [
      'Tested the platform and its features.',
      'Identified and fixed application bugs.',
      'Verified fixes and supported ongoing improvements.',
    ],
    detailed: false,
    // TODO: shared initial stack — verify per project and edit freely.
    // Approved list only: React.js, JavaScript, Node.js, MongoDB,
    // Bootstrap, Material UI (MUI), Tailwind CSS.
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
      highlights: [
        'Net-zero planning',
        'Emission-reduction scenarios',
        'Transparent reporting',
      ],
    screenshot: '/projects/nxplan.png', // optional: drop the file in public/projects/ and set e.g. "/projects/nxstart.png"
    links: { live: null, github: null }, // TODO: add URLs when available
    visual: 'plan',
    tint: 'cream',
    url: 'nxplan',
  },
];

export const education = {
  major: 'English',
  level: 'Third Year',
  status: 'Awaiting Fourth Year (Final)',
    location: 'Mandalay, Myanmar',
  details: [
    { label: 'Location', value: 'Mandalay, Myanmar' },
    { label: 'Field of study', value: 'English major' },
    { label: 'Academic level', value: 'Third Year · awaiting Final Year' },
  ],
  jlpt: ['N5', 'N4', 'N3', 'N2', 'N1'],
  jlptExam: 'N3',
  jlptStudying: 'N2',
  itpec: ['IP', 'FE', 'AP'],
  itpecPreparing: ['IP', 'FE'],
institution: 'Yadanabon University',
  languages: [
    {
      name: 'English',
      note: 'Intermediate (Level 6) — certified.',
      tag: 'Level 6 · Certified',
    }, // TODO: re-add certificate link/scan if the document turns up
    {
      name: 'Japanese · 日本語',
      note: 'JLPT N3 examination completed — result pending.',
      tag: 'N3 · learning N2',
    },
  ],
};

export const certifications = [
  // Real certificates (from LinkedIn). TODO: optionally add `link`
  // (the "Show credential" URL from LinkedIn) or `image` for each entry.
  {
    title: 'Professional Web Developer Course',
    issuer: 'FairWay Technology',
    year: 'Mar 2026',
    credential: 'PWD-2-O-3-854',
    image: '/certificates/fairway-pwd2-certificate-thumb.png',
    link: 'https://fairway-main-v5kqlh.laravel.cloud/profile/certificate/1396',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: 'Jan 2026',
    credential: 'hsuhninhtet-rwdv9',
    image: null,
    link: 'https://www.freecodecamp.org/certification/hsuhninhtet/responsive-web-design-v9',
  },
  {
    title: 'Professional Web Developer Course',
    issuer: 'FairWay Technology',
    year: 'Oct 2025',
    credential: 'PWD-1-O-2-854',
    image: '/certificates/fairway-pwd1-certificate-thumb.png',
    link: 'https://fairway-main-v5kqlh.laravel.cloud/profile/certificate/670',
  },
  {
    title: 'Legacy Responsive Web Design V8',
    issuer: 'freeCodeCamp',
    year: 'Jan 2026',
    credential: 'hsuhninhtet-rwd',
    image: null,
    link: 'https://www.freecodecamp.org/certification/hsuhninhtet/responsive-web-design',
  },
  {
    title: 'ITPEC IP & FE Examinations',
    issuer: 'ITPEC — Information Technology Professionals Examination',
    year: 'In preparation',
    image: null,
    link: null,
  },
];

export const contact = {
  intro:
    'Have a project in mind or an opportunity to discuss? I’d love to hear from you.',
  note: 'This form opens your email app with everything pre-filled — nothing is stored or sent without you.',
  status: 'Currently accepting new opportunities.',
};

/* --------------------------------------------------------------------------
   UI strings + section headings (English) — see content.mm.js / content.jp.js
   for the Burmese and Japanese packs (language switcher in the navbar).
   -------------------------------------------------------------------------- */
export const ui = {
  heroHi: "Hi, I'm",
  viewProjects: 'View My Projects',
  contactMe: 'Contact Me',
  downloadCv: 'Download CV',
  downloadCvPdf: 'Download CV (PDF)',
  downloadPortfolioPdf: 'Download Portfolio (PDF)',
  sayHello: 'Say hello',
  send: 'Send message',
  form: {
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    phName: 'Aung Aung',
    phEmail: 'you@example.com',
    phSubject: 'What’s this about?',
    phMessage: 'Tell me about your team, your project, or just say hi…',
    errName: 'Please tell me your name.',
    errEmail: 'I need your email to reply.',
    errEmailBad: 'That email doesn’t look quite right.',
    errSubject: 'A short subject helps me reply faster.',
    errMessage: 'A few more words would help — at least 10 characters.',
    sentThanks: 'Thank you,',
    sentBody:
      'Your email app should be opening with your message pre-filled. If it didn’t, write to me directly at',
  },
  workLabel: 'What I worked on',
  platformHighlights: 'Platform highlights',
  projectWord: 'Project',
  liveDemo: 'Live demo',
  credentialHint: 'Credential IDs shown — add certificate links or scans in src/data/content.js.',
  footerText: 'built with ♥ and React.',
};

export const headings = {
  about: { eyebrow: 'About me', title: 'Code with calm, design with care.' },
  skills: {
    eyebrow: 'Skills',
    title: 'My toolbox',
    lead: 'The technologies I reach for every day, grouped by how I use them — plus the ones I’m currently adding to the shelf.',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I’ve grown',
    lead: 'I joined Kumo Solutions in Mandalay as a web development intern in July 2023 — promoted to Junior Web Developer after three months, and stepping up to Web Developer from January 2026.',
  },
  education: {
    eyebrow: 'Education & Certifications',
    title: 'Foundations & credentials',
    lead: 'Ongoing university studies, professional certificates, and the languages I work and grow in.',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Work I’m proud of',
    lead: 'A selection of platforms I’ve contributed to — from emissions mapping and Excel data workflows to collaboration and planning tools, shown with their real interfaces.',
  },
  contact: { eyebrow: 'Contact', title: 'Let’s make something lovely.' },
};
