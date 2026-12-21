import {
  PORTFOLIO_CATEGORIES,
  type ServiceItem,
  type MetricItem,
  type WhyChooseItem,
  type FaqItem,
  type CapabilityGroup,
  type ProjectItem,
  type DesignItem,
  type PortfolioCategory,
  type PortfolioItem,
} from './types';

export const PROFILE = {
  name: 'Francis Amoako',
  brand: 'GraceGate',
  role: 'UI/UX & Graphic Designer · Web & Mobile Developer · Motion Designer · Cybersecurity',
  availability: 'Open to remote full-time, contract & freelance',
};

export const CONTACT = {
  email: 'gracefrancis0895@gmail.com',
  phone: '+233 55 405 7773',
  /** tel: link used by every call button */
  phoneHref: 'tel:+233554057773',
  whatsapp: 'https://wa.me/233554057773',
  /** Cal.com scheduling page opened by every "Book a call" button */
  bookingUrl: 'https://cal.com/gracegate-9ies',
  snapchat: 'https://www.snapchat.com/add/gracegate_inc',
  snapchatHandle: 'gracegate_inc',
  location: 'Accra, Ghana',
  timezone: 'Remote (GMT)',
};

// Order follows the page flow so the scroll-spy highlight moves in sequence.
export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Discover', description: 'We agree on goals, audience, scope and timeline, and I map out exactly what will be delivered.' },
  { step: '02', title: 'Design', description: 'User flows, wireframes and high-fidelity visuals, or flyer and brand concepts, refined with your feedback.' },
  { step: '03', title: 'Build & Secure', description: 'Responsive websites, apps and motion assets, built with security in from day one and tested before launch.' },
  { step: '04', title: 'Launch & Support', description: 'Hand-over of final files or deployment of your product, with follow-up support, fixes and security checks.' },
];

export const STATS = [
  { value: 0, suffix: '', label: 'Portfolio pieces' }, // filled in from PORTFOLIO_ITEMS
  { value: 6, suffix: '', label: 'Services' },
  { value: 3, suffix: '', label: 'Certifications' },
  { value: 7, suffix: '+', label: 'Years in tech' },
];

export const HERO_DATA = {
  name: 'GraceGate',
  badge: 'Design · Development · Cybersecurity',
  tagline: 'Designer · Developer · Motion Designer · Cybersecurity',
  description:
    'Through GraceGate I turn ideas into clean interfaces, fast websites, mobile apps and scroll-stopping visuals, with security built in from day one.',
};

export const METRICS_DATA: MetricItem[] = [
  { value: 'Design', label: 'UI/UX, brand & motion' },
  { value: 'Build', label: 'Web & mobile apps' },
  { value: 'Secure', label: 'Pen-testing & hardening' },
];

export const TRUSTED_BRANDS = [
  'Figma',
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
  'PostgreSQL',
  'MongoDB',
  'Python',
  'Vercel',
  'AWS',
  'GitHub',
  'Kali Linux',
  'Burp Suite',
  'Wireshark',
  'Nmap',
];

