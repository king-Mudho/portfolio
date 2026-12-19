// All portfolio content lives here, so updating the site means editing one file.

export const about = [
  "I'm a software engineer from Harare, a University of Zimbabwe Software Engineering graduate (Class of 2025) and the founder of MudhoTech Solutions. I build complete systems, from the first specification to a deployed product, for schools, businesses, farmers and research teams.",
  'My work spans AI (a bean-disease detector with 96.9% accuracy), national research platforms, billing and HR systems, and supply-chain tools. I work mostly with React, Next.js, Django, Spring Boot and Flutter, and I care about tested, secure software that works on real networks and devices.',
];

export const stats = [
  { value: 17, suffix: '+', label: 'Projects Built' },
  { value: 3, suffix: '+', label: 'Years Building Software' },
  { value: 2, suffix: '', label: 'Live Platforms' },
];

export const profile = {
  name: 'Daniel Simbarashe Mudhombozi',
  shortName: 'Daniel Mudhombozi',
  initials: 'DM',
  role: 'Full-stack Software Engineer',
  company: 'MudhoTech Solutions',
  location: 'Harare, Zimbabwe',
  email: 'danymudho@gmail.com',
  phone: '+263 77 539 8749',
  whatsapp: 'https://wa.me/263775398749?text=' + encodeURIComponent('Hi Daniel, I saw your portfolio and would like to talk.'),
  github: 'https://github.com/king-Mudho',
  githubUser: 'king-Mudho',
  linkedin: 'https://linkedin.com/in/danymudho',
  website: 'https://king-mudho.github.io/portfolio/',
  formspree: 'https://formspree.io/f/xwpkloaj',
  education: 'BSc (Hons) Software Engineering, University of Zimbabwe, Class of 2025',
  languages: 'English · Shona',
};

export type Domain = 'AI & ML' | 'AgriTech & Research' | 'Business & Finance' | 'Education' | 'Mobile';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  domain: Domain;
  year: string;
  stack: string[];
  highlights: string[];
  repo?: string;
  live?: string;
  /** Screenshot in public/projects/. Without one, an illustration is drawn. */
  image?: string;
  isPrivate?: boolean;
  featured?: boolean;
  metric?: { value: string; label: string };
}

const gh = (name: string) => `https://github.com/king-Mudho/${name}`;

