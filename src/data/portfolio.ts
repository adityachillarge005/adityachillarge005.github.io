export interface NavItem {
  id: string;
  label: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
  wide?: boolean;
}

export interface BenchmarkEntry {
  algorithm: string;
  rps: number;
  rpsLabel: string;
  p95Ms: number;
  p95Label: string;
  barAccent: 'primary' | 'muted';
}

export interface ProjectItem {
  id: string;
  index: string;
  domain: string;
  title: string;
  summary: string;
  stack: string[];
  highlights: string[];
  /**
   * Set to your exact GitHub repository URL once ready, e.g.:
   * 'https://github.com/adityachillarge005/distributed-rate-limiter'
   * Kept as null to avoid fabricating unverified links.
   */
  repoUrl: string | null;
  repoPlaceholderLabel: string;
  benchmarks?: {
    caption: string;
    entries: BenchmarkEntry[];
  };
  architectureType: 'gateway' | 'docuvault';
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  score?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const SITE_CONFIG = {
  name: 'Aditya Chillarge',
  initials: 'AC',
  roleTitle: 'Backend Developer | Python & Django',
  location: 'Bengaluru, India',
  email: 'adityachillarge2005@gmail.com',
  githubUrl: 'https://github.com/adityachillarge005',
  linkedinUrl: 'https://www.linkedin.com/in/adityachillarge/',
  resumePath: './resume.pdf',
  resumeDownloadName: 'Aditya_Chillarge_Resume.pdf',
  graduationYear: '2027',
  availability: 'Open to 2027 Backend & SDE roles',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE_SHEET_ROWS = [
  {
    label: 'Role',
    value: 'Backend Developer',
    sub: 'Software Development Engineer (Target)',
  },
  {
    label: 'Stack',
    value: 'Python, Django, DRF',
    sub: 'PostgreSQL, Redis, Lua, C++',
  },
  {
    label: 'Education',
    value: 'B.E. Information Science',
    sub: 'SJBIT, Bengaluru · 2023–2027 (8.24/10)',
  },
  {
    label: 'Location',
    value: 'Bengaluru, India',
    sub: 'Available for product-based teams',
  },
];

export const FOCUS_AREAS = [
  {
    index: '01',
    title: 'API & Gateway Engineering',
    description:
      'RESTful services built with Django and DRF, JWT authentication, round-robin routing, and Redis-backed rate limiting.',
  },
  {
    index: '02',
    title: 'Relational Databases',
    description:
      'Normalized PostgreSQL schema design, optimized raw SQL retrieval queries, document versioning, and access analytics.',
  },
  {
    index: '03',
    title: 'Systems & Algorithms',
    description:
      'C++ and DSA fundamentals paired with operating systems, computer networks, and interest in reliable distributed software.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C++', 'Python', 'JavaScript', 'SQL', 'Lua', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks',
    items: ['Django', 'Django REST Framework'],
  },
  {
    category: 'Databases & Caching',
    items: ['PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub'],
  },
  {
    category: 'Data Science Libraries',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    wide: true,
  },
  {
    category: 'Core Concepts',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'REST APIs',
      'JWT Authentication',
      'System Design',
      'Computer Networks',
      'Operating Systems',
      'Machine Learning Fundamentals',
    ],
    wide: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'distributed-rate-limiter',
    index: 'Project 01',
    domain: 'Distributed Systems · API Gateway',
    title: 'Distributed Rate Limiter & API Gateway',
    summary:
      'Built a Django REST API gateway with JWT authentication and per-user rate limiting using Redis as a shared state store.',
    stack: [
      'Python',
      'Django',
      'Django REST Framework',
      'Redis',
      'Lua',
      'JWT',
      'Locust',
    ],
    highlights: [
      'Implemented Token Bucket using atomic Redis Lua scripts to avoid race conditions under concurrent requests.',
      'Implemented Sliding Window Log using Redis sorted sets for precise rolling-window enforcement.',
      'Made rate-limiting algorithms selectable through configuration without changing request handlers.',
      'Implemented round-robin load balancing across three backend services.',
      'Built a Redis-based job queue with a dedicated worker process for background execution.',
      'Added gateway metrics to observe request throughput and limiting behavior.',
      'Load-tested both algorithms using Locust with five simulated users in a local test environment.',
    ],
    repoUrl: 'https://github.com/adityachillarge005/Distributed-Rate-Limiter-API-Gateway',
    repoPlaceholderLabel: 'Repository URL — Add Link',
    benchmarks: {
      caption: 'Measured local Locust test results · 5 simulated users',
      entries: [
        {
          algorithm: 'Token Bucket (Redis Lua)',
          rps: 3.4,
          rpsLabel: '3.4 RPS',
          p95Ms: 6,
          p95Label: '6 ms P95',
          barAccent: 'primary',
        },
        {
          algorithm: 'Sliding Window Log (ZSET)',
          rps: 3.3,
          rpsLabel: '3.3 RPS',
          p95Ms: 11,
          p95Label: '11 ms P95',
          barAccent: 'muted',
        },
      ],
    },
    architectureType: 'gateway',
  },
  {
    id: 'docuvault',
    index: 'Project 02',
    domain: 'Database Engineering · Document Systems',
    title: 'DocuVault – SQL-Based Document Retrieval & Analytics System',
    summary:
      'Developed a Django-based document management platform supporting document uploads, categorization, tagging, and retrieval.',
    stack: ['Python', 'Django', 'PostgreSQL', 'SQL'],
    highlights: [
      'Designed a normalized relational database schema in PostgreSQL to model documents, categories, tags, versions, and access records.',
      'Implemented optimized SQL queries for fast, structured document retrieval.',
      'Built advanced document filtering and search across metadata and classifications.',
      'Implemented document version management combining Django ORM workflows with raw SQL.',
      'Created SQL-based analytics to track document activity, category distribution, and user access patterns.',
    ],
    repoUrl: 'https://github.com/adityachillarge005/DocuVault',
    repoPlaceholderLabel: 'Repository URL — Add Link',
    architectureType: 'docuvault',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'SJB Institute of Technology',
    location: 'Bengaluru',
    degree: 'B.E. Information Science & Engineering',
    period: '2023 – 2027',
    score: 'CGPA: 8.24 / 10',
  },
  {
    institution: 'CBG Kardyal PU College',
    location: 'Bidar',
    degree: 'Pre-University Course – Science',
    period: '2020 – 2022',
  },
  {
    institution: 'Guru Nanak High School',
    location: 'Bidar',
    degree: 'SSLC',
    period: '2020',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Cloud Technical Essentials',
    issuer: 'Amazon Web Services (Coursera)',
    date: 'March 2026',
  },
  {
    title: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    date: 'February 2026',
  },
];