/** Skills grouped by discipline, shown in the Capabilities section. */
export const CAPABILITIES: CapabilityGroup[] = [
  { category: 'Design', iconName: 'Palette', items: ['UI/UX & product design', 'Figma', 'Brand identity', 'Flyers & print', 'Motion graphics'] },
  { category: '3D & Visualization', iconName: 'Box', items: ['Blender', 'Cycles rendering', 'Hard-surface & product modeling', 'Architectural visualization', 'Lighting, shading & materials'] },
  { category: 'Frontend', iconName: 'Code2', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Accessibility (WCAG)', 'QR codes'] },
  { category: 'Backend & data', iconName: 'Database', items: ['Supabase', 'PostgreSQL', 'Row-Level Security', 'Role-based access', 'REST APIs', 'MongoDB', 'Python', 'Excel/report exports'] },
  { category: 'Security', iconName: 'ShieldCheck', items: ['Penetration testing', 'Vulnerability assessment', 'Burp Suite', 'Kali Linux', 'Nmap & Wireshark', 'CSP & security headers'] },
  { category: 'Cloud & delivery', iconName: 'Cloud', items: ['Vercel', 'AWS', 'GitHub', 'CI/CD', 'Core Web Vitals'] },
];

/** The services, in the order they appear on the CV ("What I deliver"). */
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    iconName: 'PenTool',
    description: 'Interfaces designed around how your customers actually behave — researched, wireframed and prototyped so the finished product is intuitive, on-brand and built to convert.',
    features: [
      'User flows and information architecture',
      'Wireframes and interactive Figma prototypes',
      'High-fidelity interfaces for web and mobile',
      'Design systems and reusable components',
    ],
  },
  {
    id: 'websites',
    title: 'Website Development',
    iconName: 'Globe',
    description: 'Fast, responsive business sites, landing pages and online stores built on a modern stack — engineered to load quickly, rank well and stay secure from launch.',
    features: [
      'Business websites and landing pages',
      'E-commerce stores (Next.js / React)',
      'Responsive on every screen size',
      'Security-hardened forms, auth and hosting',
    ],
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    iconName: 'Smartphone',
    description: 'Mobile app interfaces and builds with smooth, intuitive flows and a secure backend — taken from first sketch to a product your users trust.',
    features: [
      'App UI design and prototyping',
      'Clean, intuitive navigation and flows',
      'API and database integration (MongoDB)',
      'Secure authentication and data handling',
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design & Branding',
    iconName: 'Palette',
    description: 'Logos, brand systems, flyers and social creatives that make a business look established and premium — consistent across print and every screen.',
    features: [
      'Event, menu and campaign flyers & posters',
      'Social media creatives',
      'Logo design and brand identity systems',
      'Print- and digital-ready files',
    ],
  },
  {
    id: 'motion',
    title: 'Motion Graphics',
    iconName: 'Clapperboard',
    description: 'Logo animations, promos and short-form videos with a professional, high-production feel — made to stop the scroll and lift a brand.',
    features: [
      'Logo animations and reveals',
      'Animated promos and ad creatives',
      'Short-form social videos',
      'Formats sized for every platform',
    ],
  },
  {
    id: '3d-visualization',
    title: '3D & Product Visualization',
    iconName: 'Box',
    description: 'Photoreal 3D renders that show a product or building before it exists — modelled, textured and lit in Blender for store pages, pitch decks, ads and architectural previews.',
    features: [
      'Hard-surface and product modelling',
      'Architectural and interior visualization',
      'Studio lighting, materials and shading',
      'High-resolution still renders (Cycles)',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    iconName: 'ShieldCheck',
    description: 'Penetration testing, vulnerability assessments and hardening — finding and fixing the weaknesses that put customer data and reputation at risk.',
    features: [
      'Web application penetration testing',
      'Vulnerability assessment & remediation guidance',
      'Network security and monitoring',
      'Log analysis and security hardening',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Freelance Designer & Developer',
    org: 'GraceGate · Self-employed',
    period: 'Independent · Remote',
    points: [
      'Design flyers, posters, social media graphics and motion graphics for businesses and events.',
      'Design and build responsive websites and mobile app interfaces, from UI/UX concept to launch.',
      'Building a mobile-responsive e-commerce website (Next.js) for GraceGate Store, an electronics accessories retailer.',
    ],
  },
  {
    role: 'Cybersecurity & Software Support (National Service)',
    org: 'CEQA Foods and Beverages Ghana Ltd. (Pizzaman–Chickenman)',
    period: '2023 – Present',
    points: [
      'Supported penetration testing and vulnerability identification across internal systems.',
      'Secured web applications through testing and remediation support.',
      'Contributed to software development and web system maintenance with security in mind.',
      'Worked with IT teams to improve reliability and reduce exposure to common attack vectors.',
    ],
  },
  {
    role: 'Networking Intern',
    org: 'University Information Technology Services (UITS)',
    period: '2022 – 2023',
    points: [
      'Configured and maintained enterprise routers, switches and firewalls.',
      'Monitored network traffic to detect anomalies and potential vulnerabilities.',
      'Documented network configurations, security procedures and troubleshooting guides.',
    ],
  },
];

export const CERTIFICATIONS: { title: string; issuer: string; year?: string; detail?: string }[] = [
  { title: 'Cybersecurity and Mobility', issuer: 'Kennesaw State University (Coursera)', year: '2020' },
  { title: 'AWS Cloud Computing', issuer: 'ALX Africa' },
];

export const ACTIVITIES = [
  'SCISA DigiTech Festival – Google Masterclass (2021)',
  'Code Afrique Program – Computing & Science Track (2019)',
];

export const WHY_CHOOSE_DATA: WhyChooseItem[] = [
  {
    iconName: 'Layers',
    title: 'Design, build and secure in one place',
    description: 'One person takes your idea from concept to interface to launch, so nothing gets lost between a designer, a developer and a security consultant.',
  },
  {
    iconName: 'Shield',
    title: 'Security built in from day one',
    description: 'A cybersecurity background in penetration testing and vulnerability assessment, so the products I build are not just good-looking, but robust and safe.',
  },
  {
    iconName: 'Activity',
    title: 'Scroll-stopping visuals',
    description: 'Flyers, brand identities and motion graphics designed to grab attention and make a business instantly recognisable.',
  },
  {
    iconName: 'Code',
    title: 'Modern, responsive builds',
    description: 'Fast websites and app interfaces in Next.js and React that work beautifully on every screen size.',
  },
  {
    iconName: 'CheckCircle',
    title: 'Reliable and remote-ready',
    description: 'Fast turnaround and comfortable working remotely across time zones from Accra, Ghana (GMT).',
  },
];

/** Development and security projects (design work lives in DESIGN_DATA). */
const PORTFOLIO_DATA: ProjectItem[] = [
  {
    id: 't1',
    title: 'Waterfront villa visualization',
    client: 'Personal project',
    category: '3D & Visualization',
    tag: 'Architectural render · Blender',
    description: 'A modern two-storey waterfront villa modelled and rendered in Blender (Cycles). A timber-screened upper floor, glazed living spaces and a landscaped seawall, lit for dusk with a warm interior glow against a soft evening sky.',
    technologies: ['Blender', 'Cycles', '3D Modeling', 'Lighting', 'Architectural viz'],
    src: '/projects/villa.webp',
    width: 1600,
    height: 936,
    fit: 'cover',
  },
  {
    id: 't2',
    title: 'Drone kit product visualization',
    client: 'Personal study',
    category: '3D & Visualization',
    tag: 'Product render · Blender',
    description: 'A hard-surface product-visualization study of a compact camera drone and its full kit — airframe, controller, spare batteries, ND filters and carry case — modelled and rendered in Blender (Cycles) under studio lighting. A personal study, not affiliated with any brand.',
    technologies: ['Blender', 'Cycles', 'Hard-surface modeling', 'Product viz', 'Studio lighting'],
    src: '/projects/drone-kit.webp',
    width: 1600,
    height: 1247,
    fit: 'cover',
  },
  {
    id: 'b1',
    title: 'Santiago Bernabéu — cinematic tour',
    client: 'Personal project',
    category: '3D & Visualization',
    tag: 'Stadium film · Blender',
    description: 'A cinematic fly-through of a Santiago Bernabéu-inspired stadium, modelled, lit and animated in Blender (Cycles). The 30-second tour sweeps from an aerial exterior into the bowl, moves through the retractable roof opening and closing, and ends under the floodlights at night.',
    technologies: ['Blender', 'Cycles', '3D Modeling', 'Animation', 'Lighting'],
    src: '/projects/bernabeu/01-exterior.webp',
    video: '/projects/bernabeu/tour.mp4',
    width: 1600,
    height: 900,
    fit: 'cover',
  },
  {
    id: 'b2',
    title: 'Santiago Bernabéu — render stills',
    client: 'Personal project',
    category: '3D & Visualization',
    tag: 'Stadium renders · Blender',
    description: 'Still renders of the same Santiago Bernabéu-inspired stadium built in Blender (Cycles), showing four moments: the exterior by day with the retractable roof open, the interior bowl at pitch level, the lit bowl from above at night, and the retractable roof closing over the pitch.',
    technologies: ['Blender', 'Cycles', 'Architectural viz', 'Lighting'],
    src: '/projects/bernabeu/02-interior-bowl.webp',
    width: 1600,
    height: 900,
    fit: 'cover',
  },
  {
    id: 'l1',
    title: 'Kele Bites logo',
    client: 'Kele Bites',
    category: 'Logos & Branding',
    tag: 'Logo Design',
    description: 'Wordmark and logo for Kele Bites, a kelewele food business: a bold gold display cap "Kele" paired with a flowing white script "Bites" on black, with a subtle patterned texture for a premium, appetising feel.',
    src: '/projects/kele-bites-logo.webp',
    width: 1600,
    height: 928,
    fit: 'cover',
  },
  {
    id: 'w1',
    title: 'GraceGate Store e-commerce website',
    client: 'GraceGate Store',
    category: 'Websites & Apps',
    tag: 'E-commerce · In progress',
    description: 'UI/UX design and Next.js build of a mobile-responsive e-commerce website for GraceGate Store, an electronics accessories retailer: hero carousel, category filters, product cards with ratings and offers, search and cart.',
    technologies: ['Next.js', 'React', 'UI/UX', 'Responsive Design'],
    src: '/projects/gracegate-store-homepage.webp',
    width: 1214,
    height: 1295,
    fit: 'cover',
  },
  {
    id: 'w2',
    title: 'GraceGate Portfolio & CMS',
    client: 'GraceGate',
    category: 'Websites & Apps',
    tag: 'Full-stack · Design, build & secure',
    description: 'The site you are on now — designed, built and secured end to end. An animated Next.js and React front end backed by a custom Supabase CMS and admin dashboard, so every section can be edited without touching code. Built with Row-Level Security, a production Content-Security-Policy and security headers throughout.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'],
    src: '/projects/gracegate-portfolio-site-v3.webp',
    width: 1440,
    height: 900,
    fit: 'cover',
  },
  {
    id: 'w3',
    title: 'Hunter marketplace',
    client: 'Hunter',
    category: 'Websites & Apps',
    tag: 'Marketplace · In progress',
    description: 'A Ghana-first marketplace for booking hostels, hotels, apartments, events and local services, plus bus tickets and repairs. Includes a customer site, a Hunter Business portal for providers and an admin console, backed by a NestJS API with tested booking concurrency.',
    technologies: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'PostGIS', 'MapLibre'],
    src: '/projects/hunter-marketplace.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w4',
    title: 'PRAM Store online shop',
    client: 'PRAM Limited',
    category: 'Websites & Apps',
    tag: 'E-commerce',
    description: 'Online store for PRAM Limited, a trading company in Accra and Guangzhou, selling cars, perfumes, clothing and tissue to buyers in Jamaica, the USA, Canada and the UK. Prices in USD, PayPal, bank transfer or Alipay checkout, and an admin panel for products and orders.',
    technologies: ['Next.js', 'Prisma', 'Tailwind CSS', 'PayPal'],
    src: '/projects/pram-store.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w5',
    title: 'Pop Daddy gadget store',
    client: 'Pop Daddy',
    category: 'Websites & Apps',
    tag: 'E-commerce',
    description: 'Storefront and admin dashboard for a Ghanaian gadget shop selling iPhones, iPads, audio gear and accessories, priced in cedis. Customers browse by category and order online; the owner manages products, stock and orders from the dashboard.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    src: '/projects/pop-daddy.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w6',
    title: 'GraceGate Store Manager',
    client: 'GraceGate Store',
    category: 'Websites & Apps',
    tag: 'Business app · PWA',
    description: 'Private stock, sales, payments and expenses app for GraceGate Store, with a point-of-sale screen, receipts, returns and profit reports in GHS and USD. Installs as a PWA. Owner-only sign-in on Supabase, with 32 database tests covering the business rules.',
    technologies: ['Next.js', 'Supabase', 'PostgreSQL', 'Recharts', 'PWA'],
    src: '/projects/gracegate-store-manager.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w7',
    title: 'Kele Bites operations dashboard',
    client: 'Kele Bites',
    category: 'Websites & Apps',
    tag: 'Dashboard',
    description: 'Operations dashboard for a kelewele food business with several branches: sales recording, ingredient stock with reorder alerts, recipe costing, expenses, daily reports and announcements, with role-based access for admins, managers and staff.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    src: '/projects/kele-bites-dashboard.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w8',
    title: 'SkyDrop drone delivery dashboard',
    client: 'SkyDrop',
    category: 'Websites & Apps',
    tag: 'Dashboard · Concept',
    description: 'Operations dashboard for a drone delivery service: deliveries, drone fleet control, live flight tracking on a map, analytics and role-based logins. Flights are simulated so the full workflow can be demonstrated without hardware.',
    technologies: ['Next.js', 'React', 'MapLibre', 'Tailwind CSS'],
    src: '/projects/skydrop-dashboard.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w9',
    title: 'TCDA National Service Portal',
    client: 'Tree Crops Development Authority',
    category: 'Websites & Apps',
    tag: 'NSS portal · Prototype',
    description:
      "Front end for the Tree Crops Development Authority's National Service portal. NSS personnel register with email verification, complete a full application with background-check and checklist steps, track HR review on a dashboard and download a QR-coded slip. Separate HR and admin portals add role-based access, a review queue with filtering and bulk actions, task assignment, posting-location and application-period controls, audit logs and Excel report exports — with two-step staff sign-in, idle-session timeout and WCAG 2.2 AA accessibility throughout. Built as a front-end prototype with a mock data layer.",
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'ExcelJS', 'QR codes'],
    src: '/projects/tcda-personnel-portal.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w10',
    title: 'Favorie Foods website',
    client: 'Favorie Foods',
    category: 'Websites & Apps',
    tag: 'Website',
    description: 'Website for Favorie Foods, an ice cream and food brand, presenting the menu and brand story under the line Serving your favorite doses of happiness, with a responsive layout for phone and desktop.',
    technologies: ['Next.js', 'React'],
    src: '/projects/favorie-foods.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w11',
    title: 'Charismatic Evangelicals church website',
    client: 'Charismatic Evangelicals',
    category: 'Websites & Apps',
    tag: 'Website',
    description: 'Church website with campus finder, service times in Ghana time, event highlights, giving, fellowship pages and a public prayer wall. Covers Accra, Kumasi and Tema campuses.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/f-gracegate/CE-Website',
    src: '/projects/charismatic-evangelicals-site.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w12',
    title: 'Figure Craft landing page',
    client: 'Figure Craft',
    category: 'Websites & Apps',
    tag: 'Landing page',
    description: 'Landing page for a studio that makes custom 3D collectible figures from films, games and comics, with Ukrainian copy, collection, process and contact sections and an order call to action. Product photos are placeholders until the client supplies them.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/f-gracegate/figure-craft',
    src: '/projects/figure-craft.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w13',
    title: 'GraceGate HR landing page',
    client: 'GraceGate HR',
    category: 'Websites & Apps',
    tag: 'Landing page',
    description: 'Landing page for GraceGate HR, an HR software product, with feature and solution menus, a free-trial call to action and a demo request form.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/f-gracegate/gracegate-hr',
    src: '/projects/gracegate-hr.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w14',
    title: 'GTM task management app',
    client: 'GraceGate',
    category: 'Websites & Apps',
    tag: 'Mobile web app',
    description: 'GraceGate Task Management, a mobile-first to-do app for adding, organising and completing tasks in a phone-sized interface.',
    technologies: ['React', 'Vite', 'TypeScript'],
    repoUrl: 'https://github.com/f-gracegate/GTM',
    src: '/projects/gtm-task-app.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'w15',
    title: 'Workout Countdown interval builder',
    client: 'GraceGate',
    category: 'Websites & Apps',
    tag: 'Web app',
    description: 'A workout interval builder: preset templates, custom 30-second rounds with colour themes, a live countdown preview with sound options, and a renderer that exports countdown videos for Reels and TikTok.',
    technologies: ['React', 'Vite', 'TypeScript'],
    repoUrl: 'https://github.com/f-gracegate/Workout-Countdown',
    src: '/projects/workout-countdown.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'c1',
    title: 'SME Cybersecurity Monitoring Platform',
    client: 'Project 01 of 26',
    category: 'Cybersecurity',
    tag: 'Security Monitoring',
    description: 'Monitors Ghanaian small businesses\' websites, domains, computers and networks (TLS, DNS, email security, Wazuh, Suricata, Zeek), groups alerts into incidents with encrypted evidence, and tracks a posture score and verified fixes. Multi-tenant, with MFA, an audit trail and mobile apps; ready for a pilot.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Flutter', 'Wazuh', 'Suricata', 'Zeek', 'Docker'],
    repoUrl: 'https://github.com/f-gracegate/sme-cyber-monitor',
    src: '/projects/sme-cyber-monitor.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'c2',
    title: 'Phishing and Scam Detection Platform',
    client: 'Project 02 of 26',
    category: 'Cybersecurity',
    tag: 'Threat Detection',
    description: 'Checks suspicious links, websites, emails, SMS, WhatsApp messages and QR codes against rules for Ghanaian scams such as fake MoMo reversals, showing the risk, the evidence and what to do next. Websites are fetched in an isolated container with SSRF checks. Web, browser extension and mobile apps.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Browser Extension (MV3)', 'Flutter', 'Docker'],
    repoUrl: 'https://github.com/f-gracegate/phishing-scam-detection',
    src: '/projects/phishing-scam-detection.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'c3',
    title: 'Financial Fraud Detection Platform',
    client: 'Project 03 of 26',
    category: 'Cybersecurity',
    tag: 'Fraud Detection',
    description: 'Real-time fraud scoring for banks, fintechs and mobile money operators across 20 patterns, including account takeover, SIM swap and mule accounts. Transactions arrive through a signed API with replay protection; fraud teams get explained alerts, four-eyes investigations and an analyst app.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js', 'Flutter', 'Docker'],
    repoUrl: 'https://github.com/f-gracegate/financial-fraud-detection',
    src: '/projects/financial-fraud-detection.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'c4',
    title: 'Identity and Access Management Platform',
    client: 'Project 04 of 26',
    category: 'Cybersecurity',
    tag: 'Identity & Access',
    description: 'Keycloak-based sign-in, MFA, passkeys and single sign-on (OIDC, SAML), with joiner-mover-leaver lifecycle, SCIM provisioning, access requests and reviews, and time-limited privileged access with break glass. Hash-chained audit log, row-level tenant isolation and a mobile approvals app.',
    technologies: ['Keycloak', 'Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Flutter', 'Docker'],
    repoUrl: 'https://github.com/f-gracegate/identity-access-management',
    src: '/projects/identity-access-management.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 'c5',
    title: 'Vulnerability Assessment and Management Platform',
    client: 'Project 05 of 26',
    category: 'Cybersecurity',
    tag: 'Vulnerability Management',
    description: 'Scans only assets with documented permission, using isolated workers with Nuclei, OWASP ZAP, OpenVAS and Trivy. Findings are enriched with NVD, CISA KEV and EPSS data and ranked by a 0 to 100 priority score; a fix only counts once a rescan confirms it.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Nuclei', 'OWASP ZAP', 'OpenVAS', 'Trivy', 'Next.js', 'Docker'],
    repoUrl: 'https://github.com/f-gracegate/vulnerability-management',
    src: '/projects/vulnerability-management.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 's5',
    title: 'Role-Based Access Control for an Operations Dashboard',
    client: 'Kele Bites',
    category: 'Cybersecurity',
    tag: 'Access Control',
    description: 'Designed and built role-based access for the Kele Bites operations dashboard. Four roles (Super Admin, Manager, Staff, Viewer) each see only the pages and actions they need: staff can record sales but can\'t edit stock or open the Admin area, and viewers have read-only access. The in-app role switcher was removed, so a user\'s role comes only from their staff account.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Access Control'],
    src: '/projects/kele-bites-role-access.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 's6',
    title: 'Input Validation for a Public Prayer-Request API',
    client: 'Charismatic Evangelicals',
    category: 'Cybersecurity',
    tag: 'Secure Development',
    description: 'Built the server-side API behind the church website\'s public prayer wall with untrusted input in mind. Requests with missing fields are rejected, names and messages are trimmed and length-limited, categories are checked against an allow-list, and content is rendered as plain text so submitted HTML or scripts can\'t run on the page.',
    technologies: ['Next.js API Routes', 'TypeScript', 'Input Validation'],
    src: '/projects/ce-website-prayer-api.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 's7',
    title: 'Cybersecurity awareness training video',
    client: 'GraceGate',
    category: 'Cybersecurity',
    tag: 'Security Awareness',
    description: 'An interactive 60-second security awareness video covering public Wi-Fi safety and WhatsApp phishing, with narration, subtitles and playback controls.',
    technologies: ['React', 'Vite', 'Express', 'TypeScript'],
    repoUrl: 'https://github.com/f-gracegate/Cybersecurity-video-game',
    src: '/projects/cyber-training-video.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
  {
    id: 's4',
    title: 'Ethical Brute-Force Decryption Script',
    client: 'Academic project',
    category: 'Cybersecurity',
    tag: 'Python Security',
    description: 'A Python security script demonstrating ethical brute-force decryption concepts, showing why strong, high-entropy passwords matter.',
    technologies: ['Python', 'Bash', 'Git'],
    src: '/projects/python-brute-force-script.webp',
    width: 1200,
    height: 896,
    fit: 'cover',
  },
];