export const projects: Project[] = [
  {
    slug: 'legume-doctor',
    title: 'Legume Doctor',
    tagline: 'AI bean-disease detection from a single leaf photo',
    summary:
      'Capstone project. A farmer photographs a bean leaf and the app identifies Angular Leaf Spot, Bean Rust or a healthy plant, then gives treatment and prevention guidance. Runs on Android, iOS and the web, with chiShona and isiNdebele in progress.',
    domain: 'AI & ML',
    year: '2026',
    stack: ['TensorFlow', 'EfficientNetB0', 'Django 5.2', 'DRF', 'Ionic React', 'Capacitor', 'GitHub Actions'],
    highlights: [
      'Fine-tuned EfficientNetB0 with transfer learning: 96.9% accuracy on the beans test split, up from 80.5% for the first CNN',
      'Low-confidence predictions are shown to users as uncertain instead of guessed',
      'JWT-secured Django API that also serves the web build; native apps through Capacitor',
      'CI runs the backend and app test suites on every push',
    ],
    repo: gh('MudhoLegumeProject'),
    featured: true,
    metric: { value: '96.9%', label: 'model accuracy' },
  },
  {
    slug: 'respondent-portal',
    title: 'ABF-FST Digital Respondent Portal',
    tagline: 'Research-operations platform for a national doctoral study',
    summary:
      'Runs the fieldwork behind a study on agribusiness bankability and food-systems financing in Zimbabwe: respondent sign-in and routing, consent and eligibility, controlled KoboToolbox launches, submission reconciliation, interviews, documentary evidence, CRM, QA and fieldwork costs.',
    domain: 'AgriTech & Research',
    year: '2026',
    stack: ['Django', 'DRF', 'PostgreSQL', 'KoboToolbox API', 'Webhooks', 'Celery'],
    highlights: [
      '800 sampled organisations (400 main + 400 reserve) with every pair wired',
      'Scheduled sync and webhooks against the live KoboToolbox forms; QA on 65 required fields',
      'Every approval (ethics, wording, QA thresholds) is audited in the system',
      'Deployed and live for the research team',
    ],
    repo: gh('Digital_Respondent_Portal'),
    live: 'https://research.agribizframework.com',
    image: 'projects/respondent-portal.png',
    featured: true,
    metric: { value: '800', label: 'organisations managed' },
  },
  {
    slug: 'abi',
    title: 'Agribusiness Bankability Index',
    tagline: 'Financing-readiness scoring for agribusinesses',
    summary:
      'A research demonstrator sponsored by GigaFood Africa. A 24-question guided assessment across six dimensions gives an agribusiness a 0–100 readiness score, checks five critical bankability gates and suggests matching financing pathways.',
    domain: 'AgriTech & Research',
    year: '2026',
    stack: ['Next.js 15', 'TypeScript', 'Django', 'DRF', 'PostgreSQL', 'Playwright', 'Vitest', 'pytest'],
    highlights: [
      'Scoring engine with versioned frameworks and seeded demo enterprises',
      'Works offline; Playwright E2E covers the happy path and the offline scenario',
      'QA-hardening pass recorded issue by issue',
      'Extended into the AMA pilot: enrolment, evidence vault, improvement plans and finance cases',
    ],
    repo: gh('Agribusiness_bankability'),
    live: 'https://agribizframework.com',
    image: 'projects/abi.png',
    featured: true,
    metric: { value: '24 → 1', label: 'questions to one score' },
  },
  {
    slug: 'billing',
    title: 'MudhoTech Smart Billing',
    tagline: 'Invoices, receipts and quotations with tamper-proof verification',
    summary:
      'A billing platform for invoices, receipts and quotations, with inventory, barcodes, USD/ZWL support, branded PDFs, HMAC-signed QR codes that anyone can verify, WhatsApp and email sharing, and analytics.',
    domain: 'Business & Finance',
    year: '2026',
    stack: ['React 18', 'TypeScript', 'Vite', 'Django 4.2', 'DRF', 'ReportLab', 'PWA'],
    highlights: [
      'HMAC-signed QR codes open a public page that proves a document is genuine',
      'Quotation → invoice conversion, bulk status updates, CSV export on every list',
      'Refresh token in an httpOnly cookie, access token kept in memory',
      'Installable PWA with offline fallback and dark/light themes',
    ],
    repo: gh('mudhotech_billing_system'),
    featured: true,
    metric: { value: 'HMAC', label: 'signed QR verification' },
  },
  {
    slug: 'fishlink',
    title: 'FishLink Zimbabwe',
    tagline: 'Fish supply chain and post-harvest loss reduction',
    summary:
      'Connects producers, transporters, processors, retailers and administrators: a live fish marketplace, cold-chain monitoring, hygiene audits and QR traceability with recalls.',
    domain: 'AgriTech & Research',
    year: '2026',
    stack: ['React 18', 'TypeScript', 'Framer Motion', 'Recharts', 'Django', 'JWT'],
    highlights: [
      'Role-specific dashboards for five kinds of user',
      'Cold-chain temperature thresholds with warning, critical and emergency reports',
      'Scored hygiene checklists with photo evidence and escalation',
      'QR traceability, recalls, supplier ratings and audit logging',
    ],
    repo: gh('fishlink-zimbabwe'),
    featured: true,
    metric: { value: '5', label: 'user roles' },
  },
  {
    slug: 'transcripts',
    title: 'MSU Transcript Collection',
    tagline: 'Online transcript requests for Midlands State University graduates',
    summary:
      'Graduates request transcripts and certificates in four steps, get a reference number and track their document until a driver hands it over or it reaches their Zimpost branch. Operations staff run collection runs, dispatch, waybills, cash reconciliation and reports.',
    domain: 'Education',
    year: '2026',
    stack: ['React 19', 'TanStack Start', 'Tailwind v4', 'shadcn/ui', 'Django 6', 'PostgreSQL'],
    highlights: [
      'Public tracking page from request to handover',
      'Dispatch batches, drivers, waybills and barcode labels',
      'One API client handles tokens, refresh and readable errors',
      'Full handover pack: runbook, security review, data protection, UAT',
    ],
    repo: gh('transcript-flow-pro-main'),
    featured: true,
    metric: { value: '4', label: 'steps to request' },
  },
  {
    slug: 'hr-recruiting',
    title: 'MudhoTech HR Recruiting',
    tagline: 'AI-assisted applicant tracking, with people making the decisions',
    summary:
      'A multi-tenant applicant tracking system. Organisations post vacancies, take applications and CVs, ask screening questions and get explainable, evidence-based candidate assessments. HR approves every shortlist, interview and offer.',
    domain: 'AI & ML',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Django', 'pgvector', 'Celery', 'Redis', 'S3', 'AWS'],
    highlights: [
      'Explainable AI screening with semantic search on pgvector',
      'Planned over 16 phases with full SRS, architecture and security specs',
      'Docker dev stack with Mailpit, S3-compatible storage and Flower',
    ],
    repo: gh('MUDHOTECH-HR-RECRUITING-SYSTEM'),
  },
  {
    slug: 'premium-school',
    title: 'MudhoTech Premium School',
    tagline: 'A modern school management platform',
    summary:
      'Rebuilds a legacy CodeIgniter school system on a modern stack, using the old system only as a functional reference: roles and permissions, academics and administration.',
    domain: 'Education',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'shadcn/ui', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'Celery'],
    highlights: [
      'Permission catalogue and roles seeded on setup',
      'Celery background jobs and Redis caching',
      'Written API conventions shared by frontend and backend',
    ],
    repo: gh('MudhoTech-Premium-School'),
  },
  {
    slug: 'proagromark',
    title: 'Proagromark',
    tagline: 'Agricultural marketplace for Zimbabwe',
    summary:
      'A full-stack marketplace linking farmers and buyers, with hardened production settings, audit logs on every change and scheduled background jobs.',
    domain: 'AgriTech & Research',
    year: '2026',
    stack: ['Django 4.2', 'DRF', 'Celery Beat', 'Docker', 'GitHub Actions'],
    highlights: [
      'Six-job CI/CD pipeline: test, security, build, deploy',
      'Request-ID middleware and audit logging on every mutation',
      'Separate dev, test and production settings',
    ],
    repo: gh('Proagromark'),
  },
  {
    slug: 'pms',
    title: 'Portal Management System',
    tagline: 'One portal for production and sales operations',
    summary:
      'An enterprise portal for production and sales, with role-based access, executive dashboards, reporting and audit trails, built strictly to a written specification.',
    domain: 'Business & Finance',
    year: '2026',
    stack: ['Next.js 15', 'TypeScript', 'Django 5', 'DRF', 'PostgreSQL', 'Nginx', 'Docker'],
    highlights: ['RBAC and audit trails', 'Executive dashboards and reports', 'Swagger API docs and health checks'],
    repo: gh('Portal-Management-System'),
  },
  {
    slug: 'mudhotech-website',
    title: 'MudhoTech Website & Lead Portal',
    tagline: 'Company website with a private lead-management dashboard',
    summary:
      'The public site for MudhoTech Solutions. Four forms capture leads, staff are emailed when one arrives, and a private dashboard lets them triage, reply, analyse and export.',
    domain: 'Business & Finance',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Django', 'DRF'],
    highlights: ['Email alerts for new leads', 'Lead triage, replies, analytics and export', 'Tested backend with health checks'],
    repo: gh('mudhotech_website'),
  },
  {
    slug: 'yaita-tasks',
    title: 'Yaita Task Manager',
    tagline: 'Flutter + Spring Boot, built for an engineering challenge',
    summary:
      'A full-stack task manager for the Yaita engineering code challenge: create, filter, complete and delete tasks, with a Flutter client for web and mobile talking to a layered Spring Boot API.',
    domain: 'Mobile',
    year: '2026',
    stack: ['Flutter', 'Dart', 'Provider', 'Java', 'Spring Boot 3', 'JPA', 'Docker'],
    highlights: [
      'Controller → Service → Repository layering, one JPQL query for all filters',
      'A global exception handler gives the client one error shape',
      'Provider state management, with the reasons for choosing it written down',
    ],
    repo: gh('task-manager-yaita'),
  },
  {
    slug: 'phishing',
    title: 'Phishing Email Detection',
    tagline: 'Machine-learning classifier for phishing emails',
    summary: 'A Naive Bayes model trained on a labelled phishing-email dataset, served through a Streamlit app that classifies pasted emails.',
    domain: 'AI & ML',
    year: '2025',
    stack: ['Python', 'scikit-learn', 'Jupyter', 'Streamlit'],
    highlights: ['Count-vectorised text features', 'Gaussian Naive Bayes model', 'Interactive Streamlit front end'],
    repo: gh('phishing-website-and-detection-main'),
  },
  {
    slug: 'uz-scras',
    title: 'UZ-SCRAS Student Management',
    tagline: 'Course registration and analytics module, University of Zimbabwe',
    summary: 'The student-management module of a smart course registration system: SQL schema and views, a Python back end and a validated web front end.',
    domain: 'Education',
    year: '2026',
    stack: ['Python', 'SQLite', 'SQL views', 'Playwright', 'pytest'],
    highlights: ['Six tables and eight analytic views', 'Client-side validation of every field', 'Functional tests with Playwright'],
    repo: gh('Student-Management-App'),
  },
  {
    slug: 'invoicing',
    title: 'MudhoTech Invoicing Suite',
    tagline: 'Quotations, invoices, credit notes and receipts',
    summary: 'A separate financial-document system with its own database and login: customers, quotations, invoices, credit notes, payments, receipts, service jobs, PDFs, email and reports.',
    domain: 'Business & Finance',
    year: '2026',
    stack: ['Next.js 16', 'TypeScript', 'shadcn/ui', 'Django 5', 'PostgreSQL 16', 'Docker'],
    highlights: ['Architecture decisions recorded as ADRs', 'Configurable numbering, taxes, currencies and roles', 'Swagger docs and PowerShell dev scripts'],
    isPrivate: true,
  },
  {
    slug: 'timegrid',
    title: 'TimeGrid',
    tagline: 'Conflict-free school timetables with constraint programming',
    summary: 'Generates school timetables with the Google OR-Tools CP-SAT solver: no double-booking, availability and room types respected, balanced workloads and fewer idle gaps.',
    domain: 'Education',
    year: '2025',
    stack: ['Python', 'Django', 'OR-Tools CP-SAT', 'ReportLab', 'openpyxl'],
    highlights: ['Hard constraints plus soft preferences', 'Drag-and-drop edits checked against constraints', 'Export to PDF, Excel and CSV'],
    isPrivate: true,
  },
  {
    slug: 'yaita-core',
    title: 'Yaita Core Backend',
    tagline: 'Java microservices for a commerce and fulfilment platform',
    summary: 'Contributed features to the Yaita fulfilment platform: dynamic product bundles and combos, Google Sheets catalogue sync and an agent-activity dashboard with order push notifications.',
    domain: 'Business & Finance',
    year: '2026',
    stack: ['Java 17', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Maven'],
    highlights: ['Bundles and combos in the product service', 'Agent activity and push notifications in the order service', 'Versioned SQL migrations'],
    isPrivate: true,
  },
];