const DESIGN_DATA: DesignItem[] = [
  {
    id: 'd1',
    title: 'Good Food, Good Vibes campaign flyer',
    client: 'Chez Amis Bar & Grill',
    type: 'Flyer',
    description: 'Promotional flyer featuring the brand ambassadors, opening hours, ordering lines and location, built around a bold diamond photo grid in the brand’s green and red.',
    src: '/designs/chez-amis-flyer-celebrity.webp',
    width: 1414,
    height: 2000,
    fit: 'cover',
  },
  {
    id: 'd2',
    title: 'Bite Into Happiness menu flyer',
    client: 'Chez Amis Bar & Grill',
    type: 'Flyer',
    description: 'Menu-led variation of the campaign highlighting burgers, shawarma, hotdogs and sandwiches with food photography and clear calls to order.',
    src: '/designs/chez-amis-flyer-menu.webp',
    width: 1414,
    height: 2000,
    fit: 'cover',
  },
  {
    id: 'd8',
    title: 'FOMC News Live Trading flyer',
    client: 'Roadmoney Forex Academy',
    type: 'Flyer',
    description: 'Social flyer announcing a live FOMC-news trading stream on TikTok: bold headline, learning outcomes, date and time across ET, GMT and WAT, and a rising candlestick chart in the academy’s black and gold.',
    src: '/designs/roadmoney-forex-fomc-flyer.webp',
    width: 1080,
    height: 1080,
    fit: 'cover',
  },
  {
    id: 'd7',
    title: 'Websites & Motion Graphics promo',
    client: 'GraceGate Technologies',
    type: 'Flyer',
    description: 'Promotional flyer for GraceGate Technologies’ website and motion graphics services, with service cards, an illustrated browser and video mock-up, and contact details.',
    src: '/designs/gracegate-technologies-promo-flyer.webp',
    width: 1600,
    height: 1600,
    fit: 'cover',
  },
  {
    id: 'd3',
    title: 'Wynprint Media Logo',
    client: 'Wynprint Media',
    type: 'Logo',
    description: 'App-style wordmark for a print and media studio. The “W” is built from CMYK-coloured strokes, nodding to the print process.',
    src: '/designs/wynprint-media-logo.webp',
    width: 1886,
    height: 687,
    fit: 'contain',
  },
  {
    id: 'd4',
    title: 'GraceGate Store Logo',
    client: 'GraceGate Store',
    type: 'Logo',
    description: 'Retail extension of the GraceGate identity, pairing the GG monogram with a shopping-bag motif.',
    src: '/designs/gracegate-store-logo.webp',
    width: 1254,
    height: 1254,
    fit: 'contain',
  },
  {
    id: 'd5',
    title: 'MTCrestmark Brand Identity',
    client: 'MTCrestmark Enterprise',
    type: 'Brand identity',
    description: 'Complete logo system: horizontal and stacked lockups, circular seals and an app icon, each in light and dark green variants.',
    src: '/designs/mtcrestmark-brand-sheet.webp',
    width: 1672,
    height: 692,
    fit: 'contain',
  },
  {
    id: 'd6',
    title: 'Drop-Ball Logo Reveal',
    client: 'GraceGate Technologies',
    type: 'Motion graphic',
    description: 'Animated logo sting: a glossy brand-purple sphere drops, bounces with a ripple and morphs into the GraceGate Technologies logo and its tagline.',
    src: '/designs/gracegate-technologies-logo-motion-poster.webp',
    video: '/designs/gracegate-technologies-logo-motion.mp4',
    hasAudio: true,
    width: 1080,
    height: 1080,
    fit: 'cover',
  },
  {
    id: 'd9',
    title: 'Website Packages animated rate card',
    client: 'GraceGate Technologies',
    type: 'Motion graphic',
    description: 'Animated 2026 rate card for social media: the package table, add-ons and call to action build in one after another.',
    src: '/designs/website-rate-card-animation-poster.webp',
    video: '/designs/website-rate-card-animation.mp4',
    width: 1080,
    height: 1350,
    fit: 'cover',
  },
  {
    id: 'd10',
    title: 'Motion Packages animated rate card',
    client: 'GraceGate Technologies',
    type: 'Motion graphic',
    description: 'Companion animated rate card for motion graphics services, with prices for individuals, small businesses and companies revealed row by row.',
    src: '/designs/motion-rate-card-animation-poster.webp',
    video: '/designs/motion-rate-card-animation.mp4',
    width: 1080,
    height: 1350,
    fit: 'cover',
  },
  {
    id: 'd11',
    title: 'GrandCrest Events brand identity',
    client: 'GrandCrest Events',
    type: 'Brand identity',
    description: 'Identity for a premium events company: a gold GC crown monogram alongside a navy diamond-and-chevron mark, carried through to a branded invoice template.',
    src: '/designs/grandcrest/01.jpg',
    width: 1408,
    height: 768,
    fit: 'cover',
  },
  {
    id: 'd12',
    title: 'Micrestmark Enterprise logo',
    client: 'Micrestmark Enterprise',
    type: 'Logo',
    description: 'Logo concepts for a trading enterprise built on an isometric cube “M”, explored in a solid blue-and-orange treatment and a lighter line style, on light and dark backgrounds.',
    src: '/designs/micrestmark/01.jpg',
    width: 1408,
    height: 768,
    fit: 'cover',
  },
];

/* ------------------------------------------------------------------ */
/* Unified portfolio: design work + projects under one set of categories */

const DESIGN_META: Record<string, { category: PortfolioCategory; tag: string }> = {
  d1: { category: 'Flyers', tag: 'Campaign Flyer' },
  d2: { category: 'Flyers', tag: 'Menu Flyer' },
  d7: { category: 'Flyers', tag: 'Promo Flyer' },
  d8: { category: 'Flyers', tag: 'Event Flyer' },
  d3: { category: 'Logos & Branding', tag: 'Logo Design' },
  d4: { category: 'Logos & Branding', tag: 'Logo Design' },
  d5: { category: 'Logos & Branding', tag: 'Brand Identity' },
  d11: { category: 'Logos & Branding', tag: 'Brand Identity' },
  d12: { category: 'Logos & Branding', tag: 'Logo Design' },
  d6: { category: 'Motion Graphics', tag: 'Logo Animation' },
  d9: { category: 'Motion Graphics', tag: 'Animated Rate Card' },
  d10: { category: 'Motion Graphics', tag: 'Animated Rate Card' },
};

const ALL_ITEMS: PortfolioItem[] = [
  ...DESIGN_DATA.map((d) => ({
    id: d.id,
    title: d.title,
    client: d.client,
    description: d.description,
    src: d.src,
    video: d.video,
    hasAudio: d.hasAudio,
    width: d.width,
    height: d.height,
    fit: d.fit,
    ...DESIGN_META[d.id],
  })),
  ...PORTFOLIO_DATA,
];

/** Sorted in category order: Flyers, Logos & Branding, Websites & Apps, Motion Graphics, Cybersecurity. */
export const PORTFOLIO_ITEMS: PortfolioItem[] = PORTFOLIO_CATEGORIES.flatMap((c) =>
  ALL_ITEMS.filter((i) => i.category === c),
);

/** Which request-form service each category maps to. */
export const CATEGORY_SERVICE: Record<PortfolioCategory, string> = {
  Flyers: 'Graphic Design & Branding',
  'Logos & Branding': 'Graphic Design & Branding',
  'Websites & Apps': 'Website Development',
  'Motion Graphics': 'Motion Graphics',
  '3D & Visualization': '3D & Product Visualization',
  Cybersecurity: 'Cybersecurity',
};

/* ------------------------------------------------------------------ */
/* Rate card 2026 (GHS). "Starting prices; final quote depends on project size & timeline." */

export const PRICING_TIERS = ['Individuals', 'Small business', 'Companies'] as const;