export const domains: Domain[] = ['AI & ML', 'AgriTech & Research', 'Business & Finance', 'Education', 'Mobile'];

export const experience = [
  {
    period: '2025 — Now',
    role: 'Founder & Lead Engineer',
    org: 'MudhoTech Solutions (Pvt) Ltd · Harare',
    points: [
      'Design, build and run software for schools, businesses and research teams, from first spec to deployment',
      'Shipped billing, invoicing, HR recruiting, school management and lead-management platforms',
      'Own the full stack: Next.js and React front ends, Django APIs, PostgreSQL, Docker and CI/CD',
    ],
  },
  {
    period: '2026',
    role: 'Research Platform Engineer',
    org: 'ABF-FST study · GigaFood Africa',
    points: [
      'Built and deployed the Digital Respondent Portal, the Bankability Index and the AMA pilot',
      'Integrated KoboToolbox with scheduled sync and webhooks against the live forms',
      'Added audit trails for approvals and privacy controls for respondent data',
    ],
  },
  {
    period: '2026',
    role: 'Software Engineer (Java / Flutter)',
    org: 'Yaita',
    points: [
      'Delivered bundles, combos, catalogue sync and agent-activity features in Spring Boot microservices',
      'Built the Flutter + Spring Boot task manager for the engineering challenge',
    ],
  },
  {
    period: '2024 — 2025',
    role: 'Junior Software Developer',
    org: 'CodeCraft Labs · Remote',
    points: [
      'Built reusable UI components and maintained RESTful APIs in Django',
      'Designed the PostgreSQL schema for an inventory management system used by e-commerce startups',
    ],
  },
  {
    period: '2023 — 2024',
    role: 'Software Developer',
    org: 'MELSOFT (Private) Limited · Harare',
    points: [
      'Developed the MELSOFT School Management System',
      'Built real estate, payroll & HR, legal practice and hospital management systems',
      'Worked on accounting and point-of-sale solutions with Sage Pastel and QuickBooks',
    ],
  },
  {
    period: '2021 — 2025',
    role: 'BSc (Hons) Software Engineering (HSE)',
    org: 'University of Zimbabwe · Class of 2025',
    points: ['Capstone: Legume Doctor, AI detection of bean leaf diseases (96.9% accuracy)'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'Dart', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'TanStack', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'Ionic'] },
  { group: 'Backend', items: ['Django', 'Django REST Framework', 'Spring Boot', 'Celery', 'REST APIs', 'JWT auth'] },
  { group: 'Data & AI', items: ['PostgreSQL', 'pgvector', 'Redis', 'TensorFlow / Keras', 'scikit-learn', 'OR-Tools'] },
  { group: 'Mobile', items: ['Flutter', 'Capacitor', 'PWA'] },
  { group: 'DevOps & Quality', items: ['Docker', 'GitHub Actions', 'Nginx', 'AWS', 'pytest', 'Playwright', 'Vitest'] },
];

export const principles = [
  { title: 'Spec first', body: 'Every system starts as written specs, architecture notes and decision records, so the code has something to answer to.' },
  { title: 'Tested end to end', body: 'pytest, Vitest and Playwright suites, including offline scenarios, run in CI on every push.' },
  { title: 'Secure by default', body: 'Role-based access, audit logs on every change, signed documents and careful token handling.' },
  { title: 'Built for here', body: 'Offline support, multiple currencies, local languages and low-bandwidth devices are part of the design.' },
];