export const PRICING = {
  uiux: {
    label: 'UI/UX Design',
    service: 'UI/UX Design',
    blurb: 'This is how your app or website looks and works, designed before any code is written. Good design helps customers find what they need and trust you. Pick Wireframes for a simple layout, the UI design kit for finished build-ready screens, or Full product design for a brand-new product end to end.',
    packages: [
      { name: 'Wireframes & flows', detail: 'Up to ~5 screens: user flows and wireframes', prices: ['GHS 800', 'GHS 1,500', 'GHS 3,500'] },
      { name: 'UI design kit', detail: 'High-fidelity screens and reusable components', prices: ['GHS 2,000', 'GHS 3,500', 'GHS 8,000'] },
      { name: 'Full product design', detail: 'Research, flows, prototype and design system', prices: ['GHS 4,500', 'GHS 8,000', 'GHS 18,000'] },
      { name: 'Design audit / revamp', detail: 'Review and redesign of an existing product', prices: ['GHS 600', 'GHS 1,200', 'GHS 3,000'] },
    ],
    extras: [
      {
        title: 'Add-ons',
        items: [
          ['Extra screen', 'from GHS 200'],
          ['Clickable prototype', 'from GHS 500'],
          ['Design system', 'from GHS 1,500'],
        ],
      },
    ],
    terms: ['50% deposit to start', '2–3 revisions included', 'Figma files handed over'],
    breakdown: {
      intro: 'Where the budget goes on a full product design, using the small-business GHS 8,000 package as the example.',
      total: 8000,
      currency: 'GHS',
      items: [
        { name: 'Research & discovery', cost: 1200, covers: 'Understanding your users, competitors and goals.' },
        { name: 'User flows & structure', cost: 1000, covers: 'Mapping every screen and how people move between them.' },
        { name: 'Wireframes', cost: 1200, covers: 'The layout of each screen in simple black-and-white form.' },
        { name: 'High-fidelity UI design', cost: 2600, covers: 'The polished, on-brand look of every screen.' },
        { name: 'Interactive prototype', cost: 1000, covers: 'A clickable version you can test before building.' },
        { name: 'Design system & handover', cost: 1000, covers: 'Reusable components and the files a developer builds from.' },
      ],
      note: 'A representative allocation of the fee, not a line-item invoice. Final scope is agreed up front.',
    },
  },
  websites: {
    label: 'Websites',
    service: 'Website Development',
    blurb: 'Your website is the online home of your business, where people find you, see what you offer and get in touch or buy. Choose Starter for one strong page, Standard for a full small-business site, or E-commerce to sell and take payment online.',
    packages: [
      { name: 'Starter', detail: '1-page site, portfolio or landing page', prices: ['GHS 1,000', 'GHS 1,500', 'GHS 3,000'] },
      { name: 'Standard', detail: 'Up to 5 pages: Home, About, Services, Gallery, Contact', prices: ['GHS 2,500', 'GHS 3,500', 'GHS 8,000'] },
      { name: 'E-commerce', detail: 'Online store with MoMo / card payments', prices: ['GHS 5,000', 'GHS 7,000', 'GHS 15,000'] },
      { name: 'Custom / Corporate', detail: 'Booking systems, portals, dashboards', prices: ['Quote', 'GHS 10,000', 'GHS 20,000'] },
    ],
    extras: [
      {
        title: 'Add-ons',
        items: [
          ['Domain & hosting', 'from GHS 800/yr'],
          ['Extra page', 'from GHS 300'],
          ['Logo design', 'from GHS 300'],
        ],
      },
      {
        title: 'Keep it running',
        items: [
          ['Monthly maintenance', 'from GHS 300/mo'],
          ['Business email setup', 'from GHS 200'],
          ['SEO & Google listing', 'from GHS 500'],
        ],
      },
    ],
    terms: ['50% deposit to start', '2–3 revisions included', 'Mobile-friendly on all plans'],
  },
  mobile: {
    label: 'Mobile apps',
    service: 'Mobile App Development',
    blurb: 'A mobile app is software your customers install on their phone. Start with an MVP to test one core idea cheaply, choose Standard for a complete app with accounts and data, or go Advanced for payments, user roles and an admin dashboard.',
    packages: [
      { name: 'MVP', detail: 'A single core flow, ready to test', prices: ['GHS 6,000', 'GHS 9,000', 'GHS 20,000'] },
      { name: 'Standard app', detail: 'Auth, database and around five screens', prices: ['GHS 12,000', 'GHS 18,000', 'GHS 40,000'] },
      { name: 'Advanced', detail: 'Payments, roles and an admin dashboard', prices: ['Quote', 'GHS 30,000', 'GHS 70,000'] },
    ],
    extras: [
      {
        title: 'Add-ons',
        items: [
          ['Push notifications', 'from GHS 1,000'],
          ['App-store submission', 'from GHS 800'],
          ['Monthly maintenance', 'from GHS 600/mo'],
        ],
      },
    ],
    terms: ['50% deposit to start', 'Built on a modern, secure stack', 'iOS & Android where applicable'],
    breakdown: {
      intro: 'Where the budget goes on a standard app build, using the small-business GHS 18,000 package as the example.',
      total: 18000,
      currency: 'GHS',
      items: [
        { name: 'Planning & app design', cost: 2500, covers: 'Deciding features and designing the screens.' },
        { name: 'Core app build (frontend)', cost: 5000, covers: 'Building the screens users tap through.' },
        { name: 'Backend & database', cost: 4000, covers: 'Where accounts and data are stored securely.' },
        { name: 'Key features & integrations', cost: 3000, covers: 'The main things the app does, such as lists, forms and notifications.' },
        { name: 'Secure accounts & login', cost: 1500, covers: 'Sign-up, login and protecting user data.' },
        { name: 'Testing & bug fixing', cost: 1000, covers: 'Making sure it works on real phones.' },
        { name: 'App-store setup & handover', cost: 1000, covers: 'Publishing and handing it over to you.' },
      ],
      note: 'A representative allocation of the fee, not a line-item invoice. Final scope is agreed up front.',
    },
  },
  graphic: {
    label: 'Graphic & branding',
    service: 'Graphic Design & Branding',
    blurb: 'This is the visual side of your business: your logo, colours and the flyers and posts people see. Pick a Flyer for a one-off, a Logo or Brand identity kit for a lasting look, or the Social media kit for ready-to-post templates.',
    packages: [
      { name: 'Flyer / poster', detail: 'Event, menu or campaign flyer', prices: ['GHS 100', 'GHS 200', 'GHS 500'] },
      { name: 'Logo design', detail: 'Primary logo with core variations', prices: ['GHS 300', 'GHS 600', 'GHS 1,500'] },
      { name: 'Brand identity kit', detail: 'Logo, colours, fonts and a usage guide', prices: ['GHS 1,200', 'GHS 2,500', 'GHS 6,000'] },
      { name: 'Social media kit', detail: 'Reusable templates for your socials', prices: ['GHS 500', 'GHS 1,000', 'GHS 2,500'] },
    ],
    extras: [
      {
        title: 'Monthly packages',
        items: [
          ['Social creatives · 8/mo', 'GHS 800/mo'],
        ],
      },
      {
        title: 'Extras',
        items: [
          ['Business card', 'from GHS 200'],
          ['Rush delivery', '+30%'],
          ['Extra revision', 'from GHS 100'],
        ],
      },
    ],
    terms: ['50% deposit to start', '2–3 revisions included', 'Print- & web-ready files'],
    breakdown: {
      intro: 'Where the budget goes on a brand identity kit, using the small-business GHS 2,500 package as the example.',
      total: 2500,
      currency: 'GHS',
      items: [
        { name: 'Brand discovery', cost: 300, covers: 'Understanding your business and style.' },
        { name: 'Logo concepts', cost: 700, covers: 'Several logo directions to choose from.' },
        { name: 'Final logo & variations', cost: 600, covers: 'The chosen logo in all the versions you will need.' },
        { name: 'Colours & fonts', cost: 400, covers: 'Your brand palette and typefaces.' },
        { name: 'Brand guide', cost: 300, covers: 'A simple document showing how to use it all.' },
        { name: 'Files & handover', cost: 200, covers: 'Every file format for print and web.' },
      ],
      note: 'A representative allocation of the fee, not a line-item invoice. Final scope is agreed up front.',
    },
  },
  motion: {
    label: 'Motion graphics',
    service: 'Motion Graphics',
    blurb: 'Short animated videos and moving graphics for social media, adverts and events, which grab far more attention than still images. Pick a single piece for a one-off, or a monthly package to keep posting regularly.',
    packages: [
      { name: 'Animated Flyer', detail: 'Animated poster for status & socials', prices: ['GHS 150', 'GHS 250', 'GHS 600'] },
      { name: 'Logo Animation', detail: '5–10 second logo reveal', prices: ['GHS 300', 'GHS 500', 'GHS 1,500'] },
      { name: 'Social Reel / Promo', detail: '15–30 second promo video', prices: ['GHS 400', 'GHS 700', 'GHS 2,000'] },
      { name: 'Event Promo', detail: 'Birthdays, weddings, events (30–60s)', prices: ['GHS 500', 'GHS 1,000', 'GHS 2,500'] },
      { name: 'Explainer / Advert', detail: '60–90 second explainer or advert', prices: ['GHS 1,500', 'GHS 3,000', 'GHS 6,000'] },
      { name: 'Intro / Outro', detail: 'YouTube, church & brand media', prices: ['GHS 300', 'GHS 500', 'GHS 1,500'] },
    ],
    extras: [
      {
        title: 'Monthly packages',
        items: [
          ['Basic · 4 animated posts', 'GHS 800/mo'],
          ['Growth · 8 posts + 2 reels', 'GHS 2,000/mo'],
          ['Premium · 12 posts + 4 reels', 'GHS 5,000/mo'],
        ],
      },
      {
        title: 'Extras',
        items: [
          ['Rush delivery (24–48hrs)', '+30%'],
          ['Voice-over', 'from GHS 200'],
          ['Extra revision', 'from GHS 100'],
        ],
      },
    ],
    terms: ['50% deposit to start', '2 revisions included', 'HD files delivered'],
    breakdown: {
      intro: 'Where the budget goes on an explainer video, using the small-business GHS 3,000 package as the example.',
      total: 3000,
      currency: 'GHS',
      items: [
        { name: 'Script & storyboard', cost: 600, covers: 'The words and a frame-by-frame plan.' },
        { name: 'Voice-over & music', cost: 400, covers: 'Narration and a soundtrack.' },
        { name: 'Illustration & assets', cost: 700, covers: 'The graphics that appear on screen.' },
        { name: 'Animation', cost: 900, covers: 'Bringing everything to life.' },
        { name: 'Revisions & sound mix', cost: 250, covers: 'Your changes and the final audio polish.' },
        { name: 'Final export & formats', cost: 150, covers: 'Delivered sized for every platform.' },
      ],
      note: 'A representative allocation of the fee, not a line-item invoice. Final scope is agreed up front.',
    },
  },
  viz: {
    label: '3D & viz',
    service: '3D & Product Visualization',
    blurb: 'Photoreal 3D images of a product or building before it physically exists, ideal for shops, ads, pitches and property. Pick a Single render for one shot, a Product set for several angles, an Architectural still for buildings, or Animation for a moving showcase.',
    packages: [
      { name: 'Single product render', detail: 'One product, one hero angle', prices: ['GHS 600', 'GHS 1,000', 'GHS 2,500'] },
      { name: 'Product set', detail: 'Three to five angles of one product', prices: ['GHS 1,500', 'GHS 2,800', 'GHS 6,500'] },
      { name: 'Architectural still', detail: 'Exterior or interior visual', prices: ['GHS 2,500', 'GHS 4,500', 'GHS 10,000'] },
      { name: 'Turntable / animation', detail: 'Per 10 seconds of animation', prices: ['GHS 1,500', 'GHS 3,000', 'GHS 7,000'] },
    ],
    extras: [
      {
        title: 'Add-ons',
        items: [
          ['Extra angle', 'from GHS 300'],
          ['4K export', 'from GHS 300'],
          ['Rush delivery', '+30%'],
        ],
      },
    ],
    terms: ['50% deposit to start', '1–2 revisions included', 'High-resolution files delivered'],
    breakdown: {
      intro: 'Where the budget goes on an architectural still, using the small-business GHS 4,500 package as the example.',
      total: 4500,
      currency: 'GHS',
      items: [
        { name: 'Reference & setup', cost: 500, covers: 'Gathering plans and references.' },
        { name: '3D modelling', cost: 1500, covers: 'Building the structure in 3D.' },
        { name: 'Materials & textures', cost: 800, covers: 'Surfaces like wood, glass and concrete.' },
        { name: 'Lighting & camera', cost: 700, covers: 'Setting the mood and the shot.' },
        { name: 'Rendering', cost: 600, covers: 'The computer producing the final image.' },
        { name: 'Post-processing & delivery', cost: 400, covers: 'Final touch-ups and high-resolution export.' },
      ],
      note: 'A representative allocation of the fee, not a line-item invoice. Final scope is agreed up front.',
    },
  },
  cyber: {
    label: 'Cybersecurity',
    service: 'Cybersecurity',
    blurb: 'Checking your website or app for weaknesses before criminals find them, then fixing them. Start with a Security check to see where you stand, add a Penetration test for a deeper hands-on test, or Hardening and monitoring to stay protected over time.',
    packages: [
      { name: 'Website security check', detail: 'Vulnerability assessment and report', prices: ['GHS 1,500', 'GHS 3,000', 'GHS 7,000'] },
      { name: 'Penetration test', detail: 'Hands-on web application test', prices: ['GHS 4,000', 'GHS 8,000', 'GHS 20,000'] },
      { name: 'Hardening & monitoring', detail: 'Fixes, headers and monitoring setup', prices: ['GHS 2,000', 'GHS 4,000', 'GHS 9,000'] },
      { name: 'Retest & report', detail: 'Re-check after fixes, with report', prices: ['GHS 800', 'GHS 1,500', 'GHS 3,500'] },
    ],
    extras: [
      {
        title: 'Ongoing',
        items: [
          ['Monthly monitoring', 'from GHS 800/mo'],
          ['Incident support', 'from GHS 1,000'],
        ],
      },
    ],
    terms: ['50% deposit to start', 'Written report with every engagement', 'Authorised testing only'],
    breakdown: {
      intro: 'Where the budget goes on a penetration test, using the small-business GHS 8,000 package as the example.',
      total: 8000,
      currency: 'GHS',
      items: [
        { name: 'Scoping & planning', cost: 800, covers: 'Agreeing what will be tested, safely and legally.' },
        { name: 'Reconnaissance & mapping', cost: 900, covers: 'Finding every part of the system to check.' },
        { name: 'Vulnerability testing', cost: 2800, covers: 'Actively looking for weaknesses.' },
        { name: 'Safe exploitation', cost: 1700, covers: 'Confirming which weaknesses are real.' },
        { name: 'Report & risk ratings', cost: 1200, covers: 'A clear write-up of what was found and how serious it is.' },
        { name: 'Fix guidance & retest', cost: 600, covers: 'Advice on fixing, and a re-check afterwards.' },
      ],
      note: 'A representative allocation of the fee, not a line-item invoice. Final scope is agreed up front.',
    },
  },
} as const;

/**
 * How a premium e-commerce build is costed, shown as an optional breakdown in
 * the pricing section. Amounts are a representative allocation of the
 * development fee (not supplier costs); third-party subscriptions are separate.
 */
export const ECOMMERCE_BREAKDOWN = {
  title: 'Inside a premium e-commerce build',
  intro: 'Transparency on where the budget goes. This is how a full online store is scoped and built, using a representative GHS 8,000 build as the example.',
  total: 8000,
  currency: 'GHS',
  items: [
    { name: 'Discovery & project planning', cost: 400, covers: 'Understanding your business and customers, defining requirements, and planning the site structure and roadmap.' },
    { name: 'UI/UX design & prototyping', cost: 1000, covers: 'Custom homepage, product catalogue and detail pages, cart and checkout layouts, and consistent brand styling for mobile and desktop.' },
    { name: 'Frontend development', cost: 1400, covers: 'Turning the designs into a responsive site across mobile, tablet and desktop, with interactive navigation and product displays.' },
    { name: 'Backend & database development', cost: 1200, covers: 'Database architecture, product, customer and order records, authentication where needed, and secure site-to-database communication.' },
    { name: 'E-commerce functionality', cost: 1200, covers: 'Shopping cart, product variations, categories and filtering, checkout, order management and stock availability checks.' },
    { name: 'Payment gateway integration', cost: 600, covers: 'An agreed provider with Mobile Money and card support where available, payment verification, status handling and confirmations.' },
    { name: 'Admin dashboard & inventory', cost: 900, covers: 'Secure admin access to create and edit products, upload images, update prices and stock, manage orders and see basic sales summaries.' },
    { name: 'SEO & performance optimisation', cost: 400, covers: 'Search-friendly page structure, meta titles and descriptions, image optimisation, sitemap and indexing, and loading-speed improvements.' },
    { name: 'Security & quality assurance', cost: 400, covers: 'Input validation, authentication and access checks, payment-flow testing, responsiveness and browser testing, and error handling.' },
    { name: 'Deployment, training & handover', cost: 500, covers: 'Domain and hosting setup, production deployment and launch, admin training, documentation and project handover.' },
  ],
  note: 'A proposed allocation of the development fee, not a supplier-cost estimate. Third-party subscriptions and renewals (domain, hosting, payment-provider fees) are separate unless stated.',
} as const;

/** Scope-based e-commerce packages, shown as their own block in the pricing section. */
export const ECOMMERCE_TIERS = {
  heading: 'E-commerce stores',
  subtitle: 'Online shops with real payments, built to the scope your business needs.',
  packages: [
    {
      name: 'Starter Boutique',
      price: 'GHS 2,500',
      popular: false,
      features: ['Premium website', 'Product catalogue', 'WhatsApp ordering', 'Contact & social integration'],
    },
    {
      name: 'Professional E-commerce',
      price: 'GHS 5,500',
      popular: true,
      features: ['Shopping cart & checkout', 'Mobile Money & card payments', 'Product management', 'Order dashboard', 'Basic inventory'],
    },
    {
      name: 'Premium E-commerce',
      price: 'GHS 8,000–10,000',
      popular: false,
      features: ['Everything in Professional', 'Advanced inventory', 'Customer accounts', 'Analytics & promotions', 'Enhanced management'],
    },
  ],
  payment: 'Typical payment: 60% to begin, 40% on completion.',
  note: 'Proposed freelance pricing tiers, not fixed industry tariffs. Published Ghanaian pricing guides generally place online stores with payment functionality around GHS 7,000–12,000 and above; simpler builds can cost less.',
} as const;

interface CaseStudy {
  /** Matches a PortfolioItem id, so the screenshot, title and tech come from one source. */
  id: string;
  slug: string;
  summary: string;
  brief: string;
  approach: string;
  built: string[];
}

/**
 * Honest case studies, drawn only from each project's existing portfolio
 * description and technologies. No results, metrics or claims are invented.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'w2',
    slug: 'gracegate-portfolio-cms',
    summary:
      'An animated Next.js portfolio designed, built and secured end to end, with a custom Supabase CMS so every section is editable without touching code.',
    brief:
      "GraceGate needed a portfolio that could be updated without a developer and that practised the security it preaches — the site you are reading now.",
    approach:
      'Design, build and security handled by one person, end to end: an animated front end, a custom content system behind it, and security built in from the first commit rather than bolted on afterwards.',
    built: [
      'Animated Next.js and React front end',
      'Custom Supabase CMS and admin dashboard to edit every section without code',
      'Row-Level Security on the database',
      'Production Content-Security-Policy and security headers throughout',
    ],
  },
  {
    id: 'w4',
    slug: 'pram-store',
    summary:
      'An international online store for a trading company, with USD pricing, several checkout options and an admin panel for products and orders.',
    brief:
      'PRAM Limited, a trading company operating between Accra and Guangzhou, needed to sell a varied catalogue — cars, perfumes, clothing and tissue — to buyers in Jamaica, the USA, Canada and the UK.',
    approach:
      'A storefront built for cross-border buyers: pricing in USD and several familiar checkout options, with an admin panel so the team manages the catalogue and orders themselves.',
    built: [
      'Online storefront for a mixed catalogue (cars, perfumes, clothing, tissue)',
      'Pricing in USD for international buyers',
      'PayPal, bank transfer and Alipay checkout',
      'Admin panel for products and orders',
    ],
  },
  {
    id: 'w7',
    slug: 'kele-bites-dashboard',
    summary:
      'An operations dashboard for a multi-branch food business: sales, stock with reorder alerts, recipe costing, expenses and reports, with role-based access.',
    brief:
      'A kelewele food business running several branches needed one place to record sales, keep stock in check and understand costs across locations.',
    approach:
      'An operations dashboard with role-based access for admins, managers and staff, so each branch records what it needs while owners see the whole picture.',
    built: [
      'Sales recording across branches',
      'Ingredient stock with reorder alerts',
      'Recipe costing and expenses',
      'Daily reports and announcements',
      'Role-based access for admins, managers and staff',
    ],
  },
];

export function getCaseStudy(slug: string): { study: CaseStudy; item: PortfolioItem } | null {
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return null;
  const item = PORTFOLIO_ITEMS.find((p) => p.id === study.id);
  if (!item) return null;
  return { study, item };
}

export function caseStudySlugs(): string[] {
  return CASE_STUDIES.map((c) => c.slug);
}

/**
 * Frequently asked questions shown on the homepage and emitted as FAQPage
 * structured data. Plain policy statements — edit freely to match how you work.
 */
export const FAQ_DATA: FaqItem[] = [
  {
    q: 'What services do you offer?',
    a: 'Design, websites and web apps, mobile apps, flyers and branding, motion graphics, and cybersecurity such as vulnerability assessments and security hardening — often handled end to end by one person, so design, build and security stay joined up.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on scope. A flyer or logo is usually a few days, a standard website one to three weeks, and a larger web or mobile app with a dashboard several weeks. You get a specific timeline with your quote before we start.',
  },
  {
    q: 'How much will my project cost?',
    a: 'It depends on what you need. There are indicative packages in the pricing section above, and every project gets a fixed quote after a short chat so there are no surprises.',
  },
  {
    q: 'How do payments work?',
    a: 'Typically 60% to begin and the remaining 40% on completion. For larger builds we can split the work into milestones with a payment at each stage.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Two to three rounds of revisions are included so we can refine the work until it feels right. Anything beyond that is easy to arrange.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. I can handle updates, maintenance and security checks after launch, either as needed or on a simple ongoing arrangement.',
  },
  {
    q: 'Who owns the final files and code?',
    a: 'You do. Once the project is paid in full, the final designs, source files and code are yours to keep.',
  },
  {
    q: 'How do we get started?',
    a: 'Tell me about your project through the contact form or on WhatsApp. I reply within one business day with a plan and a quote.',
  },
];

/**
 * Extra preview images for a portfolio item, shown as a swipeable gallery in
 * the lightbox. Keyed by item id; desktop and mobile screens.
 */
/**
 * Per-image captions for a gallery, so viewers can tell the screens apart.
 * Keyed by item id; same order and length as the matching PORTFOLIO_GALLERIES entry.
 */
export const PORTFOLIO_GALLERY_CAPTIONS: Record<string, string[]> = {
  b2: [
    'Exterior by day — retractable roof open',
    'Interior bowl at pitch level',
    'Night exterior — lit bowl, roof open',
    'Retractable roof closing, from the pitch',
  ],
};

export const PORTFOLIO_GALLERIES: Record<string, string[]> = {
  d5: [
    '/designs/mtcrestmark/01.webp',
    '/designs/mtcrestmark/02.png',
    '/designs/mtcrestmark/03.webp',
    '/designs/mtcrestmark/04.png',
    '/designs/mtcrestmark/05.png',
    '/designs/mtcrestmark/06.png',
    '/designs/mtcrestmark/07.webp',
    '/designs/mtcrestmark/08.webp',
    '/designs/mtcrestmark/09.webp',
  ],
  d11: [
    '/designs/grandcrest/01.jpg',
    '/designs/grandcrest/02.png',
    '/designs/grandcrest/03.png',
    '/designs/grandcrest/04.webp',
  ],
  d12: [
    '/designs/micrestmark/01.jpg',
    '/designs/micrestmark/02.webp',
    '/designs/micrestmark/03.webp',
    '/designs/micrestmark/04.webp',
    '/designs/micrestmark/05.png',
  ],
  d1: [
    '/designs/chez-amis/01.webp',
    '/designs/chez-amis/02.webp',
    '/designs/chez-amis/03.webp',
    '/designs/chez-amis/04.webp',
    '/designs/chez-amis/05.webp',
    '/designs/chez-amis/06.webp',
    '/designs/chez-amis/07.webp',
    '/designs/chez-amis/08.webp',
    '/designs/chez-amis/09.webp',
    '/designs/chez-amis/10.webp',
    '/designs/chez-amis/11.webp',
    '/designs/chez-amis/12.webp',
    '/designs/chez-amis/13.webp',
    '/designs/chez-amis/14.webp',
  ],
  b2: [
    '/projects/bernabeu/01-exterior.webp',
    '/projects/bernabeu/02-interior-bowl.webp',
    '/projects/bernabeu/03-open-roof.webp',
    '/projects/bernabeu/04-roof-closing.webp',
  ],
  t1: [
    '/projects/villa/01-dusk-waterfront.webp',
    '/projects/villa/02-three-quarter.webp',
    '/projects/villa/03-garden-side.webp',
    '/projects/villa/04-evening.webp',
  ],
  t2: [
    '/projects/drone/01-front.webp',
    '/projects/drone/02-three-quarter.webp',
    '/projects/drone/03-three-quarter-right.webp',
    '/projects/drone/04-elevated.webp',
  ],
  w2: [
    '/projects/ggp/01-hero.webp',
    '/projects/ggp/02-services.webp',
    '/projects/ggp/03-work.webp',
    '/projects/ggp/04-about.webp',
    '/projects/ggp/05-stack.webp',
    '/projects/ggp/06-process.webp',
    '/projects/ggp/07-pricing.webp',
    '/projects/ggp/08-contact.webp',
    '/projects/ggp/09-mobile-hero.webp',
    '/projects/ggp/10-mobile-work.webp',
    '/projects/ggp/11-mobile-services.webp',
  ],
  w6: [
    '/projects/ggsm/01-overview.webp',
    '/projects/ggsm/02-point-of-sale.webp',
    '/projects/ggsm/03-inventory.webp',
    '/projects/ggsm/04-purchases.webp',
    '/projects/ggsm/05-finances.webp',
    '/projects/ggsm/06-places.webp',
    '/projects/ggsm/07-customers.webp',
    '/projects/ggsm/08-mobile-overview.webp',
    '/projects/ggsm/09-mobile-point-of-sale.webp',
    '/projects/ggsm/10-mobile-finances.webp',
  ],
  w9: [
    '/projects/tcda/01-landing.webp',
    '/projects/tcda/02-nss-dashboard.webp',
    '/projects/tcda/03-nss-application.webp',
    '/projects/tcda/04-nss-slip.webp',
    '/projects/tcda/05-hr-applications.webp',
    '/projects/tcda/06-hr-review.webp',
    '/projects/tcda/07-admin-dashboard.webp',
    '/projects/tcda/08-mobile-nss.webp',
    '/projects/tcda/09-mobile-hr.webp',
    '/projects/tcda/10-mobile-landing.webp',
  ],
  w7: [
    '/projects/kele/01-dashboard.webp',
    '/projects/kele/02-record-sale.webp',
    '/projects/kele/03-recipes-costing.webp',
    '/projects/kele/04-inventory.webp',
    '/projects/kele/05-admin-branches.webp',
    '/projects/kele/06-login.webp',
    '/projects/kele/07-mobile-dashboard.webp',
    '/projects/kele/08-mobile-record-sale.webp',
    '/projects/kele/09-mobile-recipes.webp',
    '/projects/kele/10-mobile-inventory.webp',
  ],
  w8: [
    '/projects/skydrop/01-dashboard.webp',
    '/projects/skydrop/02-live-tracking.webp',
    '/projects/skydrop/03-fleet-control.webp',
    '/projects/skydrop/04-analytics.webp',
    '/projects/skydrop/05-deliveries.webp',
    '/projects/skydrop/06-drones.webp',
    '/projects/skydrop/07-mobile-dashboard.webp',
    '/projects/skydrop/08-mobile-live-tracking.webp',
    '/projects/skydrop/09-mobile-deliveries.webp',
    '/projects/skydrop/10-mobile-drones.webp',
  ],
  w10: [
    '/projects/favorie/01-home.webp',
    '/projects/favorie/02-menu.webp',
    '/projects/favorie/03-flavours.webp',
    '/projects/favorie/04-order.webp',
    '/projects/favorie/05-gallery.webp',
    '/projects/favorie/06-about.webp',
    '/projects/favorie/07-mobile-home.webp',
    '/projects/favorie/08-mobile-menu.webp',
    '/projects/favorie/09-mobile-order.webp',
    '/projects/favorie/10-mobile-gallery.webp',
  ],
  w4: [
    '/projects/pram/01-home.webp',
    '/projects/pram/02-shop.webp',
    '/projects/pram/03-product.webp',
    '/projects/pram/04-cart.webp',
    '/projects/pram/05-admin-dashboard.webp',
    '/projects/pram/06-admin-orders.webp',
    '/projects/pram/07-admin-products.webp',
    '/projects/pram/08-mobile-home.webp',
    '/projects/pram/09-mobile-shop.webp',
    '/projects/pram/10-mobile-product.webp',
  ],
  c1: [
    '/projects/sme/01-overview.webp',
    '/projects/sme/02-assets.webp',
    '/projects/sme/03-monitoring.webp',
    '/projects/sme/04-finding-detail.webp',
    '/projects/sme/05-team.webp',
    '/projects/sme/06-reports.webp',
    '/projects/sme/07-findings.webp',
    '/projects/sme/08-mobile-overview.webp',
    '/projects/sme/09-mobile-assets.webp',
    '/projects/sme/10-mobile-findings.webp',
  ],
  w3: [
    '/projects/hunter/01-home.webp',
    '/projects/hunter/02-stays.webp',
    '/projects/hunter/03-stay-detail.webp',
    '/projects/hunter/04-bus-tickets.webp',
    '/projects/hunter/05-provider-portal.webp',
    '/projects/hunter/06-admin-control.webp',
    '/projects/hunter/07-mobile-home.webp',
    '/projects/hunter/08-mobile-stays.webp',
    '/projects/hunter/09-mobile-stay-detail.webp',
    '/projects/hunter/10-mobile-bus.webp',
  ],
  w11: [
    '/projects/ce/01-home.webp',
    '/projects/ce/02-who-we-are.webp',
    '/projects/ce/03-hope.webp',
    '/projects/ce/04-grace-hub.webp',
    '/projects/ce/05-mobile-home.webp',
    '/projects/ce/06-mobile-hope.webp',
  ],
  w13: [
    '/projects/gghr/01-home.webp',
    '/projects/gghr/02-features-menu.webp',
    '/projects/gghr/03-mobile-home.webp',
  ],
  w14: [
    '/projects/gtm/06-desktop.webp',
    '/projects/gtm/01-board.webp',
    '/projects/gtm/02-workgroups.webp',
    '/projects/gtm/03-calendar.webp',
    '/projects/gtm/04-settings.webp',
    '/projects/gtm/05-add-task.webp',
  ],
  w15: [
    '/projects/wc/01-builder.webp',
    '/projects/wc/02-round.webp',
    '/projects/wc/03-renderer.webp',
    '/projects/wc/04-mobile-preview.webp',
    '/projects/wc/05-mobile-controls.webp',
  ],
  c2: [
    '/projects/psd/01-home.webp',
    '/projects/psd/02-check-link.webp',
    '/projects/psd/03-indicators.webp',
    '/projects/psd/04-campaigns.webp',
    '/projects/psd/05-scans.webp',
    '/projects/psd/06-reports.webp',
    '/projects/psd/07-mobile-home.webp',
    '/projects/psd/08-mobile-check.webp',
    '/projects/psd/09-mobile-indicators.webp',
  ],
  c3: [
    '/projects/ffd/01-dashboard.webp',
    '/projects/ffd/02-transactions.webp',
    '/projects/ffd/03-alerts.webp',
    '/projects/ffd/04-investigations.webp',
    '/projects/ffd/05-rules.webp',
    '/projects/ffd/06-analytics.webp',
    '/projects/ffd/07-mobile-dashboard.webp',
    '/projects/ffd/08-mobile-transactions.webp',
    '/projects/ffd/09-mobile-alerts.webp',
  ],
  c4: [
    '/projects/iam/01-overview.webp',
    '/projects/iam/02-identities.webp',
    '/projects/iam/03-applications.webp',
    '/projects/iam/04-roles.webp',
    '/projects/iam/05-access-requests.webp',
    '/projects/iam/06-findings.webp',
    '/projects/iam/07-mobile-overview.webp',
    '/projects/iam/08-mobile-identities.webp',
    '/projects/iam/09-mobile-applications.webp',
  ],
  c5: [
    '/projects/vam/01-dashboard.webp',
    '/projects/vam/02-findings.webp',
    '/projects/vam/03-assets.webp',
    '/projects/vam/04-scans.webp',
    '/projects/vam/05-risk.webp',
    '/projects/vam/06-remediation.webp',
    '/projects/vam/07-mobile-dashboard.webp',
    '/projects/vam/08-mobile-findings.webp',
    '/projects/vam/09-mobile-assets.webp',
  ],
  w1: [
    '/projects/ggstore/01-home.webp',
    '/projects/ggstore/02-shop.webp',
    '/projects/ggstore/03-product.webp',
    '/projects/ggstore/04-cart.webp',
    '/projects/ggstore/05-mobile-home.webp',
    '/projects/ggstore/06-mobile-shop.webp',
  ],
  w5: [
    '/projects/popdaddy/01-home.webp',
    '/projects/popdaddy/02-shop.webp',
    '/projects/popdaddy/03-product.webp',
    '/projects/popdaddy/04-mobile-home.webp',
    '/projects/popdaddy/05-mobile-shop.webp',
  ],
};
